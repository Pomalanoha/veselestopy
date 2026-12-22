export const site = {
  title: "veselestopy.cz",
  author: "Jan Veselý",
  tagline: "Můj běžecký deník: Cesta k maratonu pod 3 hodiny",
  description:
    "Sdílím svoji cestu k maratonu pod 3 hodiny. Najdete tu běžecké tipy, recenze vybavení a inspiraci pro radost z pohybu.",
  quote:
    "Běh není jen o rychlosti nebo vzdálenosti; je to cesta k vnitřní svobodě a poznání sebe sama.",
  // nejbližší pokus o cíl, zdroj: článek o Budapešťském maratonu
  gap: {
    value: "89 sekund",
    text: "mi chybělo v Budapešti. Doběhl jsem za 3:01:29 a hranici tří hodin honím dál.",
    href: "/clanky/budapestsky-maraton-pribeh-osobaku-a-datove-preciznosti",
  },
  nextRace: "Příští zastávka: půlmaraton v Berlíně, duben 2027",
  portrait: "/images/clanky/OaSKJuvYwZZjLvF5ngM3drefqk.png",
};

export const nav = [
  { label: "Úvod", href: "/" },
  { label: "Deník", href: "/denik" },
  { label: "Články", href: "/clanky" },
  { label: "AI trenér", href: "/ai-trener" },
  { label: "O mně", href: "/o-mne" },
];

export const socials = [
  { label: "X", href: "https://x.com/VeselyJan" },
  { label: "Instagram", href: "https://www.instagram.com/smutnakjan/?hl=cs" },
  { label: "Facebook", href: "https://www.facebook.com/veselyjan/" },
  { label: "Threads", href: "https://www.threads.net/@smutnakjan" },
];

// width: šířka loga v % karty, nastavená tak, aby loga působila stejně velká
// (široká nízká loga potřebují víc místa než vysoká); soubory bez prázdných okrajů
// Jen partneři, kteří s použitím loga souhlasí. Salomon a Coros sem nepatří, jsou v `gear` jen slovem.
export const partners = [
  {
    name: "Neversecond",
    href: "https://eu.never2.com/?country=CZ",
    logo: "/images/partners/neversecond.png",
    width: 76,
  },
  {
    name: "Carne Labs",
    href: "https://www.carnelabs.eu/",
    logo: "/images/partners/carnelabs.png",
    width: 68,
  },
  {
    name: "FyzioFit",
    href: "https://fyziofit.eu/",
    logo: "/images/partners/fyziofit.png",
    width: 56,
  },
  {
    name: "Vámoš 66",
    href: "https://www.vamos66.cz/",
    logo: "/images/partners/vamos66.png",
    width: 64,
  },
];

// Výbava pod logy: bez log a odkazů, aby nepůsobila jako partnerství
export const gear =
  "Běhám v botách Salomon a s hodinkami Coros. Je to výbava, kterou používám, ne partneři tohoto webu.";

export const email = "vesely.naj@gmail.com";

// Strava profil (pro pozdější napojení widgetu posledních aktivit)
export const stravaAthleteId = "49916569";
