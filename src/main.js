// Day view: renders one day of the RIF 2 timetable from src/data/timetable.json.
// URL: #paev=YYYY-MM-DD selects the day (default today).
// Testing: ?aeg=2026-11-12T12:00 simulates the current time (the clock keeps running from it).

(() => {
  'use strict';

  const DATA_URL = 'src/data/timetable.json';
  const REFRESH_MS = 60 * 1000;
  const ROOM_MISSING_TAG = 'tunniplaanis märkimata';
  const ROOM_MISSING_META = 'Ruum märkimata';

  // --- Time -----------------------------------------------------------------

  // Offset between the simulated and the real clock (0 without ?aeg).
  const timeOffset = (() => {
    const param = new URLSearchParams(location.search).get('aeg');
    if (!param) return 0;
    const simulated = new Date(param); // ISO without zone = local time
    return Number.isNaN(simulated.getTime()) ? 0 : simulated.getTime() - Date.now();
  })();

  const now = () => new Date(Date.now() + timeOffset);

  const pad = (n) => String(n).padStart(2, '0');
  const toIsoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const toMinutes = (hhmm) => {
    const [h, m] = hhmm.split(':').map(Number);
    return h * 60 + m;
  };

  // Calendar date arithmetic in UTC, so DST changes cannot shift the day.
  function addDays(isoDate, days) {
    const [y, m, d] = isoDate.split('-').map(Number);
    const date = new Date(Date.UTC(y, m - 1, d + days));
    return date.toISOString().slice(0, 10);
  }

  function dateFromIso(isoDate) {
    const [y, m, d] = isoDate.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  // ISO 8601 week number.
  function weekNumber(isoDate) {
    const [y, m, d] = isoDate.split('-').map(Number);
    const date = new Date(Date.UTC(y, m - 1, d));
    const day = date.getUTCDay() || 7;
    date.setUTCDate(date.getUTCDate() + 4 - day);
    const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
    return Math.ceil(((date - yearStart) / 86400000 + 1) / 7);
  }

  const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);
  const formatLong = (d) =>
    capitalize(new Intl.DateTimeFormat('et-EE', { weekday: 'long', day: 'numeric', month: 'long' }).format(d));
  const formatWeekday = (d) => capitalize(new Intl.DateTimeFormat('et-EE', { weekday: 'long' }).format(d));
  const formatShort = (d) => new Intl.DateTimeFormat('et-EE', { day: 'numeric', month: 'short' }).format(d);

  // --- URL state --------------------------------------------------------------

  function selectedDate() {
    const match = /^#paev=(\d{4}-\d{2}-\d{2})$/.exec(location.hash);
    return match && !Number.isNaN(dateFromIso(match[1]).getTime()) ? match[1] : toIsoDate(now());
  }

  function goTo(isoDate) {
    location.hash = `paev=${isoDate}`; // adds a history entry, triggers hashchange
  }

  // --- DOM helpers ----------------------------------------------------------

  const $ = (name, root = document) => root.querySelector(`[data-field="${name}"]`);

  function setTime(element, isoDate, hhmm) {
    element.textContent = hhmm;
    element.dateTime = `${isoDate}T${hhmm}`;
  }

  // --- Rendering ------------------------------------------------------------

  let timetable = null;

  function renderNav(date, today) {
    const day = dateFromIso(date);
    document.querySelectorAll('.date-nav__day').forEach((el) => {
      el.textContent = formatLong(day);
      el.dateTime = date;
    });
    document.querySelectorAll('.date-nav__week').forEach((el) => {
      el.textContent = `${weekNumber(date)}. nädal`;
    });

    const active = { today, tomorrow: addDays(today, 1) };
    document.querySelectorAll('.view-tab[data-view]').forEach((tab) => {
      const isActive = active[tab.dataset.view] === date;
      tab.classList.toggle('view-tab--active', isActive);
      if (isActive) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    });

    document.title = `${formatLong(day)} – Minu tunniplaan – TLÜ Haapsalu kolledž`;
  }

  function renderCard(lesson, status, date, minutesNow) {
    const card = document.querySelector('.next-lesson-card');
    card.hidden = !lesson;
    if (!lesson) return;

    $('card-label').textContent = status === 'current' ? 'Käimasolev tund' : 'Järgmine tund';
    setTime($('card-start'), date, lesson.start);
    setTime($('card-end'), date, lesson.end);
    $('card-name').textContent = lesson.subject;

    const code = $('card-code');
    code.textContent = lesson.code || '';
    code.hidden = !lesson.code;

    const progress = $('card-progress');
    progress.hidden = status !== 'current';
    if (status === 'current') {
      const start = toMinutes(lesson.start);
      const end = toMinutes(lesson.end);
      const percent = Math.min(100, Math.max(0, Math.round(((minutesNow - start) / (end - start)) * 100)));
      progress.querySelector('.progress-bar__fill').style.width = `${percent}%`;
      progress.setAttribute('aria-valuenow', String(percent));
      progress.setAttribute('aria-valuetext', `${percent}% tunnist möödunud`);
    }

    const room = $('card-room');
    room.textContent = lesson.room || ROOM_MISSING_TAG;
    room.classList.toggle('room-tag--set', Boolean(lesson.room));
    room.classList.toggle('room-tag--missing', !lesson.room);

    $('card-teacher-row').hidden = !lesson.teacher;
    $('card-teacher').textContent = lesson.teacher || '';
  }

  function renderColumn(date, isToday, lessons, highlighted, inRange) {
    const column = document.querySelector('.day-column');
    const day = dateFromIso(date);
    column.hidden = false;
    column.classList.toggle('day-column--today', isToday);
    $('day-name').textContent = formatWeekday(day);
    $('day-badge').hidden = !isToday;
    const dateEl = $('day-date');
    dateEl.textContent = formatShort(day);
    dateEl.dateTime = date;

    const list = $('day-lessons');
    const template = document.getElementById('lesson-card-template');
    list.replaceChildren(
      ...lessons.map((lesson) => {
        const item = template.content.firstElementChild.cloneNode(true);
        item.classList.toggle('lesson-card--next', lesson === highlighted);
        setTime($('start', item), date, lesson.start);
        setTime($('end', item), date, lesson.end);
        $('name', item).textContent = lesson.subject;
        $('meta', item).textContent = [lesson.room || ROOM_MISSING_META, lesson.teacher].filter(Boolean).join(' · ');
        return item;
      })
    );
    list.hidden = lessons.length === 0;

    const empty = $('day-empty');
    empty.hidden = lessons.length > 0;
    empty.textContent = inRange ? 'Tunde pole' : 'Selle päeva andmeid pole laaditud';
  }

  function render() {
    if (!timetable) return;
    const current = now();
    const today = toIsoDate(current);
    const date = selectedDate();
    const isToday = date === today;
    const inRange = date >= timetable.from && date <= timetable.to;
    const lessons = timetable.lessons.filter((lesson) => lesson.date === date);

    // Today only: the running lesson, otherwise the next one that has not started.
    let featured = null;
    let status = null;
    const minutesNow = current.getHours() * 60 + current.getMinutes();
    if (isToday) {
      featured = lessons.find((l) => toMinutes(l.start) <= minutesNow && minutesNow < toMinutes(l.end)) || null;
      if (featured) status = 'current';
      else {
        featured = lessons.find((l) => toMinutes(l.start) > minutesNow) || null;
        if (featured) status = 'next';
      }
    }

    renderNav(date, today);
    renderCard(featured, status, date, minutesNow);
    renderColumn(date, isToday, lessons, featured, inRange);
  }

  // --- Events ---------------------------------------------------------------

  function bindEvents() {
    document.querySelectorAll('.date-nav__prev').forEach((b) =>
      b.addEventListener('click', () => goTo(addDays(selectedDate(), -1)))
    );
    document.querySelectorAll('.date-nav__next').forEach((b) =>
      b.addEventListener('click', () => goTo(addDays(selectedDate(), 1)))
    );
    document.querySelectorAll('.view-tab[data-view]').forEach((tab) =>
      tab.addEventListener('click', () => {
        const today = toIsoDate(now());
        goTo(tab.dataset.view === 'tomorrow' ? addDays(today, 1) : today);
      })
    );
    window.addEventListener('hashchange', render);
    setInterval(render, REFRESH_MS);
  }

  // --- Start ----------------------------------------------------------------

  async function init() {
    const status = $('status');
    bindEvents();
    try {
      const response = await fetch(DATA_URL, { cache: 'no-cache' });
      if (!response.ok) throw new Error(String(response.status));
      timetable = await response.json();
      status.hidden = true;
      render();
    } catch {
      renderNav(selectedDate(), toIsoDate(now()));
      status.textContent =
        location.protocol === 'file:'
          ? 'Tunniplaani andmeid ei saa failist laadida. Ava leht serveri kaudu (npm run dev või GitHub Pages).'
          : 'Tunniplaani andmeid ei õnnestunud laadida. Proovi lehte uuesti laadida.';
    }
  }

  init();
})();
