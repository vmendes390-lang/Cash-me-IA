import React, { useState } from 'react';
import { Book, Smartphone, Laptop, Zap, CheckCircle, Tablet, Layout, Sparkles } from 'lucide-react';
import deviceShowcaseImg from '../assets/images/device_mockups_showcase_1786545306871.jpg';
import ebookCoverImg from '../assets/images/ebook_cover_mockup_1786545283088.jpg';

export const ProductShowcaseSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'cover' | 'pages' | 'mobile'>('all');

  const features = [
    { icon: <Book className="w-5 h-5 text-[#C76CFF]" />, text: 'Material 100% digital em alta resolução' },
    { icon: <Smartphone className="w-5 h-5 text-[#C76CFF]" />, text: 'Leia confortavelmente pelo celular' },
    { icon: <Laptop className="w-5 h-5 text-[#C76CFF]" />, text: 'Acesse também pelo computador ou tablet' },
    { icon: <Zap className="w-5 h-5 text-[#C76CFF]" />, text: 'Liberação imediata após confirmação do pagamento' },
  ];

  return (
    <section className="py-16 md:py-24 bg-[#050508] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-[#C76CFF] text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full bg-[#090817] border border-[#231842] inline-block mb-3">
            ACABAMENTO PREMIUM
          </span>
          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tight mb-4">
            UM GUIA CRIADO PARA VOCÊ COLOCAR EM PRÁTICA
          </h2>
          <p className="text-gray-300 text-sm sm:text-base">
            Diagramação moderna, navegação intuitiva e passo a passo claro pensado para leitura rápida e aplicação imediata.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'all'
                ? 'bg-[#8A2BE2] text-white shadow-lg glow-purple'
                : 'bg-[#090817] text-gray-400 hover:text-white border border-[#231842]'
            }`}
          >
            <Layout className="w-4 h-4" />
            Visão Multi-Dispositivo
          </button>
          <button
            onClick={() => setActiveTab('cover')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'cover'
                ? 'bg-[#8A2BE2] text-white shadow-lg glow-purple'
                : 'bg-[#090817] text-gray-400 hover:text-white border border-[#231842]'
            }`}
          >
            <Book className="w-4 h-4" />
            Capa Principal
          </button>
          <button
            onClick={() => setActiveTab('pages')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'pages'
                ? 'bg-[#8A2BE2] text-white shadow-lg glow-purple'
                : 'bg-[#090817] text-gray-400 hover:text-white border border-[#231842]'
            }`}
          >
            <Tablet className="w-4 h-4" />
            Páginas Internas
          </button>
          <button
            onClick={() => setActiveTab('mobile')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'mobile'
                ? 'bg-[#8A2BE2] text-white shadow-lg glow-purple'
                : 'bg-[#090817] text-gray-400 hover:text-white border border-[#231842]'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            Visual Mobile
          </button>
        </div>

        {/* Display Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Main Visual Display */}
          <div className="lg:col-span-7">
            <div className="relative bg-[#090817] rounded-3xl p-4 sm:p-6 border border-[#A742FF]/40 glow-purple overflow-hidden">
              
              {activeTab === 'all' && (
                <div className="relative group">
                  <img
                    src={deviceShowcaseImg}
                    alt="Mockup do Ebook CASH COM IA em múltiplos dispositivos"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto rounded-2xl object-cover shadow-2xl border border-[#231842]"
                  />
                  <div className="absolute top-4 left-4 bg-[#050508]/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#C76CFF]/40 text-xs font-bold text-white">
                    Multi-plataforma: Celular • Tablet • PC
                  </div>
                </div>
              )}

              {activeTab === 'cover' && (
                <div className="flex justify-center p-4">
                  <img
                    src={ebookCoverImg}
                    alt="Capa do Ebook CASH COM IA"
                    referrerPolicy="no-referrer"
                    className="max-h-[450px] w-auto rounded-2xl shadow-2xl border border-[#A742FF]/60"
                  />
                </div>
              )}

              {activeTab === 'pages' && (
                <div className="bg-[#050508] p-6 rounded-2xl border border-[#231842] space-y-4">
                  <div className="flex items-center justify-between border-b border-[#231842] pb-3">
                    <span className="text-xs font-bold text-[#C76CFF] uppercase tracking-wider">
                      CAPÍTULO 3 — CRIAÇÃO DA MODELO IA
                    </span>
                    <span className="text-[10px] text-gray-500 font-mono">Página 18 de 76</span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-4 bg-[#231842] rounded w-3/4" />
                    <div className="h-3 bg-[#090817] rounded w-full" />
                    <div className="h-3 bg-[#090817] rounded w-5/6" />
                    <div className="h-3 bg-[#090817] rounded w-11/12" />
                  </div>
                  <div className="p-4 bg-[#090817] rounded-xl border border-[#A742FF]/30 flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-[#C76CFF] shrink-0" />
                    <div className="text-xs text-gray-300">
                      <strong>PROMPT MESTRE:</strong> &quot;Photorealistic portrait of a 22yo virtual influencer, natural lighting, wearing modern streetwear holding a product mockup...&quot;
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'mobile' && (
                <div className="flex justify-center p-6">
                  <div className="w-64 bg-[#050508] border-4 border-[#231842] rounded-[36px] p-4 shadow-2xl relative">
                    <div className="w-20 h-4 bg-[#231842] rounded-full mx-auto mb-4" />
                    <div className="space-y-3 text-left">
                      <div className="text-xs font-bold text-[#C76CFF]">CASH COM IA</div>
                      <div className="text-[11px] text-gray-300 leading-snug">
                        Aprenda a estruturar posts diários no TikTok Shop e Reels.
                      </div>
                      <div className="p-2 bg-[#090817] rounded-lg border border-[#231842] text-[10px] text-gray-400">
                        ✓ Leitura vertical adaptada
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Right Features List */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[#090817] rounded-3xl p-6 sm:p-8 border border-[#231842]">
              <h3 className="font-heading font-extrabold text-xl text-white mb-6">
                Acessibilidade e Formato Digital
              </h3>

              <div className="space-y-5">
                {features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#8A2BE2]/15 border border-[#8A2BE2]/30 flex items-center justify-center shrink-0">
                      {feat.icon}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {feat.text}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        Compatível com PDF, leitores móveis e e-readers.
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-[#231842] flex items-center gap-2 text-xs text-gray-400">
                <CheckCircle className="w-4 h-4 text-[#C76CFF]" />
                <span>Download imediato liberado logo após a compra.</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
