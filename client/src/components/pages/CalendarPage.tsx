import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";
import type { Event } from "@/lib/content";
import {
  addDays,
  addMonths,
  downloadIcs,
  eventKinds,
  eventsOn,
  filterEvents,
  formatDayLong,
  formatEventRange,
  formatMonth,
  monthGrid,
  monthOf,
  readCalendarQuery,
  shiftDayByMonths,
  sortEvents,
  todayIso,
  upcomingEvents,
  weekdayIndex,
  weekdayNames,
  writeCalendarQuery,
  type CalendarFile,
  type CalendarQuery,
} from "@/lib/calendar";
import { useHashView } from "@/lib/hash-view";
import { useContent } from "@/lib/use-content";
import "@/styles/documents.css";
import "@/styles/calendar.css";

function EventCard({ event }: { event: Event }) {
  const { t } = useTranslation();
  return (
    <article className="event-card">
      <h3 className="event-card__title">{event.title}</h3>
      <dl className="event-card__meta">
        <div>
          <dt>{t("calendar.dateLabel")}</dt>
          <dd>{formatEventRange(event)}</dd>
        </div>
        {event.location ? (
          <div>
            <dt>{t("calendar.placeLabel")}</dt>
            <dd>{event.location}</dd>
          </div>
        ) : null}
        {event.discipline ? (
          <div>
            <dt>{t("calendar.disciplineLabel")}</dt>
            <dd>{event.discipline}</dd>
          </div>
        ) : null}
        {event.kind ? (
          <div>
            <dt>{t("calendar.kindLabel")}</dt>
            <dd>{t(`calendar.kinds.${event.kind}`)}</dd>
          </div>
        ) : null}
      </dl>
      {event.attachments?.length ? (
        <ul className="event-card__files" aria-label={t("calendar.attachments")}>
          {event.attachments.map((file) => (
            <li key={file.url}>
              <a href={file.url} target="_blank" rel="noopener noreferrer">
                {file.title}
                <span className="visually-hidden"> {t("calendar.newTab")}</span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
      <button className="btn btn--ghost" type="button" onClick={() => downloadIcs(event)}>
        {t("calendar.addToCalendar")}
        <span className="visually-hidden">: {event.title}</span>
      </button>
    </article>
  );
}

function EventList({ events }: { events: Event[] }) {
  return (
    <ul className="event-list">
      {events.map((event) => (
        <li key={event.id}>
          <EventCard event={event} />
        </li>
      ))}
    </ul>
  );
}

function groupByMonth(events: Event[]) {
  const groups: { month: string; events: Event[] }[] = [];
  for (const event of events) {
    const month = monthOf(event.startDate);
    const last = groups.at(-1);
    if (last?.month === month) last.events.push(event);
    else groups.push({ month, events: [event] });
  }
  return groups;
}

type MonthViewProps = {
  query: CalendarQuery;
  events: Event[];
  onMonth: (month: string) => void;
};

function MonthView({ query, events, onMonth }: MonthViewProps) {
  const { t } = useTranslation();
  const today = todayIso();
  const [selected, setSelected] = useState(query.day);
  const [syncedDay, setSyncedDay] = useState(query.day);
  if (query.day !== syncedDay) {
    setSyncedDay(query.day);
    if (monthOf(selected) !== query.month) setSelected(query.day);
  }
  const focusPending = useRef(false);
  const gridRef = useRef<HTMLTableElement>(null);
  const weeks = useMemo(() => monthGrid(query.month), [query.month]);
  const shortNames = useMemo(() => weekdayNames("short"), []);
  const longNames = useMemo(() => weekdayNames("long"), []);
  const monthLabel = formatMonth(query.month);
  const monthEvents = sortEvents(
    events.filter(
      (event) => monthOf(event.startDate) <= query.month && monthOf(event.endDate ?? event.startDate) >= query.month,
    ),
  );
  const dayEvents = sortEvents(eventsOn(events, selected));

  useEffect(() => {
    if (!focusPending.current) return;
    // The month in the hash updates one render later, so wait until the grid shows the day.
    const target = gridRef.current?.querySelector<HTMLButtonElement>(`button[data-day="${selected}"]`);
    if (!target) return;
    focusPending.current = false;
    target.focus();
  }, [selected, query.month]);

  const moveTo = (day: string) => {
    focusPending.current = true;
    setSelected(day);
    if (monthOf(day) !== query.month) onMonth(monthOf(day));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTableElement>) => {
    const steps: Record<string, () => string> = {
      ArrowLeft: () => addDays(selected, -1),
      ArrowRight: () => addDays(selected, 1),
      ArrowUp: () => addDays(selected, -7),
      ArrowDown: () => addDays(selected, 7),
      Home: () => addDays(selected, -weekdayIndex(selected)),
      End: () => addDays(selected, 6 - weekdayIndex(selected)),
      PageUp: () => shiftDayByMonths(selected, -1),
      PageDown: () => shiftDayByMonths(selected, 1),
    };
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();
    moveTo(step());
  };

  const changeMonth = (delta: number) => {
    const month = addMonths(query.month, delta);
    setSelected(monthOf(today) === month ? today : `${month}-01`);
    onMonth(month);
  };

  return (
    <div className="cal-month">
      <div className="cal-month__head">
        <button type="button" className="cal-month__nav" onClick={() => changeMonth(-1)}>
          <span aria-hidden="true">‹</span>
          <span className="visually-hidden">{t("calendar.prevMonth")}</span>
        </button>
        <h2 className="cal-month__title" id="cal-month-title" aria-live="polite">
          {monthLabel}
        </h2>
        <button type="button" className="cal-month__nav" onClick={() => changeMonth(1)}>
          <span aria-hidden="true">›</span>
          <span className="visually-hidden">{t("calendar.nextMonth")}</span>
        </button>
      </div>
      <p className="cal-month__hint" id="cal-month-hint">
        {t("calendar.keyboardHint")}
      </p>
      <table
        ref={gridRef}
        className="cal-grid"
        role="grid"
        aria-labelledby="cal-month-title"
        aria-describedby="cal-month-hint"
        onKeyDown={onKeyDown}
      >
        <thead>
          <tr>
            {shortNames.map((name, index) => (
              <th key={name} scope="col" abbr={longNames[index]}>
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => (
            <tr key={week[0]}>
              {week.map((day) => {
                const items = sortEvents(eventsOn(events, day));
                const outside = monthOf(day) !== query.month;
                const isSelected = day === selected;
                const className = [
                  "cal-day",
                  outside ? "cal-day--outside" : "",
                  day === today ? "cal-day--today" : "",
                  isSelected ? "cal-day--selected" : "",
                  items.length ? "cal-day--busy" : "",
                ]
                  .filter(Boolean)
                  .join(" ");
                return (
                  <td key={day} role="gridcell" aria-selected={isSelected}>
                    <button
                      type="button"
                      className={className}
                      data-day={day}
                      tabIndex={isSelected ? 0 : -1}
                      aria-current={day === today ? "date" : undefined}
                      aria-label={t("calendar.dayLabel", { date: formatDayLong(day), count: items.length })}
                      onClick={() => moveTo(day)}
                    >
                      <span className="cal-day__number" aria-hidden="true">
                        {Number(day.slice(8, 10))}
                      </span>
                      {items.length ? (
                        <span className="cal-day__events" aria-hidden="true">
                          {items.slice(0, 2).map((item) => (
                            <span key={item.id} className={`cal-day__event cal-day__event--${item.kind ?? "inna"}`}>
                              {item.title}
                            </span>
                          ))}
                          {items.length > 2 ? (
                            <span className="cal-day__more">{t("calendar.more", { count: items.length - 2 })}</span>
                          ) : null}
                        </span>
                      ) : null}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <section className="cal-section" aria-labelledby="cal-day-title">
        <h2 id="cal-day-title" aria-live="polite">
          {t("calendar.dayTitle", { date: formatDayLong(selected) })}
        </h2>
        {dayEvents.length ? <EventList events={dayEvents} /> : <p>{t("calendar.dayEmpty")}</p>}
      </section>

      <section className="cal-section" aria-labelledby="cal-month-list">
        <h2 id="cal-month-list">{t("calendar.monthListTitle", { month: monthLabel })}</h2>
        {monthEvents.length ? <EventList events={monthEvents} /> : <p>{t("calendar.monthEmpty")}</p>}
      </section>
    </div>
  );
}

export function CalendarPage() {
  const { t } = useTranslation();
  const { view, goTo } = useHashView();
  const content = useContent<CalendarFile>("content/kalendarz.json");
  const query = readCalendarQuery(view.search);

  const readyEvents = content.status === "ready" ? content.data.events : null;
  const events = useMemo(() => readyEvents ?? [], [readyEvents]);
  const disciplines = useMemo(
    () =>
      [...new Set(events.map((event) => event.discipline).filter((value): value is string => Boolean(value)))].sort(
        (a, b) => a.localeCompare(b, "pl"),
      ),
    [events],
  );
  const kinds = eventKinds.filter((kind) => events.some((event) => event.kind === kind));
  const filtered = filterEvents(events, query);
  const upcoming = upcomingEvents(filtered);
  const demo = content.status === "ready" && (content.data.demo || events.some((event) => event.demo));
  const missing = content.status === "error" && content.error.status === 404;

  const commit = (partial: Partial<CalendarQuery>) => {
    const search = writeCalendarQuery({ ...query, ...partial });
    if (search === (view.search ?? "")) return;
    goTo({ name: "calendar", pageId: "kalendarz", search });
  };

  return (
    <main id="main" tabIndex={-1} className="page">
      <div className="container">
        <h1>{t("calendar.title")}</h1>
        <p className="lead">{t("calendar.lead")}</p>

        {demo ? (
          <p className="cal-demo" role="note">
            <strong>{t("calendar.demoTitle")}</strong> {t("calendar.demo")}
          </p>
        ) : null}

        <div className="cal-toolbar">
          <div className="cal-switch" role="group" aria-label={t("calendar.viewLabel")}>
            <button
              type="button"
              aria-pressed={query.view === "list"}
              onClick={() => commit({ view: "list" })}
            >
              {t("calendar.viewList")}
            </button>
            <button
              type="button"
              aria-pressed={query.view === "month"}
              onClick={() => commit({ view: "month" })}
            >
              {t("calendar.viewMonth")}
            </button>
          </div>
          <label className="doc-field">
            <span>{t("calendar.disciplineLabel")}</span>
            <select
              value={query.discipline}
              onChange={(event) => commit({ discipline: event.target.value })}
              disabled={content.status !== "ready"}
            >
              <option value="">{t("calendar.allDisciplines")}</option>
              {disciplines.map((discipline) => (
                <option key={discipline} value={discipline}>
                  {discipline}
                </option>
              ))}
            </select>
          </label>
          <label className="doc-field">
            <span>{t("calendar.kindLabel")}</span>
            <select
              value={query.kind}
              onChange={(event) => commit({ kind: event.target.value })}
              disabled={content.status !== "ready"}
            >
              <option value="">{t("calendar.allKinds")}</option>
              {kinds.map((kind) => (
                <option key={kind} value={kind}>
                  {t(`calendar.kinds.${kind}`)}
                </option>
              ))}
            </select>
          </label>
        </div>

        {content.status === "loading" ? (
          <p className="doc-count" aria-live="polite">
            {t("documents.loading")}
          </p>
        ) : null}

        {missing ? <p>{t("calendar.missing")}</p> : null}

        {content.status === "error" && !missing ? (
          <div>
            <p className="doc-count" role="alert">
              {t("calendar.error")}
            </p>
            <button className="btn" type="button" onClick={content.retry}>
              {t("documents.retry")}
            </button>
          </div>
        ) : null}

        {content.status === "ready" && query.view === "month" ? (
          <MonthView query={query} events={filtered} onMonth={(month) => commit({ month, day: `${month}-01` })} />
        ) : null}

        {content.status === "ready" && query.view === "list" ? (
          <>
            <p className="doc-count" aria-live="polite">
              {t("calendar.count", { count: upcoming.length })}
            </p>
            {upcoming.length === 0 ? (
              <p>{events.length === 0 ? t("calendar.missing") : t("calendar.empty")}</p>
            ) : (
              groupByMonth(upcoming).map((group) => (
                <section key={group.month} className="cal-section" aria-labelledby={`cal-${group.month}`}>
                  <h2 id={`cal-${group.month}`} className="cal-section__month">
                    {formatMonth(group.month)}
                  </h2>
                  <EventList events={group.events} />
                </section>
              ))
            )}
          </>
        ) : null}
      </div>
    </main>
  );
}
