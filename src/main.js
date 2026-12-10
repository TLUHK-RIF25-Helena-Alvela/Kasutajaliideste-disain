// Day and week views of the RIF 2 timetable from src/data/timetable.json.
// URL: #paev=YYYY-MM-DD (day view, default today) or #nadal=YYYY-MM-DD (week view, Monday).
// Testing: ?aeg=2026-11-12T12:00 simulates the current time (the clock keeps running from it).

(() => {
  'use strict';

  const DATA_URL = 'src/data/timetable.json';
  const SUBJECTS_URL = 'src/data/subjects.json';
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

  // { view: 'day' | 'week' | 'month', date } – week: the Monday, month: the 1st.
  function currentRoute() {
    const month = /^#kuu=(\d{4})-(\d{2})$/.exec(location.hash);
    if (month && Number(month[2]) >= 1 && Number(month[2]) <= 12) {
      return { view: 'month', date: `${month[1]}-${month[2]}-01` };
    }
    const match = /^#(paev|nadal)=(\d{4}-\d{2}-\d{2})$/.exec(location.hash);
    if (match && !Number.isNaN(dateFromIso(match[2]).getTime())) {
      return match[1] === 'nadal' ? { view: 'week', date: mondayOf(match[2]) } : { view: 'day', date: match[2] };
    }
    return { view: 'day', date: toIsoDate(now()) };
  }

  function goTo(view, isoDate) {
    if (view === 'month') location.hash = `kuu=${isoDate.slice(0, 7)}`;
    else if (view === 'week') location.hash = `nadal=${mondayOf(isoDate)}`;
    else location.hash = `paev=${isoDate}`;
  }

  // First day of the month `months` away from the month of isoDate.
  function addMonths(isoDate, months) {
    const [y, m] = isoDate.split('-').map(Number);
    const d = new Date(Date.UTC(y, m - 1 + months, 1));
    return d.toISOString().slice(0, 10);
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
  let subjects = {}; // experiment: course descriptions by code (src/data/subjects.json)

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

  const formatMonth = (isoDate) => capitalize(fmt({ month: 'long', year: 'numeric' }).format(dateFromIso(isoDate)));
  const STEP_LABELS = {
    day: ['Eelmine päev', 'Järgmine päev'],
    week: ['Eelmine nädal', 'Järgmine nädal'],
    month: ['Eelmine kuu', 'Järgmine kuu'],
  };

  function renderNav(route, today) {
    const { view } = route;
    document.querySelectorAll('.date-nav').forEach((nav) => {
      const day = nav.querySelector('.date-nav__day');
      const week = nav.querySelector('.date-nav__week');
      const withYear = nav.classList.contains('main__date-nav'); // desktop instance
      if (view === 'month') {
        day.textContent = formatMonth(route.date); // "November 2026"
        day.dateTime = route.date.slice(0, 7);
      } else if (view === 'week') {
        day.textContent = formatWeekRange(route.date, withYear);
        day.dateTime = `${route.date.slice(0, 4)}-W${pad(weekNumber(route.date))}`;
      } else {
        day.textContent = formatLong(dateFromIso(route.date));
        day.dateTime = route.date;
      }
      week.hidden = view === 'month';
      week.textContent = `${weekNumber(route.date)}. nädal`;
      nav.querySelector('.date-nav__prev').setAttribute('aria-label', STEP_LABELS[view][0]);
      nav.querySelector('.date-nav__next').setAttribute('aria-label', STEP_LABELS[view][1]);
    });

    const tomorrow = addDays(today, 1);
    document.querySelectorAll('.view-tab[data-view]').forEach((tab) => {
      const tabView = tab.dataset.view;
      const isActive =
        view === 'day'
          ? (tabView === 'today' && route.date === today) || (tabView === 'tomorrow' && route.date === tomorrow)
          : tabView === view;
      tab.classList.toggle('view-tab--active', isActive);
      if (isActive) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    });

    const labels = {
      day: () => formatLong(dateFromIso(route.date)),
      week: () => `${weekNumber(route.date)}. nädal (${formatWeekRange(route.date, true)})`,
      month: () => formatMonth(route.date),
    };
    document.title = `${labels[view]()} – Minu tunniplaan – TLÜ Haapsalu kolledž`;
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
        const subjectButton = $('subject-button', item);
        const hasSubject = Boolean(lesson.code && subjects[lesson.code]);
        subjectButton.hidden = !hasSubject;
        if (hasSubject) {
          subjectButton.dataset.code = lesson.code;
          subjectButton.setAttribute('aria-label', `Aine tutvustus: ${lesson.subject}`);
        }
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
    setRangeStatus(days, 'Selle nädala andmeid pole laaditud.', 'Osa selle nädala päevi on väljaspool laaditud andmeid.');
  }

  // --- Rendering: month view --------------------------------------------------

  const desktopQuery = window.matchMedia('(min-width: 75em)');
  let selectedDay = null; // mobile: the day whose lessons are shown below the calendar

  const lessonCountText = (count) => (count === 0 ? 'tunde pole' : count === 1 ? '1 tund' : `${count} tundi`);
  const formatDayMonth = (d) => fmt({ day: 'numeric', month: 'long' }).format(d); // "26. november"

  function setRangeStatus(days, allText, someText) {
    const outside = days.filter((date) => !inRange(date)).length;
    const status = $('status');
    status.hidden = outside === 0;
    status.textContent = outside === days.length ? allText : someText;
  }

  // Desktop: calendar-day with up to 3 lesson-chips and "+N veel".
  function buildCalendarDay(date, lessons, featured) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'month__day calendar-day';

    const number = document.createElement('span');
    number.className = 'calendar-day__number';
    number.textContent = String(dateFromIso(date).getDate());
    button.append(number);

    const shown = lessons.slice(0, 3);
    shown.forEach((lesson) => {
      const chip = document.createElement('span');
      chip.className = 'calendar-day__lesson lesson-chip';
      chip.classList.toggle('lesson-chip--next', lesson === featured);
      chip.textContent = `${lesson.start} ${lesson.subject}`;
      button.append(chip);
    });
    if (lessons.length > shown.length) {
      const more = document.createElement('span');
      more.className = 'calendar-day__more';
      more.textContent = `+${lessons.length - shown.length} veel`;
      button.append(more);
    }
    button.addEventListener('click', () => goTo('day', date));
    return button;
  }

  // Mobile: calendar-cell with a dot when the day has lessons.
  function buildCalendarCell(date, lessons) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'month__day calendar-cell';
    const isSelected = date === selectedDay;
    button.classList.toggle('calendar-cell--selected', isSelected);
    button.setAttribute('aria-pressed', String(isSelected));

    const number = document.createElement('span');
    number.className = 'calendar-cell__number';
    number.textContent = String(dateFromIso(date).getDate());
    button.append(number);

    if (lessons.length > 0) {
      const dot = document.createElement('span');
      dot.className = 'calendar-cell__dot';
      button.append(dot);
    }
    button.addEventListener('click', () => {
      selectedDay = date;
      render();
      // Keep keyboard focus on the same day after re-rendering.
      $('month').querySelector(`[data-date="${date}"]`)?.focus();
    });
    return button;
  }

  function renderSelectedDay(today, minutesNow) {
    const panel = $('selected-day');
    const template = document.getElementById('day-column-template');
    const column = template.content.firstElementChild.cloneNode(true);
    column.classList.remove('week__day');
    column.classList.add('selected-day');
    $('day-name', column).id = 'selected-day-title';
    column.setAttribute('aria-labelledby', 'selected-day-title');
    // Mobile month view: as in the week view, today's running lesson has the bar, the next one a red frame.
    const isToday = selectedDay === today;
    const lessons = lessonsOn(selectedDay);
    fillColumn(column, selectedDay, {
      isToday,
      lessons,
      highlight: isToday ? featuredLesson(lessons, minutesNow) : null,
      showProgress: true,
      minutesNow,
      emptyText: inRange(selectedDay) ? TEXT_NO_LESSONS : TEXT_NO_DATA_DAY,
    });
    panel.replaceChildren(column);
  }

  function renderMonth(firstOfMonth, today, minutesNow) {
    const isDesktop = desktopQuery.matches;
    const monthKey = firstOfMonth.slice(0, 7);
    if (!selectedDay || selectedDay.slice(0, 7) !== monthKey) {
      selectedDay = today.slice(0, 7) === monthKey ? today : firstOfMonth;
    }

    const start = mondayOf(firstOfMonth);
    const lastOfMonth = addDays(addMonths(firstOfMonth, 1), -1);
    const end = addDays(mondayOf(lastOfMonth), 6);

    const month = $('month');
    const weekdays = document.createElement('div');
    weekdays.className = 'month__weekdays';
    weekdays.setAttribute('aria-hidden', 'true'); // each day's aria-label names the weekday
    for (let i = 0; i < 7; i += 1) {
      const day = dateFromIso(addDays(start, i));
      const cell = document.createElement('span');
      cell.className = 'month__weekday';
      cell.innerHTML = '<span class="month__weekday-long"></span><span class="month__weekday-short"></span>';
      cell.firstChild.textContent = formatWeekday(day);
      cell.lastChild.textContent = formatWeekday(day).charAt(0);
      weekdays.append(cell);
    }

    const rows = [];
    const monthDays = [];
    for (let weekStart = start; weekStart <= end; weekStart = addDays(weekStart, 7)) {
      const row = document.createElement('div');
      row.className = 'month__week';
      for (let i = 0; i < 7; i += 1) {
        const date = addDays(weekStart, i);
        const isOutside = date.slice(0, 7) !== monthKey;
        if (isOutside) {
          // Days of the previous / next month: shown for orientation, not interactive.
          const cell = document.createElement('div');
          cell.className = `month__day ${isDesktop ? 'calendar-day calendar-day--outside' : 'calendar-cell calendar-cell--outside'}`;
          cell.setAttribute('aria-hidden', 'true');
          cell.innerHTML = `<span class="${isDesktop ? 'calendar-day__number' : 'calendar-cell__number'}"></span>`;
          cell.firstChild.textContent = String(dateFromIso(date).getDate());
          row.append(cell);
          continue;
        }
        monthDays.push(date);
        const lessons = lessonsOn(date);
        const isToday = date === today;
        const featured = isToday ? featuredLesson(lessons, minutesNow).lesson : null;
        const button = isDesktop ? buildCalendarDay(date, lessons, featured) : buildCalendarCell(date, lessons);
        button.dataset.date = date;
        button.classList.toggle(isDesktop ? 'calendar-day--today' : 'calendar-cell--today', isToday);
        if (isToday) button.setAttribute('aria-current', 'date');
        const day = dateFromIso(date);
        const count = inRange(date) ? lessonCountText(lessons.length) : 'andmeid pole laaditud';
        button.setAttribute('aria-label', `${formatWeekday(day)}, ${formatDayMonth(day)}, ${count}`);
        row.append(button);
      }
      rows.push(row);
    }

    month.replaceChildren(weekdays, ...rows);
    if (!isDesktop) renderSelectedDay(today, minutesNow);
    setRangeStatus(monthDays, 'Selle kuu andmeid pole laaditud.', 'Osa selle kuu päevi on väljaspool laaditud andmeid.');
  }

  // --- Rendering: entry ---------------------------------------------------------

  function render() {
    if (!timetable) return;
    const current = now();
    const today = toIsoDate(current);
    const minutesNow = current.getHours() * 60 + current.getMinutes();
    const route = currentRoute();

    document.querySelector('.main__content').hidden = route.view !== 'day';
    $('week').hidden = route.view !== 'week';
    $('month-view').hidden = route.view !== 'month';
    renderNav(route, today);

    if (route.view === 'week') {
      renderWeek(route.date, today, minutesNow);
    } else if (route.view === 'month') {
      renderMonth(route.date, today, minutesNow);
    } else {
      $('status').hidden = true;
      renderDay(route.date, today, minutesNow);
    }
  }

  // --- Subject card (experiment) ----------------------------------------------

  const subjectDialog = document.querySelector('.subject-card');
  let subjectOpenerCode = null;

  function openSubjectCard(code) {
    const subject = subjects[code];
    if (!subject) return;
    subjectOpenerCode = code;
    $('subject-name', subjectDialog).textContent = subject.name;
    $('subject-meta', subjectDialog).textContent = `${subject.code} · ${subject.credits} EAP · ${subject.assessment}`;
    $('subject-aim', subjectDialog).textContent = subject.aim;
    $('subject-summary', subjectDialog).replaceChildren(
      ...subject.summary.map((text) => {
        const paragraph = document.createElement('p');
        paragraph.textContent = text;
        return paragraph;
      })
    );
    $('subject-link', subjectDialog).href = subject.source;
    subjectDialog.showModal();
  }

  function bindSubjectCard() {
    // Buttons are re-created on every render, so listen on the document.
    document.addEventListener('click', (event) => {
      const button = event.target.closest('.lesson-card__subject-button');
      if (button) openSubjectCard(button.dataset.code);
    });
    $('subject-close', subjectDialog).addEventListener('click', () => subjectDialog.close());
    // A click on the backdrop (outside the card) closes the dialog.
    subjectDialog.addEventListener('click', (event) => {
      if (event.target === subjectDialog) subjectDialog.close();
    });
    // The minute refresh may have replaced the opener, so return focus to a matching button.
    subjectDialog.addEventListener('close', () => {
      const opener = document.querySelector(`.lesson-card__subject-button[data-code="${subjectOpenerCode}"]:not([hidden])`);
      opener?.focus();
    });
  }

  // --- Events ---------------------------------------------------------------

  function step(direction) {
    const route = currentRoute();
    if (route.view === 'month') goTo('month', addMonths(route.date, direction));
    else goTo(route.view, addDays(route.date, route.view === 'week' ? 7 * direction : direction));
  }

  function bindEvents() {
    document.querySelectorAll('.date-nav__prev').forEach((b) => b.addEventListener('click', () => step(-1)));
    document.querySelectorAll('.date-nav__next').forEach((b) => b.addEventListener('click', () => step(1)));
    document.querySelectorAll('.view-tab[data-view]').forEach((tab) =>
      tab.addEventListener('click', () => {
        const today = toIsoDate(now());
        const view = tab.dataset.view;
        if (view === 'week' || view === 'month') {
          // The week / month of the day being viewed (today when nothing is selected).
          const route = currentRoute();
          const date = route.view === 'month' && view === 'week' ? selectedDay || route.date : route.date;
          goTo(view, date);
        } else {
          goTo('day', view === 'tomorrow' ? addDays(today, 1) : today);
        }
      })
    );
    window.addEventListener('hashchange', render);
    desktopQuery.addEventListener('change', render); // month view switches between grid and calendar
    setInterval(render, REFRESH_MS);
  }

  // --- Start ----------------------------------------------------------------

  async function init() {
    const status = $('status');
    bindEvents();
    bindSubjectCard();
    try {
      const [response, subjectData] = await Promise.all([
        fetch(DATA_URL, { cache: 'no-cache' }),
        // Optional: without subjects.json the timetable still works, only without the subject card.
        fetch(SUBJECTS_URL, { cache: 'no-cache' })
          .then((r) => (r.ok ? r.json() : null))
          .catch(() => null),
      ]);
      if (!response.ok) throw new Error(String(response.status));
      subjects = subjectData?.subjects || {};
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
