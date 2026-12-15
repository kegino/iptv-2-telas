import { Link } from "@tanstack/react-router";
import { WhatsAppButton } from "./WhatsAppButton";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-[#E2E8E5] bg-white">
      <div className="container-page py-16 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 font-display text-xl font-bold text-slate-900"
          >
            <img
              src="/logo.webp"
              alt="Logo IPTV 2 Telas"
              title="IPTV 2 Telas"
              width={38}
              height={38}
              loading="lazy"
              decoding="async"
              className="size-9.5 rounded-xl transition-transform duration-200 hover:scale-105 drop-shadow-sm"
            />
            <span>
              IPTV <span className="text-emerald-700">2 Telas</span>
            </span>
          </Link>
          <p className="mt-4 max-w-md text-sm text-slate-600 leading-relaxed">
            IPTV 2 Telas entrega streaming estável em 4K para toda a família: mais de 35.000 canais ao vivo, filmes, séries e futebol simultaneamente em dois dispositivos com suporte humano todos os dias.
          </p>
          <p className="mt-3 text-xs font-medium text-slate-500">
            Atendimento WhatsApp: <span className="text-slate-800 font-semibold">{WHATSAPP_DISPLAY}</span>
          </p>
          <div className="mt-5">
            <WhatsAppButton keyword="IPTV 2 Telas" label="Falar no WhatsApp" variant="whatsapp" size="sm" />
          </div>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-display text-xs font-bold tracking-[0.14em] text-slate-900 uppercase">
            Navegação
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
            <li><Link to="/planos" className="hover:text-emerald-700 transition-colors">Planos IPTV 2 Telas</Link></li>
            <li><Link to="/beneficios" className="hover:text-emerald-700 transition-colors">Benefícios</Link></li>
            <li><Link to="/como-funciona" className="hover:text-emerald-700 transition-colors">Como Funciona</Link></li>
            <li><Link to="/teste" className="hover:text-emerald-700 transition-colors">Teste Grátis</Link></li>
            <li><Link to="/blog" className="hover:text-emerald-700 transition-colors">Blog e Guias</Link></li>
            <li><Link to="/faq" className="hover:text-emerald-700 transition-colors">Perguntas Frequentes</Link></li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="font-display text-xs font-bold tracking-[0.14em] text-slate-900 uppercase">
            Guias Populares
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
            <li>
              <Link
                to="/blog/$slug"
                params={{ slug: "iptv-2-telas-como-funciona-simultaneo" }}
                className="hover:text-emerald-700 transition-colors"
              >
                Como funciona 2 telas
              </Link>
            </li>
            <li>
              <Link
                to="/blog/$slug"
                params={{ slug: "velocidade-internet-iptv-duas-telas-4k" }}
                className="hover:text-emerald-700 transition-colors"
              >
                Internet para 2 telas 4K
              </Link>
            </li>
            <li>
              <Link
                to="/blog/$slug"
                params={{ slug: "melhores-players-iptv-duas-conexoes" }}
                className="hover:text-emerald-700 transition-colors"
              >
                Melhores aplicativos
              </Link>
            </li>
            <li>
              <Link
                to="/blog/$slug"
                params={{ slug: "iptv-para-familia-economia-streaming" }}
                className="hover:text-emerald-700 transition-colors"
              >
                Economia para família
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="font-display text-xs font-bold tracking-[0.14em] text-slate-900 uppercase">
            Institucional
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
            <li><Link to="/contato" className="hover:text-emerald-700 transition-colors">Contato</Link></li>
            <li><Link to="/politica-de-privacidade" className="hover:text-emerald-700 transition-colors">Política de Privacidade</Link></li>
            <li><Link to="/termos-de-uso" className="hover:text-emerald-700 transition-colors">Termos de Uso</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#E2E8E5] bg-[#F7FAF8]">
        <div className="container-page flex flex-col sm:flex-row items-center justify-between gap-2 py-6 text-xs text-slate-500">
          <p>© {year} IPTV 2 Telas. Todos os direitos reservados.</p>
          <p>Streaming em 4K • H265 • M3U • HLS • MPEGTS • RTMP</p>
        </div>
      </div>
    </footer>
  );
}
