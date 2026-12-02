// Day and week views of the RIF 2 timetable from src/data/timetable.json.
// URL: #paev=YYYY-MM-DD (day view, default today) or #nadal=YYYY-MM-DD (week view, Monday).
// Testing: ?aeg=2026-11-12T12:00 simulates the current time (the clock keeps running from it).

(() => {
  'use strict';

  const DATA_URL = 'src/data/timetable.json';
  const REFRESH_MS = 60 * 1000;
  const ROOM_MISSING_TAG = 'tunniplaanis märkimata';
  const ROOM_MISSING_META = 'Ruum märkimata';
  const TEXT_NO_LESSONS = 'Tunde pole';
  const TEXT_NO_DATA_DAY = 'Selle päeva andmeid pole laaditud';
  const TEXT_NO_DATA_SHORT = 'Andmeid pole laaditud';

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
    return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
  }

  function dateFromIso(isoDate) {
    const [y, m, d] = isoDate.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  // Monday of the ISO week that contains the date.
  function mondayOf(isoDate) {
    const day = dateFromIso(isoDate).getDay() || 7;
    return addDays(isoDate, 1 - day);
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
  const fmt = (options) => new Intl.DateTimeFormat('et-EE', options);
  const formatLong = (d) => capitalize(fmt({ weekday: 'long', day: 'numeric', month: 'long' }).format(d));
  const formatWeekday = (d) => capitalize(fmt({ weekday: 'long' }).format(d));
  const formatShort = (d) => fmt({ day: 'numeric', month: 'short' }).format(d);
  const monthName = (d) => fmt({ month: 'long' }).format(d);

  // "9.–15. november", across months "30. november – 6. detsember".
  // withYear adds the year: "9.–15. november 2026" (desktop, as in Figma).
  function formatWeekRange(monday, withYear) {
    const start = dateFromIso(monday);
    const end = dateFromIso(addDays(monday, 6));
    const sameYear = start.getFullYear() === end.getFullYear();
    const startYear = withYear && !sameYear ? ` ${start.getFullYear()}` : '';
    const endYear = withYear ? ` ${end.getFullYear()}` : '';
    if (start.getMonth() === end.getMonth()) {
      return `${start.getDate()}.–${end.getDate()}. ${monthName(end)}${endYear}`;
    }
    return `${start.getDate()}. ${monthName(start)}${startYear} – ${end.getDate()}. ${monthName(end)}${endYear}`;
  }

  // --- URL state --------------------------------------------------------------

  // { view: 'day' | 'week', date } – for the week view, date is the Monday.
  function currentRoute() {
    const match = /^#(paev|nadal)=(\d{4}-\d{2}-\d{2})$/.exec(location.hash);
    if (match && !Number.isNaN(dateFromIso(match[2]).getTime())) {
      return match[1] === 'nadal' ? { view: 'week', date: mondayOf(match[2]) } : { view: 'day', date: match[2] };
    }
    return { view: 'day', date: toIsoDate(now()) };
  }

  function goTo(view, isoDate) {
    location.hash = view === 'week' ? `nadal=${mondayOf(isoDate)}` : `paev=${isoDate}`;
  }

  // --- DOM helpers ----------------------------------------------------------

  const $ = (name, root = document) => root.querySelector(`[data-field="${name}"]`);

  function setTime(element, isoDate, hhmm) {
    element.textContent = hhmm;
    element.dateTime = `${isoDate}T${hhmm}`;
  }

  function percentDone(lesson, minutesNow) {
    const start = toMinutes(lesson.start);
    const end = toMinutes(lesson.end);
    return Math.min(100, Math.max(0, Math.round(((minutesNow - start) / (end - start)) * 100)));
  }

  function setProgress(bar, percent) {
    bar.querySelector('.progress-bar__fill').style.width = `${percent}%`;
    bar.setAttribute('aria-valuenow', String(percent));
    bar.setAttribute('aria-valuetext', `${percent}% tunnist möödunud`);
  }

  // --- Data -----------------------------------------------------------------

  let timetable = null;

  const lessonsOn = (date) => timetable.lessons.filter((lesson) => lesson.date === date);
  const inRange = (date) => date >= timetable.from && date <= timetable.to;

  // Today's running lesson, otherwise the next one that has not started.
  function featuredLesson(lessons, minutesNow) {
    const current = lessons.find((l) => toMinutes(l.start) <= minutesNow && minutesNow < toMinutes(l.end));
    if (current) return { lesson: current, status: 'current' };
    const next = lessons.find((l) => toMinutes(l.start) > minutesNow);
    return next ? { lesson: next, status: 'next' } : { lesson: null, status: null };
  }

  // --- Rendering: shared ------------------------------------------------------

  function renderNav(route, today) {
    const isWeek = route.view === 'week';
    document.querySelectorAll('.date-nav').forEach((nav) => {
      const day = nav.querySelector('.date-nav__day');
      const withYear = nav.classList.contains('main__date-nav'); // desktop instance
      day.textContent = isWeek ? formatWeekRange(route.date, withYear) : formatLong(dateFromIso(route.date));
      day.dateTime = isWeek ? `${route.date.slice(0, 4)}-W${pad(weekNumber(route.date))}` : route.date;
      nav.querySelector('.date-nav__week').textContent = `${weekNumber(route.date)}. nädal`;
      nav.querySelector('.date-nav__prev').setAttribute('aria-label', isWeek ? 'Eelmine nädal' : 'Eelmine päev');
      nav.querySelector('.date-nav__next').setAttribute('aria-label', isWeek ? 'Järgmine nädal' : 'Järgmine päev');
    });

    const tomorrow = addDays(today, 1);
    document.querySelectorAll('.view-tab[data-view]').forEach((tab) => {
      const view = tab.dataset.view;
      const isActive = isWeek
        ? view === 'week'
        : (view === 'today' && route.date === today) || (view === 'tomorrow' && route.date === tomorrow);
      tab.classList.toggle('view-tab--active', isActive);
      if (isActive) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    });

    const label = isWeek
      ? `${weekNumber(route.date)}. nädal (${formatWeekRange(route.date, true)})`
      : formatLong(dateFromIso(route.date));
    document.title = `${label} – Minu tunniplaan – TLÜ Haapsalu kolledž`;
  }

  // Fills a day-column element (day view or a week__day).
  // highlight: { lesson, status } – status 'next' or 'current'; showProgress adds the bar for 'current'.
  function fillColumn(column, date, { isToday, lessons, highlight, showProgress, minutesNow, emptyText }) {
    const day = dateFromIso(date);
    column.classList.toggle('day-column--today', isToday);
    $('day-name', column).textContent = formatWeekday(day);
    $('day-badge', column).hidden = !isToday;
    const dateEl = $('day-date', column);
    dateEl.textContent = formatShort(day);
    dateEl.dateTime = date;

    const template = document.getElementById('lesson-card-template');
    const list = $('day-lessons', column);
    list.replaceChildren(
      ...lessons.map((lesson) => {
        const item = template.content.firstElementChild.cloneNode(true);
        const isHighlighted = highlight && lesson === highlight.lesson;
        const isCurrent = isHighlighted && highlight.status === 'current' && showProgress;
        item.classList.toggle('lesson-card--current', isCurrent);
        item.classList.toggle('lesson-card--next', isHighlighted && !isCurrent);
        setTime($('start', item), date, lesson.start);
        setTime($('end', item), date, lesson.end);
        $('name', item).textContent = lesson.subject;
        $('meta', item).textContent = [lesson.room || ROOM_MISSING_META, lesson.teacher].filter(Boolean).join(' · ');
        const bar = $('progress', item);
        bar.hidden = !isCurrent;
        if (isCurrent) setProgress(bar, percentDone(lesson, minutesNow));
        return item;
      })
    );
    list.hidden = lessons.length === 0;

    const empty = $('day-empty', column);
    empty.hidden = lessons.length > 0;
    empty.textContent = emptyText;
  }

  // --- Rendering: day view ----------------------------------------------------

  function renderCard(featured, date, minutesNow) {
    const card = document.querySelector('.next-lesson-card');
    const { lesson, status } = featured;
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
    if (status === 'current') setProgress(progress, percentDone(lesson, minutesNow));

    const room = $('card-room');
    room.textContent = lesson.room || ROOM_MISSING_TAG;
    room.classList.toggle('room-tag--set', Boolean(lesson.room));
    room.classList.toggle('room-tag--missing', !lesson.room);

    $('card-teacher-row').hidden = !lesson.teacher;
    $('card-teacher').textContent = lesson.teacher || '';
  }

  function renderDay(date, today, minutesNow) {
    const isToday = date === today;
    const lessons = lessonsOn(date);
    const featured = isToday ? featuredLesson(lessons, minutesNow) : { lesson: null, status: null };

    renderCard(featured, date, minutesNow);
    const column = document.querySelector('.main__content .day-column');
    column.hidden = false;
    // Day view: the highlighted lesson in the list has no progress bar (the big card shows it).
    fillColumn(column, date, {
      isToday,
      lessons,
      highlight: featured,
      showProgress: false,
      minutesNow,
      emptyText: inRange(date) ? TEXT_NO_LESSONS : TEXT_NO_DATA_DAY,
    });
  }

  // --- Rendering: week view ---------------------------------------------------

  function renderWeek(monday, today, minutesNow) {
    const week = $('week');
    const template = document.getElementById('day-column-template');
    const days = Array.from({ length: 7 }, (_, i) => addDays(monday, i));

    week.replaceChildren(
      ...days.map((date, index) => {
        const column = template.content.firstElementChild.cloneNode(true);
        const titleId = `week-day-${date}`;
        $('day-name', column).id = titleId;
        column.setAttribute('aria-labelledby', titleId);

        const isToday = date === today;
        const lessons = lessonsOn(date);
        const isWeekend = index >= 5;
        column.classList.toggle('day-column--collapsed', lessons.length === 0);
        column.classList.toggle('week__day--narrow', isWeekend && lessons.length === 0);

        fillColumn(column, date, {
          isToday,
          lessons,
          highlight: isToday ? featuredLesson(lessons, minutesNow) : null,
          showProgress: true,
          minutesNow,
          emptyText: inRange(date) ? TEXT_NO_LESSONS : TEXT_NO_DATA_SHORT,
        });
        return column;
      })
    );

    // Missing data must not look like "no lessons", also in collapsed mobile rows.
    const outside = days.filter((date) => !inRange(date)).length;
    const status = $('status');
    status.hidden = outside === 0;
    status.textContent =
      outside === 7 ? 'Selle nädala andmeid pole laaditud.' : 'Osa selle nädala päevi on väljaspool laaditud andmeid.';
  }

  // --- Rendering: entry ---------------------------------------------------------

  function render() {
    if (!timetable) return;
    const current = now();
    const today = toIsoDate(current);
    const minutesNow = current.getHours() * 60 + current.getMinutes();
    const route = currentRoute();
    const isWeek = route.view === 'week';

    document.querySelector('.main__content').hidden = isWeek;
    $('week').hidden = !isWeek;
    renderNav(route, today);

    if (isWeek) {
      renderWeek(route.date, today, minutesNow);
    } else {
      $('status').hidden = true;
      renderDay(route.date, today, minutesNow);
    }
  }

  // --- Events ---------------------------------------------------------------

  function step(direction) {
    const route = currentRoute();
    goTo(route.view, addDays(route.date, route.view === 'week' ? 7 * direction : direction));
  }

  function bindEvents() {
    document.querySelectorAll('.date-nav__prev').forEach((b) => b.addEventListener('click', () => step(-1)));
    document.querySelectorAll('.date-nav__next').forEach((b) => b.addEventListener('click', () => step(1)));
    document.querySelectorAll('.view-tab[data-view]').forEach((tab) =>
      tab.addEventListener('click', () => {
        const today = toIsoDate(now());
        const view = tab.dataset.view;
        if (view === 'week') {
          // The week of the day being viewed (today when nothing is selected).
          goTo('week', currentRoute().date);
        } else {
          goTo('day', view === 'tomorrow' ? addDays(today, 1) : today);
        }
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
      renderNav(currentRoute(), toIsoDate(now()));
      status.hidden = false;
      status.textContent =
        location.protocol === 'file:'
          ? 'Tunniplaani andmeid ei saa failist laadida. Ava leht serveri kaudu (npm run dev või GitHub Pages).'
          : 'Tunniplaani andmeid ei õnnestunud laadida. Proovi lehte uuesti laadida.';
    }
  }

  init();
})();
