import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Clock, Shield } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WHATSAPP_PHONE, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const TITLE = "Contato IPTV 2 Telas — Atendimento Humano pelo WhatsApp";
const DESCRIPTION =
  "Fale com a equipe do IPTV 2 Telas pelo WhatsApp. Atendimento humano todos os dias para teste grátis, assinatura de 2 conexões, configuração de apps e suporte técnico.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/contato" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE_URL}/contato`,
          mainEntity: {
            "@type": "Organization",
            name: "IPTV 2 Telas",
            contactPoint: {
              "@type": "ContactPoint",
              telephone: `+${WHATSAPP_PHONE}`,
              contactType: "customer support",
              availableLanguage: ["Portuguese"],
              areaServed: "BR",
            },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Contato", item: `${SITE_URL}/contato` },
          ],
        }),
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="bg-[#F7FAF8]">
      <div className="container-page pt-8 pb-4">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
      </div>

      <section className="container-page pt-6 pb-20">
        <SectionHeading
          as="h1"
          eyebrow="Atendimento Humano"
          title={
            <>
              Fale direto com a equipe{" "}
              <span className="gradient-text">IPTV 2 Telas</span>
            </>
          }
          description="Suporte real no WhatsApp todos os dias — sem robôs e sem filas. Selecione o assunto abaixo para iniciar o atendimento."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              t: "Assinatura e Teste Grátis",
              d: "Quer testar o acesso simultâneo em 2 aparelhos ou contratar seu plano agora? Chame nossa equipe.",
              k: "Teste e Assinatura IPTV 2 Telas",
            },
            {
              icon: Clock,
              t: "Renovação Rápida",
              d: "Seu plano está perto de vencer? Renove em minutos mantendo seus favoritos e listas salvas.",
              k: "Renovação IPTV 2 Telas",
            },
            {
              icon: Shield,
              t: "Suporte Técnico",
              d: "Precisa de ajuda para instalar o player na Smart TV, celular ou TV Box? Resolvemos junto com você.",
              k: "Suporte Técnico IPTV 2 Telas",
            },
          ].map(({ icon: Icon, t, d, k }) => (
            <article
              key={t}
              className="flex flex-col rounded-2xl border border-[#E2E8E5] bg-white p-7 shadow-card"
            >
              <div className="grid size-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-slate-900">{t}</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">{d}</p>
              <div className="mt-6">
                <WhatsAppButton keyword={k} label="Abrir WhatsApp" variant="whatsapp" size="sm" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-3xl border border-emerald-200 bg-white p-10 text-center shadow-card">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
            Atendimento humano • Todos os dias
          </p>
          <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-900">
            WhatsApp Oficial: {WHATSAPP_DISPLAY}
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Resposta rápida para instalação em Smart TVs, celulares Android, iPhone, Fire Stick e TV Box.
          </p>
        </div>
      </section>
    </div>
  );
}
