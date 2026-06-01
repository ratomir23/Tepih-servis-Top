import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, ChevronDown } from "lucide-react";

const NAV: Array<{
  to: string;
  label: string;
  children?: { to: string; label: string }[];
}> = [
  { to: "/", label: "Početna" },
  { to: "/bazensko-pranje-tepiha", label: "Bazensko pranje" },
  { to: "/antivirusno-pranje-tepiha", label: "Antivirusno pranje" },
  {
    to: "/dubinsko-ciscenje",
    label: "Dodatne usluge",
    children: [
      { to: "/dubinsko-ciscenje", label: "Dubinsko čišćenje" },
      { to: "/opsivanje-i-prekrajanje-tepiha", label: "Opšivanje i prekrajanje" },
      { to: "/izrada-novih-resa-tepiha", label: "Izrada novih resa" },
    ],
  },
  { to: "/kako-radimo", label: "Kako radimo" },
  { to: "/o-nama", label: "O nama" },
  { to: "/cenovnik", label: "Cenovnik" },
  { to: "/kontakt", label: "Kontakt" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white border-b border-ink/10 shadow-[0_1px_8px_color-mix(in_oklab,var(--ink-deep)_8%,transparent)]">
      <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-4 lg:h-14 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/50 text-gold font-display text-sm">
            T
          </span>
          <div className="leading-tight">
            <div className="font-display text-[15px] tracking-wide text-ink">Tepih Servis Top</div>
            <div className="hidden text-[9px] uppercase tracking-[0.25em] text-ink/50 sm:block">
              Beograd · Premium servis
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 xl:flex">
          {NAV.map((n) =>
            n.children ? (
              <div key={n.label} className="group relative">
                <button className="inline-flex items-center gap-1 text-[13px] tracking-wide text-ink/80 transition-colors hover:text-ink">
                  {n.label}
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
                <div className="invisible absolute left-1/2 top-full z-50 mt-2 w-72 -translate-x-1/2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                  <div className="rounded-sm border border-ink/10 bg-white p-2 shadow-xl">
                    {n.children.map((c) => (
                      <Link
                        key={c.to}
                        to={c.to}
                        className="block rounded-sm px-4 py-2.5 text-sm text-ink/80 transition-colors hover:bg-sand hover:text-ink"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={n.to}
                to={n.to}
                activeOptions={{ exact: n.to === "/" }}
                className="text-[13px] tracking-wide text-ink/80 transition-colors hover:text-ink"
                activeProps={{ className: "text-[13px] tracking-wide text-ink font-medium" }}
              >
                {n.label}
              </Link>
            ),
          )}
        </nav>

        <button
          onClick={() => setOpen((v) => !v)}
          className="xl:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 text-ink"
          aria-label="Meni"
        >
          {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
        </button>
      </div>

      {open && (
        <div className="xl:hidden bg-white border-t border-ink/10 max-h-[calc(100vh-3rem)] overflow-y-auto">
          <nav className="mx-auto flex max-w-7xl flex-col px-5 py-3">
            {NAV.map((n) =>
              n.children ? (
                <div key={n.label} className="border-b border-ink/10">
                  <button
                    onClick={() => setSubOpen((v) => !v)}
                    className="flex w-full items-center justify-between py-3 text-[15px] text-ink"
                  >
                    {n.label}
                    <ChevronDown className={`h-4 w-4 transition-transform ${subOpen ? "rotate-180" : ""}`} />
                  </button>
                  {subOpen && (
                    <div className="pb-2 pl-3">
                      {n.children.map((c) => (
                        <Link
                          key={c.to}
                          to={c.to}
                          onClick={() => setOpen(false)}
                          className="block py-2 text-sm text-ink/70"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="border-b border-ink/10 py-3 text-[15px] text-ink"
                >
                  {n.label}
                </Link>
              ),
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
