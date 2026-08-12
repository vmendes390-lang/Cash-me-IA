import React from 'react';
import { UserX, Users, Smartphone, TrendingUp } from 'lucide-react';
import { BeliefCardItem } from '../types';

export const BeliefBreakerSection: React.FC = () => {
  const cards: BeliefCardItem[] = [
    {
      id: 'no-face',
      title: 'SEM PRECISAR APARECER',
      description: 'Crie conteúdo utilizando uma personagem virtual.',
      iconName: 'UserX',
    },
    {
      id: 'no-model',
      title: 'SEM CONTRATAR MODELO',
      description: 'Produza diferentes cenas e looks utilizando IA.',
      iconName: 'Users',
    },
    {
      id: 'no-gear',
      title: 'SEM EQUIPAMENTOS PROFISSIONAIS',
      description: 'Use ferramentas digitais para criar seus materiais.',
      iconName: 'Smartphone',
    },
    {
      id: 'organic-focus',
      title: 'COM FOCO EM CONTEÚDO ORGÂNICO',
      description: 'Utilize TikTok, Instagram Reels e YouTube Shorts para distribuir seus conteúdos.',
      iconName: 'TrendingUp',
    },
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'UserX': return <UserX className="w-6 h-6 text-[#C76CFF]" />;
      case 'Users': return <Users className="w-6 h-6 text-[#C76CFF]" />;
      case 'Smartphone': return <Smartphone className="w-6 h-6 text-[#C76CFF]" />;
      case 'TrendingUp': return <TrendingUp className="w-6 h-6 text-[#C76CFF]" />;
      default: return <UserX className="w-6 h-6 text-[#C76CFF]" />;
    }
  };

  return (
    <section className="py-16 md:py-24 bg-[#050508] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-block bg-[#8A2BE2]/10 border border-[#8A2BE2]/30 px-3.5 py-1.5 rounded-full text-[10px] text-[#A742FF] font-bold tracking-widest uppercase w-fit mb-3">
            MÉTODO EXCLUSIVO AFILIADO IA
          </div>
          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tight mb-4">
            VOCÊ NÃO PRECISA APARECER PARA <span className="text-[#A742FF]">CRIAR CONTEÚDO</span>
          </h2>
          <p className="text-white/70 text-sm sm:text-base leading-relaxed">
            Hoje, ferramentas de Inteligência Artificial permitem criar personagens virtuais, produzir imagens, transformar essas imagens em vídeos e construir conteúdos para divulgação de produtos.
          </p>
          <p className="text-[#C76CFF] font-semibold text-sm sm:text-base mt-3">
            O CASH COM IA mostra como organizar essas ferramentas dentro de um processo simples e pensado para quem está começar do zero.
          </p>
        </div>

        {/* 4 Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card) => (
            <div
              key={card.id}
              className="bg-[#090817] rounded-2xl p-6 border border-white/10 flex flex-col justify-between hover:border-[#8A2BE2]/50 hover:bg-[#0e0c21] transition-all duration-300 group"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#8A2BE2]/10 border border-[#8A2BE2]/30 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  {getIcon(card.iconName)}
                </div>
                <h3 className="font-heading font-bold text-base text-white mb-2 group-hover:text-[#A742FF] transition-colors">
                  {card.title}
                </h3>
                <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                  {card.description}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-[10px] uppercase tracking-wider font-bold text-[#A742FF]">
                <span>100% IA Simplificada</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
