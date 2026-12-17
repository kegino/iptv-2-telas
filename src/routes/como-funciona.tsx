import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Como funciona o IPTV 2 Telas — Instalação rápida em 2 aparelhos";
const DESCRIPTION =
  "Passo a passo completo de como funciona o IPTV 2 Telas: escolha do plano, liberação no WhatsApp, configuração na Smart TV e celular e uso simultâneo em 4K.";

const STEPS = [
  {
    n: "01",
    t: "Escolha seu plano ou peça teste grátis",
    d: "Você pode escolher entre mensal (R$35), trimestral (R$100), semestral (R$170) ou anual (R$300) — ou começar com um teste grátis sem compromisso.",
  },
  {
    n: "02",
    t: "Conclua pelo link oficial ou WhatsApp",
    d: "O pagamento é feito com total segurança por Pix (aprovação imediata), cartão de crédito ou boleto bancário.",
  },
  {
    n: "03",
    t: "Receba os acessos das suas 2 telas",
    d: "Em poucos minutos nossa equipe envia seus dados Xtream Codes / URL M3U e indica o player ideal para cada um dos seus dispositivos.",
  },
  {
    n: "04",
    t: "Instale o aplicativo na 1ª tela",
    d: "Baixe o aplicativo compatível na loja da sua Smart TV (Samsung, LG, Android TV, Roku) ou TV Box e faça login com os dados enviados.",
  },
  {
    n: "05",
    t: "Configure a 2ª tela em minutos",
    d: "Repita o login simples no celular Android, iPhone, tablet, Fire TV Stick ou na segunda TV da casa — funciona no Wi-Fi ou no 4G/5G.",
  },
  {
    n: "06",
    t: "Assista simultaneamente com suporte",
    d: "Pronto! Futebol na sala e filmes ou séries no quarto ao mesmo tempo em 4K, com suporte humano todos os dias no WhatsApp.",
  },
];

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/como-funciona" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Como configurar e usar o IPTV 2 Telas",
          description: DESCRIPTION,
          step: STEPS.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.t,
            text: s.d,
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
            { "@type": "ListItem", position: 2, name: "Como Funciona", item: `${SITE_URL}/como-funciona` },
          ],
        }),
      },
    ],
  }),
  component: ComoFunciona,
});

function ComoFunciona() {
  return (
    <div className="bg-[#F7FAF8]">
      <div className="container-page pt-8 pb-4">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]} />
      </div>

      <section className="container-page pt-6 pb-20">
        <SectionHeading
          as="h1"
          eyebrow="Passo a passo"
          title={
            <>
              Como ativar o IPTV 2 Telas em{" "}
              <span className="gradient-text">menos de 5 minutos</span>
            </>
          }
          description="Sem instalação de antena, sem cabos pela casa e sem complicação. Acompanhe o roteiro simples para conectar seus dois dispositivos."
        />

        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s) => (
            <li
              key={s.n}
              className="rounded-2xl border border-[#E2E8E5] bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-emerald-700 font-display text-base font-bold text-white shadow-sm">
                {s.n}
              </span>
              <h2 className="mt-4 font-display text-xl font-bold text-slate-900">{s.t}</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppButton
            keyword="Ativação IPTV 2 Telas"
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
      </section>
    </div>
  );
}
