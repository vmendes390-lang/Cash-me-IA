import React from 'react';
import { Sparkles, FileText, Calendar, Wrench, Info } from 'lucide-react';
import { ComplementaryMaterial } from '../types';

export const ComplementaryMaterialsSection: React.FC = () => {
  const materials: ComplementaryMaterial[] = [
    {
      title: '100 PROMPTS PARA AFILIADOS',
      description: 'Comandos prontos para agilizar a produção de cenários, roupas e modelos com IA.',
      badge: 'Order Bump Opcional',
      iconName: 'Sparkles',
    },
    {
      title: '50 ROTEIROS VIRAIS',
      description: 'Estruturas de vídeos curtos de alta conversão para adaptar aos produtos promovidos.',
      badge: 'Order Bump Opcional',
      iconName: 'FileText',
    },
    {
      title: 'CALENDÁRIO DE CONTEÚDO — 30 DIAS',
      description: '90 ideias organizadas para planejamento de conteúdo contínuo sem bloqueio criativo.',
      badge: 'Order Bump Opcional',
      iconName: 'Calendar',
    },
    {
      title: 'GUIA PRÁTICO DAS FERRAMENTAS',
      description: 'Atalhos, comandos, correções de erros comuns e soluções práticas do dia a dia.',
      badge: 'Order Bump Opcional',
      iconName: 'Wrench',
    },
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-[#C76CFF]" />;
      case 'FileText': return <FileText className="w-5 h-5 text-[#C76CFF]" />;
      case 'Calendar': return <Calendar className="w-5 h-5 text-[#C76CFF]" />;
      default: return <Wrench className="w-5 h-5 text-[#C76CFF]" />;
    }
  };

  return (
    <section className="py-16 md:py-20 bg-[#050508] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#C76CFF] uppercase tracking-widest px-3.5 py-1 rounded-full bg-[#090817] border border-[#231842] inline-block mb-3">
            OPCIONAIS NO CHECKOUT
          </span>
          <h2 className="font-heading font-black text-2xl sm:text-3xl text-white tracking-tight mb-3">
            QUER ACELERAR A IMPLEMENTAÇÃO?
          </h2>
          <p className="text-gray-300 text-sm sm:text-base">
            No checkout poderão existir materiais complementares opcionais para quem desejar avançar ainda mais na produção de conteúdo.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          {materials.map((mat, idx) => (
            <div
              key={idx}
              className="bg-[#090817] rounded-2xl p-5 border border-[#231842] opacity-90 hover:opacity-100 transition-opacity flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-9 h-9 rounded-xl bg-[#8A2BE2]/15 border border-[#8A2BE2]/30 flex items-center justify-center">
                    {getIcon(mat.iconName)}
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 bg-[#231842] px-2 py-0.5 rounded">
                    {mat.badge}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-sm text-white mb-1.5">
                  {mat.title}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  {mat.description}
                </p>
              </div>

              <div className="mt-4 pt-2 border-t border-[#231842] text-[11px] text-gray-500 font-medium">
                Adicionável na página de pagamento
              </div>
            </div>
          ))}
        </div>

        {/* Clear Notice */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#090817] border border-[#231842] rounded-xl text-xs font-semibold text-[#C76CFF]">
            <Info className="w-4 h-4 shrink-0" />
            <span>Materiais opcionais vendidos separadamente no checkout.</span>
          </div>
        </div>

      </div>
    </section>
  );
};
