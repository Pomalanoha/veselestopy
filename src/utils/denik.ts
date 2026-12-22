import { getCollection, type CollectionEntry } from "astro:content";
import { isUat } from "./env";

export type Week = CollectionEntry<"denik">;
export type Kind = Week["data"]["days"][number]["kind"];

export const kinds: Record<Kind, { label: string; level: number }> = {
  zavod: { label: "Závod", level: 100 },
  kvalita: { label: "Kvalita", level: 80 },
  dlouhy: { label: "Dlouhý běh", level: 60 },
  lehce: { label: "Lehce", level: 35 },
  sila: { label: "Síla", level: 25 },
  jiny: { label: "Jiný sport", level: 35 },
  volno: { label: "Volno", level: 3 },
};

/** Schválené týdny od nejnovějšího. Ukázkové (sample) jen na testovací verzi. */
export async function getWeeks(): Promise<Week[]> {
  const weeks = await getCollection("denik", ({ data }) => data.approved && (isUat || !data.sample));
  return weeks.sort((a, b) => b.data.start.valueOf() - a.data.start.valueOf());
}

export const formatKm = (km: number) => `${km.toLocaleString("cs-CZ")} km`;

export function formatRange(start: Date, end: Date): string {
  const f = (d: Date, o: Intl.DateTimeFormatOptions) =>
    d.toLocaleDateString("cs-CZ", { timeZone: "UTC", ...o });
  return `${f(start, { day: "numeric", month: "numeric" })} až ${f(end, { day: "numeric", month: "numeric", year: "numeric" })}`;
}
