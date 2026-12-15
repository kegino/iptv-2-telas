import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  MonitorSmartphone,
  Trophy,
  Tv,
  Film,
  Headphones,
  Sparkles,
  ArrowRight,
  Clock,
  CheckCircle2,
  Users,
} from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";

const TITLE = "IPTV 2 Telas — Assista em 2 Aparelhos Simultâneos em 4K sem Travar";
const DESCRIPTION =
  "IPTV 2 Telas simultâneas com 35.000+ canais, filmes, séries e futebol em 4K sem travamentos. Assista na Smart TV e no celular juntos a partir de R$35. Teste grátis no WhatsApp.";

const BENTO_TOP = [
  {
    icon: Activity,
    tag: "Engenharia H265",
    title: "Balanceamento de banda dedicado para 2 conexões",
    desc: "Cada tela recebe rota própria em servidores H265 no Brasil. Mesmo quando os dois aparelhos abrem canais em 4K ou jogos ao vivo simultaneamente, o sinal permanece estável e sem engasgos.",
    bullets: ["Zero queda ao trocar de canal", "Compressão HEVC que economiza internet"],
  },
  {
    icon: MonitorSmartphone,
    tag: "Liberdade em casa ou fora",
    title: "Smart TV na sala + Celular no quarto ou viagem",
    desc: "Não precisa disputar o controle remoto nem depender do mesmo Wi-Fi. Combine Smart TV Samsung ou LG com Android, iPhone, Fire Stick ou TV Box — duas telas rodando conteúdos independentes.",
    bullets: ["Compatível com M3U, MAG, HLS, MPEGTS e RTMP", "Funciona no Wi-Fi e no 4G/5G"],
  },
];

const BENTO_BOTTOM = [
  {
    icon: Trophy,
    title: "Futebol + Desenhos juntos",
    desc: "Brasileirão, Libertadores, Champions e UFC na tela grande enquanto as crianças curtem canais Kids e animações em outro aparelho.",
  },
  {
    icon: Tv,
    title: "35.000+ canais em 4K",
    desc: "Grade nacional e internacional atualizada diariamente em 4K, Full HD, HD e SD com guia de programação (EPG) organizado.",
  },
  {
    icon: Film,
    title: "Cinema e Séries VOD",
    desc: "Milhares de filmes em lançamento e séries completas dubladas e legendadas, além da categoria adulto (+18) protegida por senha.",
  },
  {
    icon: Headphones,
    title: "Suporte humano 7 dias",
    desc: "Time real no WhatsApp todos os dias para configurar seus dois dispositivos, tirar dúvidas e renovar sem burocracia.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Escolha seu plano ou teste grátis",
    desc: "Selecione o plano ideal (mensal, trimestral, semestral ou anual) ou solicite um teste gratuito no WhatsApp sem cartão.",
  },
  {
    n: "02",
    title: "Receba os dados em minutos",
    desc: "Após a confirmação via Pix, cartão ou boleto, nossa equipe libera suas credenciais e indica o melhor player para cada aparelho.",
  },
  {
    n: "03",
    title: "Conecte suas 2 telas em 4K",
    desc: "Insira a lista na Smart TV, celular, TV Box ou Fire Stick e comece a assistir programação simultânea sem travamentos.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp",
    }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchpriority: "high" } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "IPTV 2 Telas — Streaming Simultâneo em 4K",
          category: "Streaming IPTV",
          brand: { "@type": "Brand", name: "IPTV 2 Telas" },
          description: DESCRIPTION,
          image: `${SITE_URL}/og-image.webp`,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            bestRating: "5",
            reviewCount: "6840",
          },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "BRL",
            lowPrice: "35",
            highPrice: "280",
            offerCount: PLANS.length,
            url: `${SITE_URL}/planos`,
            availability: "https://schema.org/InStock",
            offers: PLANS.map((p) => ({
              "@type": "Offer",
              name: `IPTV 2 Telas ${p.name}`,
              price: p.price.replace(/[^\d]/g, ""),
              priceCurrency: "BRL",
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock",
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Artigos e guias do blog IPTV 2 Telas",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />

      {/* Asymmetric Bento Grid — Benefits */}
      <section className="py-18 sm:py-24 bg-[#F7FAF8]">
        <div className="container-page">
          <SectionHeading
            eyebrow="Por que IPTV 2 Telas"
            title={
              <>
                Feito para quem divide a casa,{" "}
                <span className="gradient-text">não o controle remoto</span>
              </>
            }
            description="Estrutura pensada para duas telas simultâneas com qualidade 4K, catálogo gigante e estabilidade real em horário nobre."
          />

          <div className="mt-12 grid gap-5 lg:grid-cols-12">
            {/* 2 Wide Feature Cards on Top */}
            {BENTO_TOP.map(({ icon: Icon, tag, title, desc, bullets }) => (
              <article
                key={title}
                className="lg:col-span-6 rounded-3xl border border-[#E2E8E5] bg-white p-7 sm:p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="grid size-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-100">
                    <Icon className="size-6" aria-hidden="true" />
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
                    {tag}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold text-slate-900">
                  {title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {desc}
                </p>
                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-[#E2E8E5] pt-4 text-xs sm:text-sm font-medium text-slate-700">
                  {bullets.map((b) => (
                    <li key={b} className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="size-4 text-emerald-700 shrink-0" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              </article>
            ))}

            {/* 4 Clean White Cards Below */}
            {BENTO_BOTTOM.map(({ icon: Icon, title, desc }) => (
              <article
                key={title}
                className="sm:col-span-6 lg:col-span-3 rounded-2xl border border-[#E2E8E5] bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300"
              >
                <div className="grid size-11 place-items-center rounded-xl bg-teal-50 text-teal-700 border border-teal-100">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{desc}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/beneficios"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
            >
              Explorar todos os recursos técnicos
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Plans Section Band — Soft Emerald Tint */}
      <section
        id="planos"
        className="py-18 sm:py-24 bg-emerald-50/50 border-y border-emerald-100"
      >
        <div className="container-page">
          <SectionHeading
            eyebrow="Planos IPTV 2 Telas"
            title={
              <>
                Planos transparentes,{" "}
                <span className="gradient-text">economia para toda a família</span>
              </>
            }
            description="Todos os planos liberam o catálogo completo de 35.000+ canais, filmes, séries e esportes em 4K. Escolha o ciclo que melhor cabe no seu bolso."
          />

          {/* Dual-screen callout strip */}
          <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-emerald-200 bg-white px-5 py-3.5 shadow-xs">
            <div className="flex flex-wrap items-center justify-center gap-2.5 text-center text-sm">
              <Users className="size-4.5 text-emerald-700 shrink-0" aria-hidden="true" />
              <span className="font-semibold text-emerald-900">
                Perfeito para assistir em 2 telas:
              </span>
              <span className="text-slate-600">
                Smart TV + celular, quarto + sala ou casa + viagem sem travamentos.
              </span>
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((plan) => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/planos"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
            >
              Ver comparativo completo dos planos
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Horizontal 3-Step Timeline */}
      <section className="py-18 sm:py-24 bg-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="Como funciona"
            title="Suas 2 telas conectadas em 3 passos simples"
            description="Sem antenas, sem técnico em casa e sem espera. Você configura e começa a assistir ainda hoje."
          />

          <div className="relative mt-14">
            {/* Horizontal dashed connector line on desktop */}
            <div
              className="hidden md:block absolute top-7 left-[16.66%] right-[16.66%] border-t-2 border-dashed border-emerald-300"
              aria-hidden="true"
            />

            <ol className="grid gap-8 md:grid-cols-3">
              {STEPS.map((step) => (
                <li
                  key={step.n}
                  className="relative flex flex-col items-center text-center"
                >
                  <div className="relative z-10 grid size-14 place-items-center rounded-full bg-emerald-700 font-display text-lg font-bold text-white shadow-[0_10px_25px_-8px_rgba(5,150,105,0.55)] ring-4 ring-white">
                    {step.n}
                  </div>
                  <div className="mt-6 w-full rounded-2xl border border-[#E2E8E5] bg-[#F7FAF8] p-6">
                    <h3 className="font-display text-lg font-bold text-slate-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/como-funciona"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 hover:underline"
            >
              Ver tutorial passo a passo completo
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Editorial Blog Preview Strip */}
      <section className="py-18 sm:py-24 bg-[#F7FAF8] border-t border-[#E2E8E5]">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Guias IPTV 2 Telas"
              title="Aprenda a extrair 4K real em 2 telas"
              description="Artigos práticos sobre internet, aplicativos e economia escritos pela nossa equipe técnica."
              center={false}
            />
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 hover:underline shrink-0"
            >
              Ver todos os artigos
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8E5] bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300"
              >
                <div className="aspect-video overflow-hidden bg-emerald-950">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    title={post.title}
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={675}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                    {post.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-slate-900 group-hover:text-emerald-700 transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-2 flex-1">
                    {post.description}
                  </p>
                  <div className="mt-4 flex items-center gap-3 text-xs text-slate-500">
                    <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
                    <span aria-hidden="true">•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3.5" aria-hidden="true" />
                      {post.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* High-Contrast Deep Emerald CTA Banner */}
      <section className="py-16 sm:py-22 bg-[#F7FAF8]">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-emerald-950 px-7 py-12 text-center text-white shadow-[0_24px_60px_-20px_rgba(6,78,59,0.5)] sm:px-14 sm:py-16">
            <div
              className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-emerald-500/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 size-80 rounded-full bg-teal-400/15 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-900/70 px-4 py-1 text-xs font-semibold text-emerald-200">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Teste grátis liberado agora
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Comprove o IPTV 2 Telas direto na sua TV e no celular
              </h2>
              <p className="mt-4 text-base text-emerald-100/90 sm:text-lg leading-relaxed">
                Solicite seu acesso demonstrativo gratuito pelo WhatsApp em poucos segundos. Sem cartão de crédito e com orientação humana na instalação.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <WhatsAppButton
                  keyword="Teste Grátis IPTV 2 Telas"
                  label="Quero Testar Grátis"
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
          </div>
        </div>
      </section>

      {/* Light Mode FAQ Accordion */}
      <section className="py-18 sm:py-24 bg-white border-t border-[#E2E8E5]">
        <div className="container-page">
          <SectionHeading
            eyebrow="Dúvidas frequentes"
            title="Tudo sobre o IPTV 2 Telas"
            description="Respostas diretas sobre conexões simultâneas, velocidade de internet, compatibilidade e ativação."
          />
          <div className="mt-12">
            <FaqAccordion items={HOME_FAQ} />
            <p className="mt-8 text-center text-sm text-slate-600">
              Ainda ficou com alguma dúvida?{" "}
              <Link to="/faq" className="font-semibold text-emerald-700 hover:underline">
                Veja o FAQ completo
              </Link>{" "}
              ou{" "}
              <Link to="/contato" className="font-semibold text-emerald-700 hover:underline">
                fale com nossa equipe
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
