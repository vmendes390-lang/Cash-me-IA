import React from 'react';
import { ChevronRight, Cpu } from 'lucide-react';

export const DifferentiatorSection: React.FC = () => {
  const processSteps = [
    'IDEIA',
    'REFERÊNCIA',
    'MODELO IA',
    'PRODUTO',
    'IMAGEM',
    'VÍDEO',
    'EDIÇÃO',
    'PUBLICAÇÃO',
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-[#050508] via-[#090817] to-[#050508] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[#C76CFF] text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full bg-[#090817] border border-[#231842] inline-block mb-3">
            O VERDADEIRO DIFERENCIAL
          </span>
          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tight mb-4">
            NÃO É SOBRE APENAS “USAR IA”
          </h2>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            O CASH COM IA organiza diferentes ferramentas dentro de um processo claro e reproduzível. Você aprende como sair da ideia inicial e chegar até um conteúdo pronto para publicação.
          </p>
        </div>

        {/* Horizontal Process Flow Pipeline */}
        <div className="bg-[#090817] rounded-3xl p-6 sm:p-8 border-glow-purple relative">
          <div className="flex items-center justify-between mb-6 border-b border-[#231842] pb-4">
            <div className="flex items-center gap-2">
              <Cpu className="w-5 h-5 text-[#C76CFF]" />
              <span className="font-heading font-bold text-sm text-white">ESTRUTURA DE PROCESSAMENTO</span>
            </div>
            <span className="text-xs text-gray-400">Do Zero à Postagem</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {processSteps.map((step, idx) => (
              <React.Fragment key={idx}>
                <div className="px-3.5 py-2 rounded-xl bg-[#050508] border border-[#231842] hover:border-[#A742FF]/60 text-xs sm:text-sm font-bold text-white tracking-wider hover:text-[#C76CFF] transition-all">
                  {step}
                </div>
                {idx < processSteps.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-[#8A2BE2] shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>

          <p className="text-center text-xs text-gray-400 mt-6">
            Um método lógico que elimina a adivinhação e reduz o tempo de criação para minutos por postagem.
          </p>
        </div>

      </div>
    </section>
  );
};
