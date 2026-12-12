import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

const TITLE = "Termos de Uso — IPTV 2 Telas";
const DESCRIPTION =
  "Termos de Uso do IPTV 2 Telas: condições de contratação, uso de conexões simultâneas, pagamento, renovação e suporte técnico.";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/termos-de-uso" }),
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
              name: "Termos de Uso",
              item: `${SITE_URL}/termos-de-uso`,
            },
          ],
        }),
      },
    ],
  }),
  component: TermosPage,
});

function TermosPage() {
  return (
    <div className="bg-[#F7FAF8]">
      <div className="container-page pt-8 pb-4">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Termos de Uso" }]} />
      </div>

      <article className="container-page pt-4 pb-20">
        <div className="mx-auto max-w-3xl rounded-3xl border border-[#E2E8E5] bg-white p-8 sm:p-12 shadow-card">
          <h1 className="font-display text-3xl font-bold text-slate-900 sm:text-5xl">
            Termos de Uso
          </h1>
          <p className="mt-3 text-sm text-slate-500">Última atualização: 10 de abril de 2026</p>

          <div className="mt-8 space-y-6 text-slate-600 leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">1. Aceitação</h2>
              <p className="mt-2">
                Ao contratar qualquer plano ou solicitar um teste demonstrativo do IPTV 2 Telas, você declara estar ciente e de acordo com estes Termos de Uso e com a nossa Política de Privacidade.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">
                2. Descrição do serviço
              </h2>
              <p className="mt-2">
                O IPTV 2 Telas oferece acesso a listas de streaming compatíveis com aplicativos IPTV (M3U, Xtream Codes, HLS, MPEGTS e RTMP), pelo período correspondente ao ciclo contratado (mensal, trimestral, semestral ou anual).
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">
                3. Uso das conexões simultâneas
              </h2>
              <p className="mt-2">
                As credenciais são pessoais e destinadas ao uso familiar dentro do limite de conexões simultâneas contratado. A revenda não autorizada ou compartilhamento público das credenciais poderá resultar em suspensão do acesso.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">
                4. Pagamento e renovação
              </h2>
              <p className="mt-2">
                A ativação acontece após confirmação do pagamento pelo gateway oficial (Pix, cartão ou boleto). Não existe fidelidade nem renovação automática oculta — a continuidade depende de nova escolha do cliente ao fim do ciclo.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">
                5. Suporte técnico
              </h2>
              <p className="mt-2">
                Prestamos suporte humano diário via WhatsApp para orientações de instalação, configuração de players compatíveis e dúvidas sobre o funcionamento da lista.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-slate-900">6. Atualizações</h2>
              <p className="mt-2">
                Estes termos podem ser atualizados periodicamente para refletir melhorias no serviço ou adequações legais, passando a vigorar a partir da data de publicação nesta página.
              </p>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
