import React from 'react';
import { ShieldCheck, Lock, Mail, ArrowRight, Sparkles, Check } from 'lucide-react';
import { SalesConfig } from '../types';
import ebookCoverImg from '../assets/images/ebook_cover_mockup_1786545283088.jpg';

interface OfferSectionProps {
  config: SalesConfig;
}

export const OfferSection: React.FC<OfferSectionProps> = ({ config }) => {
  return (
    <section id="oferta" className="py-16 md:py-24 bg-[#050508] relative overflow-hidden">
      {/* Intense Background Purple Neon Spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#8A2BE2]/20 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Glow Container Box */}
        <div className="relative rounded-3xl p-1 bg-gradient-to-b from-[#C76CFF] via-[#8A2BE2] to-[#231842] glow-purple-lg">
          <div className="bg-[#090817] rounded-[22px] p-6 sm:p-10 md:p-12 text-center relative overflow-hidden">
            
            {/* Top Badge */}
            <div className="inline-block bg-[#8A2BE2]/10 border border-[#8A2BE2]/30 px-3.5 py-1.5 rounded-full text-[10px] text-[#A742FF] font-bold tracking-widest uppercase w-fit mb-6">
              OFERTA DE LANÇAMENTO COM DESCONTO
            </div>

            {/* Title */}
            <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-4">
              COMECE AGORA COM O <span className="text-[#A742FF]">{config.productTitle}</span>
            </h2>

            <p className="text-white/70 text-sm sm:text-base max-w-2xl mx-auto mb-8">
              Método prático para criar sua influenciadora virtual, produzir conteúdo com IA e divulgar produtos como afiliado.
            </p>

            {/* Offer Body Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-[#050508] rounded-2xl p-6 sm:p-8 border border-white/10 text-left mb-8">
              
              {/* Product Cover Thumbnail */}
              <div className="md:col-span-5 flex justify-center">
                <div className="relative w-full max-w-[220px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                  <img
                    src={ebookCoverImg}
                    alt="Ebook CASH COM IA Oferta"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-cover opacity-90"
                  />
                </div>
              </div>

              {/* What is Included List & Price */}
              <div className="md:col-span-7 flex flex-col justify-between h-full">
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-sm font-semibold text-white/90">
                    <Check className="w-4 h-4 text-[#A742FF]" />
                    <span>E-book Digital Completo CASH COM IA</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-white/90">
                    <Check className="w-4 h-4 text-[#A742FF]" />
                    <span>Guia de Prompts para Modelo Virtual</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-white/90">
                    <Check className="w-4 h-4 text-[#A742FF]" />
                    <span>Estratégia de Tráfego Orgânico (TikTok, Reels e Shorts)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-white/90">
                    <Check className="w-4 h-4 text-[#A742FF]" />
                    <span>Acesso Imediato e Atualizações de Conteúdo</span>
                  </div>
                </div>

                {/* Price Display */}
                <div className="pt-4 border-t border-white/5">
                  <span className="text-xs text-white/40 block mb-1 uppercase tracking-wider">Por apenas pagamento único de:</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-heading font-black text-4xl sm:text-5xl text-white tracking-tight">
                      {config.price}
                    </span>
                    <span className="text-[10px] text-[#A742FF] font-bold tracking-widest bg-[#8A2BE2]/10 px-2.5 py-1 rounded-full border border-[#8A2BE2]/20">
                      PAGAMENTO ÚNICO
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* Big Purchase Button */}
            <div className="flex flex-col items-center">
              <a
                href={config.kiwifyCheckoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 bg-[#8A2BE2] hover:bg-[#A742FF] text-white font-black text-lg sm:text-xl rounded-2xl shadow-[0_10px_30px_rgba(138,43,226,0.35)] transform hover:-translate-y-1 transition-all duration-300 text-center mb-4"
              >
                <span>QUERO ACESSAR O CASH COM IA</span>
                <ArrowRight className="w-6 h-6" />
              </a>

              {/* Security Seals */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-white/40 mt-2">
                <span className="flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-[#A742FF]" />
                  Pagamento processado com segurança pela Kiwify
                </span>
                <span className="hidden sm:inline text-white/20">•</span>
                <span className="flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-[#A742FF]" />
                  Acesso enviado após a confirmação do pagamento
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
