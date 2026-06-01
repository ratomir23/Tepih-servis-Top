import { Link } from "@tanstack/react-router";

const NAV = [
  { to: "/" as const, label: "Početna" },
  { to: "/bazensko-pranje-tepiha" as const, label: "Bazensko pranje" },
  { to: "/antivirusno-pranje-tepiha" as const, label: "Antivirusno pranje" },
  { to: "/dubinsko-ciscenje" as const, label: "Dubinsko čišćenje" },
  { to: "/opsivanje-i-prekrajanje-tepiha" as const, label: "Opšivanje" },
  { to: "/izrada-novih-resa-tepiha" as const, label: "Izrada resa" },
  { to: "/kako-radimo" as const, label: "Kako radimo" },
  { to: "/o-nama" as const, label: "O nama" },
  { to: "/cenovnik" as const, label: "Cenovnik" },
  { to: "/kontakt" as const, label: "Kontakt" },
];

const ZONES = [
  "Novi Beograd",
  "Zemun",
  "Vračar",
  "Voždovac",
  "Banovo brdo",
  "Dorćol",
  "Zvezdara",
  "Palilula",
  "Rakovica",
  "Čukarica",
];

export function Footer() {
  return (
    <footer className="bg-ink text-cream/80 pb-12 pt-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 text-gold font-display text-lg">
                T
              </span>
              <div>
                <div className="font-display text-lg text-cream">Tepih Servis Top</div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-cream/50">
                  Beograd · Premium servis
                </div>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm text-cream/60">
              Profesionalno bazensko i dubinsko pranje tepiha, nameštaja i dušeka u Beogradu.
              Preuzimanje i dostava na vašu adresu.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-[10px] uppercase tracking-[0.3em] text-gold">Navigacija</div>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="hover:text-gold">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="text-[10px] uppercase tracking-[0.3em] text-gold">Kontakt</div>
            <ul className="mt-5 space-y-3 text-sm">
              <li><a href="tel:+381600000000" className="hover:text-gold">+381 60 000 0000</a></li>
              <li><a href="mailto:info@tepihservistop.rs" className="hover:text-gold">info@tepihservistop.rs</a></li>
            </ul>
            <div className="mt-6 text-[10px] uppercase tracking-[0.3em] text-gold">Radno vreme</div>
            <ul className="mt-3 space-y-2 text-sm text-cream/70">
              <li>Pon – Sub: 08:00 – 20:00</li>
              <li>Nedelja: po dogovoru</li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="text-[10px] uppercase tracking-[0.3em] text-gold">Servisne zone</div>
            <ul className="mt-5 grid grid-cols-1 gap-2 text-sm text-cream/70">
              {ZONES.map((z) => (
                <li key={z}>{z}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream/40 md:flex-row">
          <div>© {new Date().getFullYear()} Tepih Servis Top. Sva prava zadržana.</div>
          <div className="uppercase tracking-[0.25em]">tepihservistop.rs · Beograd</div>
        </div>
      </div>
    </footer>
  );
}
