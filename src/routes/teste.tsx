import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Tv2 } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Teste Grátis IPTV 2 Telas — Liberação Imediata pelo WhatsApp";
const DESCRIPTION =
  "Solicite agora seu teste grátis do IPTV 2 Telas pelo WhatsApp e comprove 35.000+ canais, filmes, séries e futebol em 4K sem travamentos. Sem cartão de crédito.";

const INCLUDES = [
  "Liberação imediata pelo WhatsApp sem pedir cartão",
  "Mais de 35.000 canais ao vivo em 4K, Full HD, HD e SD",
  "Catálogo completo de filmes e séries dublados e legendados",
  "Futebol ao vivo, esportes e canais Pay-Per-View",
  "Compatível com Smart TV, Android, iPhone, Fire Stick e TV Box",
  "Atendimento humano auxiliando na instalação do aplicativo",
];

export const Route = createFileRoute("/teste")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/teste" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Teste Grátis", item: `${SITE_URL}/teste` },
          ],
        }),
      },
    ],
  }),
  component: TestePage,
});

function TestePage() {
  return (
    <div className="bg-[#F7FAF8]">
      <div className="container-page pt-8 pb-4">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]} />
      </div>

      <section className="container-page pt-6 pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              as="h1"
              eyebrow="Teste Grátis IPTV 2 Telas"
              title={
                <>
                  Teste o IPTV 2 Telas{" "}
                  <span className="gradient-text">antes de pagar qualquer valor</span>
                </>
              }
              description="Queremos que você comprove a fluidez em 4K, a velocidade de troca de canais e o catálogo completo diretamente nos seus aparelhos antes de escolher seu plano."
              center={false}
            />

            <ul className="mt-8 space-y-3">
              {INCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-3 text-slate-700">
                  <CheckCircle2
                    className="mt-0.5 size-5 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <span className="text-sm sm:text-base">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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
                variant="primary"
                size="lg"
              />
            </div>
          </div>

          <aside className="lg:col-span-5 rounded-3xl border border-emerald-200 bg-white p-8 sm:p-10 shadow-elevated">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-800">
              <Tv2 className="size-4 text-emerald-700" aria-hidden="true" />
              Liberação rápida
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              3 passos e você já está assistindo
            </h2>
            <ol className="mt-6 space-y-5 text-sm text-slate-600">
              <li className="flex gap-3.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-emerald-700 text-xs font-bold text-white">
                  1
                </span>
                <span>
                  Clique em <strong className="text-slate-900">Solicitar Teste Grátis</strong> para abrir nosso WhatsApp oficial com a mensagem pronta.
                </span>
              </li>
              <li className="flex gap-3.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-emerald-700 text-xs font-bold text-white">
                  2
                </span>
                <span>
                  Informe quais aparelhos você usa (Smart TV, celular, TV Box ou Fire Stick) e receba seus dados de teste junto com o player recomendado.
                </span>
              </li>
              <li className="flex gap-3.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-emerald-700 text-xs font-bold text-white">
                  3
                </span>
                <span>
                  Insira o login no aplicativo e navegue à vontade pelos canais em 4K, filmes, séries e esportes ao vivo.
                </span>
              </li>
            </ol>
          </aside>
        </div>
      </section>
    </div>
  );
}
