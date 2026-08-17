import data from "../../data/exhibitions.json";

export interface PressInfo {
  outlet: string;
  headline: string;
  byline: string;
  date_label: string;
  quote: string;
  body: string[];
}

export interface Exhibition {
  slug: string;
  title: string;
  subtitle: string;
  location: string;
  date_label: string;
  start: string;
  end: string | null;
  status: "current" | "past";
  is_upcoming: boolean;
  description: string;
  press?: PressInfo;
  images: string[];
  cover: string | null;
}

export const exhibitions: Exhibition[] = data as Exhibition[];

// Ende einer Ausstellung. Fehlt `end`, gilt der letzte Tag des Startmonats —
// ohne diese Annahme bliebe ein Eintrag ohne Enddatum ewig "aktuell".
function endsAt(e: Exhibition): Date {
  if (e.end) return new Date(`${e.end}T23:59:59Z`);
  const start = new Date(`${e.start}T00:00:00Z`);
  return new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 0, 23, 59, 59));
}

// `is_upcoming` allein reicht nicht: das Flag wird von Hand gepflegt und blieb
// nach "ganz anders" (Mai 2026) monatelang stehen, sodass die Startseite im
// August noch "Aktuelle Ausstellung" zeigte. Das Datum entscheidet mit.
export function isRunning(e: Exhibition, today: Date = new Date()): boolean {
  return e.is_upcoming && endsAt(e) >= today;
}

export function upcoming(today: Date = new Date()): Exhibition | undefined {
  return exhibitions.find((e) => isRunning(e, today));
}

export function past(today: Date = new Date()): Exhibition[] {
  return exhibitions.filter((e) => !isRunning(e, today));
}

/** Jüngste vergangene Ausstellung — für die Startseite, wenn gerade keine läuft. */
export function latestPast(today: Date = new Date()): Exhibition | undefined {
  return past(today)
    .slice()
    .sort((a, b) => b.start.localeCompare(a.start))[0];
}

export function getExhibition(slug: string): Exhibition | undefined {
  return exhibitions.find((e) => e.slug === slug);
}
