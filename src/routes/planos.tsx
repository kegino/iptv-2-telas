import { createFileRoute } from "@tanstack/react-router";
import { Users, ShieldCheck, Zap } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const TITLE = "Planos IPTV 2 Telas — Preços a partir de R$35/mês em 4K";
const DESCRIPTION =
  "Escolha seu plano IPTV 2 Telas: mensal R$35, trimestral R$100, semestral R$170 e anual R$300. 35.000+ canais, 4K H265, filmes, séries e futebol sem travar.";

export const Route = createFileRoute("/planos")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/planos" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: "Planos IPTV 2 Telas",
          url: `${SITE_URL}/planos`,
          itemListElement: PLANS.map((p, i) => ({
            "@type": "Offer",
            position: i + 1,
            name: `IPTV 2 Telas ${p.name}`,
            price: p.price.replace(/[^\d]/g, ""),
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/planos`,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Planos", item: `${SITE_URL}/planos` },
          ],
        }),
      },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div className="bg-[#F7FAF8]">
      <div className="container-page pt-8 pb-4">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
      </div>

      <section className="container-page pt-6 pb-20">
        <SectionHeading
          as="h1"
          eyebrow="Planos IPTV 2 Telas"
          title={
            <>
              Planos feitos para <span className="gradient-text">2 conexões simultâneas</span>
            </>
          }
          description="Todos os planos liberam exatamente o mesmo catálogo completo com 35.000+ canais, filmes, séries e futebol em 4K. Escolha a duração e economize até 33%."
        />

        {/* Quick Highlights Bar */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            { icon: Users, title: "Perfeito para 2 telas", desc: "Assista na Smart TV e no celular ao mesmo tempo sem quedas." },
            { icon: Zap, title: "Ativação em minutos", desc: "Confirmação rápida via Pix, cartão ou boleto com envio no WhatsApp." },
            { icon: ShieldCheck, title: "Zero fidelidade", desc: "Sem multa, sem contrato amarrado e sem renovação automática surpresa." },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex items-start gap-3.5 rounded-2xl border border-[#E2E8E5] bg-white p-5 shadow-xs"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-sm font-bold text-slate-900">{title}</h2>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-emerald-950 p-8 sm:p-12 text-center text-white shadow-elevated">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Quer tirar dúvidas sobre o plano ideal para sua família?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-emerald-100/90">
            Fale direto com um atendente humano no WhatsApp ou solicite um teste grátis para validar a qualidade em dois aparelhos antes de assinar.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Dúvidas sobre Planos IPTV 2 Telas"
              label="Falar com atendente"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              keyword="Teste Grátis IPTV 2 Telas"
              label="Fazer Teste Grátis"
              variant="outline-light"
              size="lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
