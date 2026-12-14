import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, MonitorSmartphone } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL, whatsappUrl } from "@/lib/whatsapp";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/planos", label: "Planos" },
  { to: "/beneficios", label: "Benefícios" },
  { to: "/como-funciona", label: "Como Funciona" },
  { to: "/teste", label: "Teste Grátis" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Slim Emerald Top Announcement Bar */}
      <div className="bg-emerald-700 text-white">
        <div className="container-page flex min-h-9 flex-wrap items-center justify-center gap-x-3 gap-y-1 py-1.5 text-center text-xs font-medium sm:text-[13px]">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-emerald-300 animate-pulse" aria-hidden="true" />
            <MonitorSmartphone className="size-3.5 text-emerald-200 hidden sm:inline" aria-hidden="true" />
            Liberação imediata para 2 dispositivos simultâneos
          </span>
          <span className="hidden sm:inline text-emerald-300" aria-hidden="true">•</span>
          <a
            href={whatsappUrl("Teste Grátis IPTV 2 Telas")}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-emerald-300/70 underline-offset-2 font-semibold hover:text-emerald-100 transition-colors"
          >
            Teste grátis no WhatsApp
          </a>
        </div>
      </div>

      {/* Main Clean White Sticky Navbar */}
      <div className="border-b border-[#E2E8E5] bg-white/95 backdrop-blur-md">
        <div className="container-page flex h-17 items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-2.5 font-display text-lg sm:text-xl font-bold text-slate-900"
            aria-label="IPTV 2 Telas — Página inicial"
          >
            <img
              src="/logo.webp"
              alt="Logo IPTV 2 Telas"
              title="IPTV 2 Telas"
              width={38}
              height={38}
              decoding="async"
              className="size-9.5 rounded-xl shadow-sm transition-transform duration-200 hover:scale-105 drop-shadow-sm"
            />
            <span className="tracking-tight">
              IPTV <span className="text-emerald-600">2 Telas</span>
            </span>
          </Link>

          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-0.5">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-emerald-50 hover:text-emerald-800"
                activeProps={{
                  className: "bg-emerald-50 text-emerald-800 font-semibold",
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinar IPTV 2 Telas"
              label="Assinar Agora"
              variant="primary"
              size="sm"
            />
          </div>

          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            className="lg:hidden inline-flex size-10 items-center justify-center rounded-xl border border-[#E2E8E5] bg-white text-slate-800 hover:bg-emerald-50 hover:text-emerald-700"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden border-t border-[#E2E8E5] bg-white shadow-lg">
            <nav aria-label="Menu móvel" className="container-page py-4 flex flex-col gap-1">
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-base font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-800"
                  activeProps={{
                    className: "bg-emerald-50 text-emerald-800 font-semibold",
                  }}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-3 pt-3 border-t border-[#E2E8E5] flex flex-col gap-2">
                <WhatsAppButton
                  href={CHECKOUT_URL}
                  keyword="Assinar IPTV 2 Telas"
                  label="Assinar Agora"
                  variant="primary"
                />
                <WhatsAppButton
                  keyword="Teste Grátis IPTV 2 Telas"
                  label="Fazer Teste Grátis"
                  variant="whatsapp"
                />
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
