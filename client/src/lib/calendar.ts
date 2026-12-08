import { site } from "@/config/site";
import type { Event } from "@/lib/content";

export const eventKinds = ["mistrzowska", "masowa", "turystyczna", "inna"] as const;

export type EventKind = (typeof eventKinds)[number];

export type CalendarFile = {
  demo?: boolean;
  updatedAt?: string;
  events: Event[];
};

export type CalendarView = "list" | "month";

export type CalendarQuery = {
  view: CalendarView;
  /** `YYYY-MM` */
  month: string;
  /** `YYYY-MM-DD`, selected day in the month view. */
  day: string;
  discipline: string;
  kind: string;
};

const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;
const ISO_MONTH = /^\d{4}-\d{2}$/;

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function toIso(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Noon avoids DST shifts when adding days. */
export function fromIso(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, (month || 1) - 1, day || 1, 12);
}

export function todayIso() {
  return toIso(new Date());
}

export function addDays(iso: string, days: number) {
  const date = fromIso(iso);
  date.setDate(date.getDate() + days);
  return toIso(date);
}

export function monthOf(iso: string) {
  return iso.slice(0, 7);
}

export function addMonths(month: string, delta: number) {
  const [year, m] = month.split("-").map(Number);
  const date = new Date(year, m - 1 + delta, 1, 12);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}`;
}

/** Same day number in another month, clamped to its length. */
export function shiftDayByMonths(iso: string, delta: number) {
  const target = addMonths(monthOf(iso), delta);
  const [year, month] = target.split("-").map(Number);
  const last = new Date(year, month, 0).getDate();
  const day = Math.min(Number(iso.slice(8, 10)), last);
  return `${target}-${pad(day)}`;
}

/** Monday-first index, 0 = Monday. */
export function weekdayIndex(iso: string) {
  return (fromIso(iso).getDay() + 6) % 7;
}

/** Weeks of the month, Monday first, padded with days of adjacent months. */
export function monthGrid(month: string): string[][] {
  const first = `${month}-01`;
  let cursor = addDays(first, -weekdayIndex(first));
  const weeks: string[][] = [];
  do {
    const week: string[] = [];
    for (let i = 0; i < 7; i += 1) {
      week.push(cursor);
      cursor = addDays(cursor, 1);
    }
    weeks.push(week);
  } while (monthOf(cursor) === month);
  return weeks;
}

export function eventEnd(event: Event) {
  return event.endDate && event.endDate >= event.startDate ? event.endDate : event.startDate;
}

export function eventOn(event: Event, iso: string) {
  return event.startDate <= iso && eventEnd(event) >= iso;
}

export function eventsOn(events: Event[], iso: string) {
  return events.filter((event) => eventOn(event, iso));
}

export function sortEvents(events: Event[]) {
  return [...events].sort(
    (a, b) => a.startDate.localeCompare(b.startDate) || a.title.localeCompare(b.title, "pl"),
  );
}

export function upcomingEvents(events: Event[], from = todayIso()) {
  return sortEvents(events.filter((event) => eventEnd(event) >= from));
}

export function filterEvents(events: Event[], query: Pick<CalendarQuery, "discipline" | "kind">) {
  return events.filter((event) => {
    if (query.discipline && event.discipline !== query.discipline) return false;
    if (query.kind && event.kind !== query.kind) return false;
    return true;
  });
}

export function readCalendarQuery(search: string | undefined, today = todayIso()): CalendarQuery {
  const params = new URLSearchParams(search ?? "");
  const rawDay = params.get("day") ?? "";
  const rawMonth = params.get("month") ?? "";
  const kind = params.get("kind") ?? "";
  const month = ISO_MONTH.test(rawMonth) ? rawMonth : ISO_DAY.test(rawDay) ? monthOf(rawDay) : monthOf(today);
  const day = ISO_DAY.test(rawDay) && monthOf(rawDay) === month ? rawDay : monthOf(today) === month ? today : `${month}-01`;
  return {
    view: params.get("view") === "month" ? "month" : "list",
    month,
    day,
    discipline: params.get("discipline") ?? "",
    kind: eventKinds.includes(kind as EventKind) ? kind : "",
  };
}

export function writeCalendarQuery(query: CalendarQuery, today = todayIso()) {
  const params = new URLSearchParams();
  if (query.view === "month") {
    params.set("view", "month");
    if (query.month !== monthOf(today)) params.set("month", query.month);
    if (query.day !== today && query.day !== `${query.month}-01`) params.set("day", query.day);
  }
  if (query.discipline) params.set("discipline", query.discipline);
  if (query.kind) params.set("kind", query.kind);
  return params.toString();
}

export function formatDayLong(iso: string) {
  return new Intl.DateTimeFormat("pl-PL", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(fromIso(iso));
}

export function formatMonth(month: string) {
  return new Intl.DateTimeFormat("pl-PL", { month: "long", year: "numeric" }).format(fromIso(`${month}-01`));
}

export function formatEventRange(event: Event) {
  const end = eventEnd(event);
  const full = new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", year: "numeric" });
  if (end === event.startDate) return full.format(fromIso(event.startDate));
  return full.formatRange(fromIso(event.startDate), fromIso(end));
}

export function weekdayNames(style: "short" | "long") {
  const format = new Intl.DateTimeFormat("pl-PL", { weekday: style });
  // 2024-01-01 was a Monday.
  return Array.from({ length: 7 }, (_, i) => format.format(fromIso(addDays("2024-01-01", i))));
}

function escapeIcs(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}

/** RFC 5545 folds content lines at 75 octets. */
function foldIcsLine(line: string) {
  const encoder = new TextEncoder();
  const parts: string[] = [];
  let current = "";
  let size = 0;
  for (const char of line) {
    const bytes = encoder.encode(char).length;
    const limit = parts.length === 0 ? 75 : 74;
    if (size + bytes > limit) {
      parts.push(current);
      current = "";
      size = 0;
    }
    current += char;
    size += bytes;
  }
  parts.push(current);
  return parts.join("\r\n ");
}

function icsDate(iso: string) {
  return iso.replace(/-/g, "");
}

function icsStamp(date: Date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

export function buildIcs(event: Event, now = new Date()) {
  const description = [
    event.discipline,
    ...(event.attachments ?? []).map((attachment) => `${attachment.title}: ${attachment.url}`),
  ]
    .filter(Boolean)
    .join("\n");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    `PRODID:-//${site.name}//lzs.pl//PL`,
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.id}@lzs.pl`,
    `DTSTAMP:${icsStamp(now)}`,
    `DTSTART;VALUE=DATE:${icsDate(event.startDate)}`,
    `DTEND;VALUE=DATE:${icsDate(addDays(eventEnd(event), 1))}`,
    `SUMMARY:${escapeIcs(event.title)}`,
    event.location ? `LOCATION:${escapeIcs(event.location)}` : "",
    description ? `DESCRIPTION:${escapeIcs(description)}` : "",
    "END:VEVENT",
    "END:VCALENDAR",
  ].filter(Boolean);
  return `${lines.map(foldIcsLine).join("\r\n")}\r\n`;
}

export function downloadIcs(event: Event) {
  const blob = new Blob([buildIcs(event)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${event.id}.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
