// Fetches the RIF 2 timetable from the HK iCal feed and saves it as JSON.
// Usage: npm run fetch-data
// No dependencies: uses Node's built-in fetch (Node 18+).

import { writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const GROUP_ID = 2; // RIF 2 in the timetable's group list
const MONTHS_AHEAD = 3;
const FEED_URL = 'https://start.hk.tlu.ee/sahtelbeta/tunniplaan/iCal.php';
const OUTPUT = resolve(dirname(fileURLToPath(import.meta.url)), '../src/data/timetable.json');

// Range: 1st day of the previous month until the same day MONTHS_AHEAD months later.
// Local calendar dates (the timetable runs in Europe/Tallinn).
function firstOfPreviousMonth(date) {
  return new Date(date.getFullYear(), date.getMonth() - 1, 1);
}

// Clamps to the month's last day, e.g. 30.11 + 3 months -> 28.02, not 2.03.
function addMonths(date, months) {
  const target = new Date(date.getFullYear(), date.getMonth() + months, 1);
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  target.setDate(Math.min(date.getDate(), lastDay));
  return target;
}

const pad = (n) => String(n).padStart(2, '0');
const toFeedDate = (d) => `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
const toIsoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

// Joins folded lines (RFC 5545: a line starting with space or tab continues the previous one).
function unfold(text) {
  return text.replace(/\r?\n[ \t]/g, '').split(/\r?\n/);
}

function unescapeText(value) {
  return value.replace(/\\n/gi, '\n').replace(/\\([,;\\])/g, '$1');
}

// "20261112T100000" -> { date: "2026-11-12", time: "10:00" }. Kept as local Tallinn time.
function parseDateTime(value) {
  const match = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})/.exec(value);
  if (!match) throw new Error(`Unexpected date-time: ${value}`);
  const [, year, month, day, hours, minutes] = match;
  return { date: `${year}-${month}-${day}`, time: `${hours}:${minutes}` };
}

// "Veebiraamistike rakendamine (HKI5122.HK)" -> subject and code.
function parseSummary(summary) {
  const match = /^(.*?)\s*\(([^()]+)\)\s*$/.exec(summary);
  return match ? { subject: match[1], code: match[2] } : { subject: summary.trim(), code: null };
}

// "[Juho Kalberg]" or "[A][B]" -> "Juho Kalberg" / "A, B". Text outside brackets is ignored.
function parseTeachers(description) {
  const names = [...description.matchAll(/\[([^\]]*)\]/g)]
    .map((m) => m[1].trim())
    .filter(Boolean);
  return names.length ? names.join(', ') : null;
}

export function parseIcs(text) {
  const lessons = [];
  let event = null;

  for (const line of unfold(text)) {
    if (line === 'BEGIN:VEVENT') {
      event = {};
    } else if (line === 'END:VEVENT') {
      const start = parseDateTime(event.DTSTART);
      const end = parseDateTime(event.DTEND);
      const { subject, code } = parseSummary(event.SUMMARY ?? '');
      lessons.push({
        date: start.date,
        start: start.time,
        end: end.time,
        subject,
        code,
        teacher: parseTeachers(event.DESCRIPTION ?? ''),
        room: event.LOCATION?.trim() || null,
      });
      event = null;
    } else if (event) {
      const colon = line.indexOf(':');
      if (colon === -1) continue;
      const name = line.slice(0, colon).split(';')[0]; // drop parameters like ;TZID=
      event[name] = unescapeText(line.slice(colon + 1));
    }
  }

  return lessons.sort((a, b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start));
}

async function main() {
  const today = new Date();
  const from = firstOfPreviousMonth(today);
  const to = addMonths(today, MONTHS_AHEAD);
  const url = `${FEED_URL}?search=${toFeedDate(from)}/${toFeedDate(to)}/1/${GROUP_ID}///`;

  const response = await fetch(url);
  if (!response.ok) throw new Error(`Request failed: ${response.status} ${response.statusText}`);
  const text = await response.text();
  if (!text.startsWith('BEGIN:VCALENDAR')) throw new Error('Response is not an iCal file');

  const lessons = parseIcs(text);
  const data = {
    updated: new Date().toISOString(),
    group: 'RIF 2',
    from: toIsoDate(from),
    to: toIsoDate(to),
    source: url,
    lessons,
  };

  await mkdir(dirname(OUTPUT), { recursive: true });
  await writeFile(OUTPUT, `${JSON.stringify(data, null, 2)}\n`);
  console.log(`Saved ${lessons.length} lessons (${data.from} – ${data.to}) to src/data/timetable.json`);
}

// Run only when executed directly, so parseIcs can be imported for checks.
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error.message);
    process.exit(1);
  });
}
