import { Star, Tv2, Sparkles, CheckCircle2 } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#E2E8E5] bg-gradient-to-b from-[#F7FAF8] via-white to-[#F7FAF8]">
      {/* Subtle decorative emerald glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 size-[520px] rounded-full bg-emerald-100/50 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 size-[360px] rounded-full bg-teal-100/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative py-12 sm:py-16 lg:py-22">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-xs font-semibold text-emerald-800 shadow-xs">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
              IPTV 2 Conexões Simultâneas • Servidores H265 Online
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.06] tracking-tight text-slate-900 sm:text-5xl xl:text-[3.5rem]">
              IPTV 2 Telas: assista em{" "}
              <span className="gradient-text">2 aparelhos ao mesmo tempo</span>{" "}
              em 4K sem travar
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Futebol ao vivo na Smart TV da sala enquanto filmes, séries ou desenhos rodam no celular ou na TV do quarto. Mais de{" "}
              <strong className="font-semibold text-slate-900">35.000 canais em 4K</strong>, ativação imediata, suporte humano no WhatsApp e planos a partir de{" "}
              <strong className="font-semibold text-emerald-700">R$35</strong>.
            </p>

            {/* Quick trust bullets */}
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-emerald-600 shrink-0" aria-hidden="true" />
                Smart TV + Celular juntos
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-emerald-600 shrink-0" aria-hidden="true" />
                Sem fidelidade
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-emerald-600 shrink-0" aria-hidden="true" />
                Teste grátis na hora
              </span>
            </div>

            {/* Dual CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppButton
                keyword="Teste Grátis IPTV 2 Telas"
                label="Fazer Teste Grátis"
                variant="whatsapp"
                size="lg"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinar IPTV 2 Telas"
                label="Assinar Agora"
                variant="primary"
                size="lg"
              />
            </div>

            {/* Social Proof Row */}
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#E2E8E5] pt-6">
              <div className="flex items-center gap-1" aria-label="Avaliação 4,9 de 5 estrelas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4.5 fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" />
                ))}
                <span className="ml-1.5 font-display text-sm font-bold text-slate-900">4,9/5</span>
              </div>
              <span className="hidden sm:inline text-slate-300" aria-hidden="true">|</span>
              <p className="text-sm text-slate-600">
                Mais de <strong className="font-semibold text-slate-900">6.800 famílias e clientes conectados</strong>
              </p>
            </div>
          </div>

          {/* Right Framed Visual Column */}
          <div className="lg:col-span-6">
            <div className="relative">
              {/* Soft backplate */}
              <div
                className="absolute -inset-2.5 rounded-[2rem] bg-gradient-to-tr from-emerald-200/70 via-teal-100/50 to-emerald-50 blur-sm"
                aria-hidden="true"
              />

              <div className="relative aspect-video overflow-hidden rounded-3xl border border-emerald-900/10 bg-slate-900 shadow-[0_24px_60px_-20px_rgba(6,78,59,0.28)]">
                <img
                  src={heroBg}
                  alt="Família assistindo IPTV 2 Telas em 4K simultaneamente na Smart TV e no celular sem travamentos"
                  title="IPTV 2 Telas — Streaming simultâneo em 4K para toda a família"
                  width={1920}
                  height={1080}
                  decoding="async"
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
                {/* Subtle emerald editorial gradient overlay */}
                <div
                  className="absolute inset-0 bg-gradient-to-tr from-emerald-950/45 via-emerald-900/10 to-transparent"
                  aria-hidden="true"
                />

                {/* Floating Glass Badge 1 — Top Left */}
                <div className="glass-badge absolute top-3 left-3 sm:top-4 sm:left-4 rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-8 sm:size-9 shrink-0 place-items-center rounded-xl bg-emerald-600 text-white shadow-sm">
                      <Tv2 className="size-4 sm:size-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-xs sm:text-sm font-bold text-slate-900 leading-tight">
                        2 Conexões Simultâneas
                      </p>
                      <p className="text-[11px] sm:text-xs font-medium text-emerald-700">
                        Zero Queda • Rota H265
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Glass Badge 2 — Bottom Right */}
                <div className="glass-badge absolute bottom-3 right-3 sm:bottom-4 sm:right-4 rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-8 sm:size-9 shrink-0 place-items-center rounded-xl bg-teal-600 text-white shadow-sm">
                      <Sparkles className="size-4 sm:size-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-xs sm:text-sm font-bold text-slate-900 leading-tight">
                        35.000+ Canais 4K &amp; Full HD
                      </p>
                      <p className="text-[11px] sm:text-xs font-medium text-slate-600">
                        Filmes, Séries, Futebol &amp; Kids
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
