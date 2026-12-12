import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FULL_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const TITLE = "FAQ IPTV 2 Telas — Perguntas Frequentes sobre 2 Conexões em 4K";
const DESCRIPTION =
  "Tire todas as suas dúvidas sobre o IPTV 2 Telas: como funciona o uso simultâneo, internet recomendada, aparelhos compatíveis, teste grátis e formas de pagamento.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/faq" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FULL_FAQ.map((f) => ({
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
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_URL}/faq` },
          ],
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <div className="bg-[#F7FAF8]">
      <div className="container-page pt-8 pb-4">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "FAQ" }]} />
      </div>

      <section className="container-page pt-6 pb-20">
        <SectionHeading
          as="h1"
          eyebrow="Central de Ajuda"
          title={
            <>
              Perguntas <span className="gradient-text">frequentes</span>
            </>
          }
          description="Respostas transparentes sobre conexões simultâneas, requisitos de internet, dispositivos, pagamento e suporte."
        />
        <div className="mt-12">
          <FaqAccordion items={FULL_FAQ} />
        </div>
        <div className="mt-14 text-center">
          <WhatsAppButton
            keyword="Dúvidas IPTV 2 Telas"
            label="Falar com o time IPTV 2 Telas"
            variant="whatsapp"
            size="lg"
          />
        </div>
      </section>
    </div>
  );
}
