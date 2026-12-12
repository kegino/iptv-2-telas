import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const TITLE = "Política de Privacidade — IPTV 2 Telas";
const DESCRIPTION =
  "Política de Privacidade do IPTV 2 Telas: entenda como protegemos e tratamos seus dados pessoais em conformidade com a LGPD.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/politica-de-privacidade" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Política de Privacidade",
              item: `${SITE_URL}/politica-de-privacidade`,
            },
          ],
        }),
      },
    ],
  }),
  component: PoliticaPage,
});

function PoliticaPage() {
  return (
    <div className="bg-[#F7FAF8]">
      <div className="container-page pt-8 pb-4">
        <Breadcrumb
          items={[{ label: "Início", to: "/" }, { label: "Política de Privacidade" }]}
        />
      </div>

      <article className="container-page pt-4 pb-20">
        <div className="mx-auto max-w-3xl rounded-3xl border border-[#E2E8E5] bg-white p-8 sm:p-12 shadow-card">
          <h1 className="font-display text-3xl font-bold text-slate-900 sm:text-5xl">
            Política de Privacidade
          </h1>
          <p className="mt-3 text-sm text-slate-500">Última atualização: 10 de abril de 2026</p>

          <div className="mt-8 space-y-6 text-slate-600 leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">
                1. Informações que coletamos
              </h2>
              <p className="mt-2">
                Coletamos apenas os dados estritamente necessários para ativação e suporte da sua assinatura do IPTV 2 Telas: nome, número de WhatsApp, e-mail (quando informado) e confirmação do pagamento processado pelo gateway oficial. Dados bancários ou de cartão de crédito nunca ficam armazenados em nossos servidores.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">
                2. Uso das informações
              </h2>
              <p className="mt-2">
                As informações coletadas são utilizadas exclusivamente para liberar seu acesso, auxiliar na configuração dos dois dispositivos, enviar avisos de renovação solicitados e prestar suporte técnico. Não vendemos nem compartilhamos seus dados pessoais com terceiros para fins publicitários.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">
                3. Cookies e métricas
              </h2>
              <p className="mt-2">
                Utilizamos cookies essenciais para garantir o funcionamento correto da navegação e métricas agregadas e anônimas de desempenho para melhorar continuamente a experiência no site.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">
                4. Seus direitos (LGPD)
              </h2>
              <p className="mt-2">
                Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode solicitar a confirmação, acesso, correção ou exclusão dos seus dados pessoais a qualquer momento através do nosso canal oficial de atendimento.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">5. Contato</h2>
              <p className="mt-2">
                Para dúvidas ou solicitações relacionadas à privacidade, entre em contato com a equipe do IPTV 2 Telas pelo WhatsApp oficial{" "}
                <strong className="text-slate-900">{WHATSAPP_DISPLAY}</strong>.
              </p>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
