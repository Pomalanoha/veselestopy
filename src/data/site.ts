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

export const partners = [
  {
    name: "Salomon",
    href: "https://www.salomon.com/",
    // až bude oficiální logo, ulož ho do public/images/partners/ a doplň cestu;
    // do té doby se zobrazí název
    logo: "",
  },
  {
    name: "Neversecond",
    href: "https://neversecond.com/",
    // doplň soubor public/images/partners/neversecond.png
    logo: "/images/partners/neversecond.png",
  },
  {
    name: "FyzioFit",
    href: "https://fyziofit.eu/",
    logo: "/images/partners/fyziofit.png",
  },
  {
    name: "Vámoš 66",
    href: "https://www.vamos66.cz/",
    // doplň soubor public/images/partners/vamos66.png
    logo: "/images/partners/vamos66.png",
  },
];

export const email = "vesely.naj@gmail.com";

// Strava profil (pro pozdější napojení widgetu posledních aktivit)
export const stravaAthleteId = "49916569";
