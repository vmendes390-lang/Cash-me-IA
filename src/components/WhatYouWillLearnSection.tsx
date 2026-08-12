import React from 'react';
import { BookOpen, Layers, ArrowRight, Sparkles, Sliders, ShoppingCart, Image, Film, PlayCircle, Scissors, Share2, TrendingUp } from 'lucide-react';
import { ModuleItem, SalesConfig } from '../types';

interface WhatYouWillLearnProps {
  config: SalesConfig;
}

export const WhatYouWillLearnSection: React.FC<WhatYouWillLearnProps> = ({ config }) => {
  const modules: ModuleItem[] = [
    {
      id: 1,
      title: 'ESCOLHENDO O NICHO',
      description: 'Como selecionar um segmento para produzir conteúdo com alto potencial de engajamento.',
      iconName: 'Layers',
      badge: 'Módulo 01',
    },
    {
      id: 2,
      title: 'REFERÊNCIAS VISUAIS',
      description: 'Como utilizar referências de maneira estratégica para orientar a geração de imagens.',
      iconName: 'Image',
      badge: 'Módulo 02',
    },
    {
      id: 3,
      title: 'CRIAÇÃO DA MODELO IA',
      description: 'Como desenvolver uma personagem virtual original com fisionomia marcante.',
      iconName: 'Sparkles',
      badge: 'Módulo 03',
    },
    {
      id: 4,
      title: 'CONSISTÊNCIA VISUAL',
      description: 'Como manter características semelhantes e o mesmo rosto entre diferentes fotos e ângulos.',
      iconName: 'Sliders',
      badge: 'Módulo 04',
    },
    {
      id: 5,
      title: 'ESCOLHA DE PRODUTOS',
      description: 'Critérios indispensáveis para selecionar produtos físicos e digitais campeões de venda.',
      iconName: 'ShoppingCart',
      badge: 'Módulo 05',
    },
    {
      id: 6,
      title: 'MODELO + PRODUTO',
      description: 'Como gerar imagens realistas colocando os produtos escolhidos nas mãos da sua personagem.',
      iconName: 'Image',
      badge: 'Módulo 06',
    },
    {
      id: 7,
      title: 'IMAGEM PARA VÍDEO',
      description: 'Como transformar imagens estáticas em cenas com movimento e dinamismo impressionantes.',
      iconName: 'Film',
      badge: 'Módulo 07',
    },
    {
      id: 8,
      title: 'GOOGLE FLOW',
      description: 'Como trabalhar movimentos suaves, câmera e vídeos profissionais com IA avançada.',
      iconName: 'PlayCircle',
      badge: 'Módulo 08',
    },
    {
      id: 9,
      title: 'CAPCUT',
      description: 'Como finalizar, adicionar legendas automáticas, áudios em alta e editar seus conteúdos.',
      iconName: 'Scissors',
      badge: 'Módulo 09',
    },
    {
      id: 10,
      title: 'TIKTOK, REELS E SHORTS',
      description: 'Como distribuir seus vídeos estrategicamente utilizando a força do tráfego orgânico.',
      iconName: 'Share2',
      badge: 'Módulo 10',
    },
    {
      id: 11,
      title: 'ESCALA DE CONTEÚDO',
      description: 'Como testar novos produtos, multiplicar formatos e criar uma máquina sustentável de postagens.',
      iconName: 'TrendingUp',
      badge: 'Módulo 11',
    },
  ];

  const getModuleIcon = (iconName?: string) => {
    switch (iconName) {
      case 'Layers': return <Layers className="w-5 h-5 text-[#C76CFF]" />;
      case 'Image': return <Image className="w-5 h-5 text-[#C76CFF]" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-[#C76CFF]" />;
      case 'Sliders': return <Sliders className="w-5 h-5 text-[#C76CFF]" />;
      case 'ShoppingCart': return <ShoppingCart className="w-5 h-5 text-[#C76CFF]" />;
      case 'Film': return <Film className="w-5 h-5 text-[#C76CFF]" />;
      case 'PlayCircle': return <PlayCircle className="w-5 h-5 text-[#C76CFF]" />;
      case 'Scissors': return <Scissors className="w-5 h-5 text-[#C76CFF]" />;
      case 'Share2': return <Share2 className="w-5 h-5 text-[#C76CFF]" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5 text-[#C76CFF]" />;
      default: return <BookOpen className="w-5 h-5 text-[#C76CFF]" />;
    }
  };

  return (
    <section id="modulos" className="py-16 md:py-24 bg-gradient-to-b from-[#050508] via-[#090817] to-[#050508] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#C76CFF] text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full bg-[#090817] border border-[#231842] inline-block mb-3">
            CONTEÚDO COMPLETO
          </span>
          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tight mb-4">
            O QUE VOCÊ VAI APRENDER
          </h2>
          <p className="text-gray-300 text-sm sm:text-base">
            11 módulos práticos estruturados para te levar do zero até a primeira influenciadora pronta.
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((mod) => (
            <div
              key={mod.id}
              className="bg-[#090817] rounded-2xl p-6 border border-[#231842] hover:border-[#A742FF]/60 hover:glow-purple transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#8A2BE2]/15 border border-[#8A2BE2]/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {getModuleIcon(mod.iconName)}
                  </div>
                  <span className="text-[11px] font-bold text-[#C76CFF] bg-[#231842]/80 px-2.5 py-1 rounded-md uppercase tracking-wider">
                    {mod.badge}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-base text-white mb-2 group-hover:text-[#C76CFF] transition-colors">
                  {mod.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {mod.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-[#231842]/60 flex items-center justify-between text-xs text-gray-500">
                <span>Material Didático E-book</span>
                <span className="text-[#C76CFF] font-semibold">Passo a Passo</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA REPETITION 2 (as requested after "O que vai aprender") */}
        <div className="mt-14 text-center flex flex-col items-center">
          <a
            href={config.kiwifyCheckoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#A742FF] via-[#8A2BE2] to-[#A742FF] hover:from-[#C76CFF] hover:to-[#8A2BE2] text-white font-heading font-extrabold text-base sm:text-lg rounded-2xl shadow-lg glow-purple hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 group"
          >
            <span>QUERO ACESSAR TODOS OS MÓDULOS</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
          </a>
          <span className="text-xs text-gray-400 mt-2.5">
            Liberação imediata no e-mail após pagamento por {config.price}
          </span>
        </div>

      </div>
    </section>
  );
};
