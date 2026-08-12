import React, { useState } from 'react';
import { ArrowDown, Sparkles, Check, Play, Link, Image as ImageIcon, Video, Share2 } from 'lucide-react';
import influencerSampleImg from '../assets/images/virtual_influencer_sample_1786545296270.jpg';

export const VisualExampleSection: React.FC = () => {
  const [activeStage, setActiveStage] = useState<number>(2);

  const pipeline = [
    {
      label: 'REFERÊNCIA',
      subText: 'Busca de inspiração no Pinterest/Instagram',
      icon: <ImageIcon className="w-5 h-5" />,
      detail: 'Você escolhe uma foto ou pose de referência sem precisar tirar foto própria.'
    },
    {
      label: 'MODELO IA',
      subText: 'Geração da influenciadora virtual',
      icon: <Sparkles className="w-5 h-5 text-[#C76CFF]" />,
      detail: 'A IA cria o rosto e corpo da personagem com consistência visual mantida.'
    },
    {
      label: 'MODELO UTILIZANDO O PRODUTO',
      subText: 'Aplicação do produto físico/digital na cena',
      icon: <Check className="w-5 h-5 text-[#C76CFF]" />,
      detail: 'A modelo aparece segurando, vestindo ou recomendando o produto do seu link de afiliado.'
    },
    {
      label: 'VÍDEO VERTICAL',
      subText: 'Transformação de imagem em movimento via Google Flow / CapCut',
      icon: <Video className="w-5 h-5" />,
      detail: 'Efeitos de movimento, zoom e narração sintética de alta conversão.'
    },
    {
      label: 'PUBLICAÇÃO',
      subText: 'Postagem em TikTok, Reels e Shorts',
      icon: <Share2 className="w-5 h-5" />,
      detail: 'Distribuição massiva para público qualificado sem gastar 1 real com anúncios.'
    },
    {
      label: 'LINK DE AFILIADO',
      subText: 'Redirecionamento direto para a página do produto',
      icon: <Link className="w-5 h-5 text-emerald-400" />,
      detail: 'Bio, sticker ou comentário fixado direcionando compradores para o produto.'
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-[#050508] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#8A2BE2] rounded-full blur-[130px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-block bg-[#8A2BE2]/10 border border-[#8A2BE2]/30 px-3.5 py-1.5 rounded-full text-[10px] text-[#A742FF] font-bold tracking-widest uppercase w-fit mb-3">
            TRANSFORMAÇÃO NA PRÁTICA
          </div>
          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tight mb-4">
            DE UMA SIMPLES REFERÊNCIA PARA UM <span className="text-[#A742FF]">CONTEÚDO COMPLETO</span>
          </h2>
          <p className="text-white/70 text-sm sm:text-base max-w-2xl mx-auto">
            O objetivo é transformar uma ideia ou referência em diversos conteúdos que possam ser publicados nas redes sociais.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left: Interactive Pipeline Flow */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            {pipeline.map((item, idx) => (
              <React.Fragment key={idx}>
                <div
                  onClick={() => setActiveStage(idx)}
                  className={`cursor-pointer rounded-2xl p-4 border transition-all duration-300 flex items-center justify-between ${
                    activeStage === idx
                      ? 'bg-[#090817] border-[#8A2BE2] shadow-[0_0_20px_rgba(138,43,226,0.25)]'
                      : 'bg-[#090817]/60 border-white/5 hover:border-white/20 hover:bg-[#090817]'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      activeStage === idx ? 'bg-[#8A2BE2] text-white' : 'bg-white/5 text-white/40'
                    }`}>
                      {item.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-heading font-bold text-sm sm:text-base text-white">
                          {item.label}
                        </span>
                      </div>
                      <p className="text-xs text-white/50">
                        {item.subText}
                      </p>
                    </div>
                  </div>
                  <div className="hidden sm:block text-right">
                    <span className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full ${
                      activeStage === idx ? 'bg-[#8A2BE2]/20 text-[#A742FF]' : 'text-white/30'
                    }`}>
                      Etapa {idx + 1}
                    </span>
                  </div>
                </div>

                {/* Arrow down between items */}
                {idx < pipeline.length - 1 && (
                  <div className="flex justify-center my-0.5">
                    <ArrowDown className="w-3.5 h-3.5 text-[#8A2BE2]/60 animate-bounce" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Right: Visual Showcase Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#090817] rounded-3xl p-6 border border-white/10 relative">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  <span className="text-xs text-white/40 font-mono ml-2">Resultado Final IA</span>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#A742FF] bg-[#8A2BE2]/10 border border-[#8A2BE2]/30 px-2.5 py-1 rounded-full">
                  Amostra de Saída
                </span>
              </div>

              {/* Influencer Sample Image */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10 group">
                <img
                  src={influencerSampleImg}
                  alt="Modelo Influenciadora Virtual com IA"
                  referrerPolicy="no-referrer"
                  className="w-full h-80 sm:h-96 object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-90"
                />
                
                {/* Floating Social Media Overlay Badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#050508]/90 backdrop-blur-md p-3 rounded-xl border border-white/10 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-white flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#A742FF]" />
                      @influenciadora.ia
                    </div>
                    <div className="text-[11px] text-white/60">Modelo criada 100% com Inteligência Artificial</div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#8A2BE2] flex items-center justify-center text-white shrink-0 shadow-[0_0_10px_rgba(138,43,226,0.5)]">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </div>
                </div>
              </div>

              {/* Selected Stage Detail Description */}
              <div className="mt-4 p-3.5 bg-[#050508] rounded-xl border border-white/5">
                <div className="text-xs font-bold text-[#A742FF] mb-1">
                  Detalhe da Etapa Selecionada ({pipeline[activeStage].label}):
                </div>
                <div className="text-xs text-white/70">
                  {pipeline[activeStage].detail}
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
