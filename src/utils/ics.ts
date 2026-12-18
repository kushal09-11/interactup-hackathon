import type { CommunityEvent } from '../data/community';

function formatIcsDate(dateIso: string, timeHHMM: string, addMinutes = 0): string {
  const [year, month, day] = dateIso.split('-').map(Number);
  const [hours, minutes] = timeHHMM.split(':').map(Number);
  // Convert IST (UTC+5:30) to UTC for portable .ics export
  const utcMs = Date.UTC(year, month - 1, day, hours, minutes) - 330 * 60 * 1000 + addMinutes * 60 * 1000;
  const d = new Date(utcMs);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;
}

function escapeIcsText(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

export function downloadEventIcs(event: CommunityEvent): void {
  const dtStart = formatIcsDate(event.dateIso, event.startTime, 0);
  const dtEnd = formatIcsDate(event.dateIso, event.startTime, event.durationMin);
  const dtStamp = formatIcsDate('2026-12-18', '12:00', 0);

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//InteractUp//Community Events//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${event.id}@interactup.in`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeIcsText(event.title)}`,
    `DESCRIPTION:${escapeIcsText(event.summary)}`,
    `LOCATION:${escapeIcsText(event.format)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${event.id}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
