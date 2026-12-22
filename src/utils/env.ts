// Větev, ze které se web sestavuje (Cloudflare Workers Builds / Pages).
// Lokálně není nastavená a web se chová jako ostrý.
const branch = process.env.WORKERS_CI_BRANCH || process.env.CF_PAGES_BRANCH || "main";

export const isUat = branch !== "main";
