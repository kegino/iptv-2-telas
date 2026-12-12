import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  ShieldCheck,
  Tv,
  Film,
  Trophy,
  Headphones,
  Wifi,
  MonitorSmartphone,
  Globe,
  Sparkles,
} from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Benefícios do IPTV 2 Telas — Estabilidade 4K em Dois Aparelhos";
const DESCRIPTION =
  "Conheça todos os benefícios do IPTV 2 Telas: servidores H265 com balanceamento de banda, 35.000+ canais, futebol ao vivo, filmes, séries e suporte humano.";

const BENEFITS = [
  {
    icon: Activity,
    t: "Balanceamento para 2 conexões",
    d: "Sessões independentes com compressão H265 mantêm ambos os aparelhos rodando em alta definição sem um interferir no outro.",
  },
  {
    icon: Tv,
    t: "35.000+ canais ao vivo",
    d: "Grade nacional e internacional completa em 4K, Full HD, HD e SD, atualizada diariamente com guia de programação (EPG).",
  },
  {
    icon: Film,
    t: "Filmes e séries atualizados",
    d: "Lançamentos de cinema e séries completas com áudio dublado e legendado, renovados toda semana no catálogo VOD.",
  },
  {
    icon: Trophy,
    t: "Esportes e Pay-Per-View",
    d: "Brasileirão, Libertadores, Champions League, Premier League, UFC, F1 e NBA em canais dedicados de baixa latência.",
  },
  {
    icon: MonitorSmartphone,
    t: "Smart TV + Celular juntos",
    d: "Funciona em Smart TV Samsung, LG, Roku, Android TV, Fire TV Stick, TV Box, Android, iPhone, iPad, PC e receptor MAG.",
  },
  {
    icon: Globe,
    t: "M3U, MAG, HLS, MPEGTS, RTMP",
    d: "Compatibilidade total com os principais protocolos de streaming e os players mais rápidos do mercado.",
  },
  {
    icon: Wifi,
    t: "Rota brasileira sem congestionamento",
    d: "CDN dedicada com capacidade para picos de audiência em finais de campeonato e no horário nobre de domingo.",
  },
  {
    icon: ShieldCheck,
    t: "Controle parental +18",
    d: "Categoria infantil organizada para as crianças e área adulta (+18) protegida por senha numérica configurável.",
  },
  {
    icon: Headphones,
    t: "Suporte humano 7 dias",
    d: "Pessoas reais no WhatsApp ajudando na instalação dos dois aparelhos, ajustes de player e renovação rápida.",
  },
];

export const Route = createFileRoute("/beneficios")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/beneficios" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Benefícios", item: `${SITE_URL}/beneficios` },
          ],
        }),
      },
    ],
  }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div className="bg-[#F7FAF8]">
      <div className="container-page pt-8 pb-4">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]} />
      </div>

      <section className="container-page pt-6 pb-20">
        <SectionHeading
          as="h1"
          eyebrow="Benefícios IPTV 2 Telas"
          title={
            <>
              Tecnologia construída para{" "}
              <span className="gradient-text">assistir em 2 telas sem travar</span>
            </>
          }
          description="Unimos servidores H265 de alta disponibilidade, acervo completo em 4K e atendimento humano para entregar uma experiência impecável em dois dispositivos simultâneos."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, t, d }) => (
            <article
              key={t}
              className="rounded-2xl border border-[#E2E8E5] bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300"
            >
              <div className="grid size-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-slate-900">{t}</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{d}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-emerald-950 p-10 sm:p-14 text-center text-white shadow-elevated">
          <Sparkles className="mx-auto size-8 text-emerald-300" aria-hidden="true" />
          <h2 className="mt-4 font-display text-3xl font-bold text-white">
            Sinta a diferença do IPTV 2 Telas na prática
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-emerald-100/90">
            Solicite um teste grátis pelo WhatsApp e comprove a estabilidade em 4K direto na sua Smart TV e no seu celular.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis IPTV 2 Telas"
              label="Solicitar Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinar IPTV 2 Telas"
              label="Assinar Agora"
              variant="outline-light"
              size="lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
