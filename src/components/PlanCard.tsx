import { Check, Star, Tv2 } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export interface Plan {
  id: string;
  name: string;
  price: string;
  monthlyNote: string;
  period: string;
  keyword: string;
  featured?: boolean;
  badge?: string;
}

export const PLAN_FEATURES = [
  "35.000+ Canais ao vivo",
  "Filmes e Séries atualizados",
  "Qualidade 4K, Full HD, HD e SD",
  "Futebol, Esportes e Pay-Per-View",
  "Desenhos, Kids e Família",
  "Categoria Adulto (+18) com senha",
  "Conteúdos Legendados e Dublados",
  "Sem Travamentos • Servidores H265",
  "Compatível M3U, MAG, HLS, MPEGTS, RTMP",
  "Suporte humano no WhatsApp",
];

export const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    price: "R$35",
    monthlyNote: "R$35,00/mês",
    period: "1 mês de acesso completo",
    keyword: "Plano Mensal IPTV 2 Telas",
  },
  {
    id: "trimestral",
    name: "Trimestral",
    price: "R$100",
    monthlyNote: "R$30,00/mês",
    period: "3 meses de acesso completo",
    keyword: "Plano Trimestral IPTV 2 Telas",
  },
  {
    id: "semestral",
    name: "Semestral",
    price: "R$170",
    monthlyNote: "R$28,33/mês",
    period: "6 meses de acesso completo",
    keyword: "Plano Semestral IPTV 2 Telas",
  },
  {
    id: "anual",
    name: "Anual",
    price: "R$300",
    monthlyNote: "R$25,00/mês • Economize 33%",
    period: "12 meses de acesso completo",
    keyword: "Plano Anual IPTV 2 Telas",
    featured: true,
    badge: "Mais escolhido",
  },
];

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-2xl bg-white p-6 sm:p-7 border transition-all duration-300 hover:-translate-y-1",
        plan.featured
          ? "border-emerald-700 ring-2 ring-emerald-500/20 shadow-[0_20px_50px_-18px_rgba(5,150,105,0.28)]"
          : "border-[#E2E8E5] shadow-[0_10px_30px_-14px_rgba(15,23,42,0.08)] hover:border-emerald-300",
      )}
    >
      {plan.badge && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-emerald-700 px-3.5 py-1 text-xs font-semibold text-white shadow-sm">
          <Star className="size-3.5 fill-current" aria-hidden="true" />
          {plan.badge}
        </span>
      )}

      <header className="text-center pb-5 border-b border-[#E2E8E5]">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800">
          <Tv2 className="size-3.5 text-emerald-700" aria-hidden="true" />
          Ideal para 2 telas
        </div>
        <h3 className="mt-3 font-display text-2xl font-bold text-slate-900">{plan.name}</h3>
        <div className="mt-3 flex items-baseline justify-center gap-1">
          <span className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
            {plan.price}
          </span>
        </div>
        <p className="mt-1.5 text-xs font-semibold text-emerald-700">{plan.monthlyNote}</p>
        <p className="mt-1 text-xs text-slate-500">{plan.period}</p>
      </header>

      <ul className="mt-5 flex-1 space-y-2.5 text-sm">
        {PLAN_FEATURES.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <span className="mt-0.5 grid size-4.5 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-700">
              <Check className="size-3 stroke-[2.75]" aria-hidden="true" />
            </span>
            <span className="text-slate-600 leading-snug">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-col gap-2.5">
        <WhatsAppButton
          href={CHECKOUT_URL}
          keyword={plan.keyword}
          label="Assinar Agora"
          variant={plan.featured ? "primary" : "whatsapp"}
        />
        <WhatsAppButton
          keyword={`Teste Grátis ${plan.name} IPTV 2 Telas`}
          label="Fazer Teste Grátis"
          variant="ghost"
          size="sm"
        />
      </div>
    </article>
  );
}
