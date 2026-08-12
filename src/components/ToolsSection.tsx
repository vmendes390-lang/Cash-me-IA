import React from 'react';
import { MessageSquare, Compass, Video, Scissors, Share2, AlertCircle } from 'lucide-react';
import { ToolItem } from '../types';

export const ToolsSection: React.FC = () => {
  const tools: ToolItem[] = [
    {
      name: 'CHATGPT',
      role: 'Prompts, ideias, análise e produção de roteiros.',
      iconName: 'MessageSquare',
      color: '#10A37F',
    },
    {
      name: 'PINTEREST',
      role: 'Referências e inspiração visual estratégica.',
      iconName: 'Compass',
      color: '#E60023',
    },
    {
      name: 'GOOGLE FLOW',
      role: 'Transformação de imagens em vídeos com IA.',
      iconName: 'Video',
      color: '#4285F4',
    },
    {
      name: 'CAPCUT',
      role: 'Edição rápida e efeitos para conteúdos curtos.',
      iconName: 'Scissors',
      color: '#00F2FE',
    },
    {
      name: 'TIKTOK',
      role: 'Distribuição massiva de vídeos orgânicos.',
      iconName: 'Share2',
      color: '#FE2C55',
    },
    {
      name: 'INSTAGRAM REELS',
      role: 'Distribuição e engajamento de seguidores.',
      iconName: 'Share2',
      color: '#E1306C',
    },
    {
      name: 'YOUTUBE SHORTS',
      role: 'Distribuição e alcance de longo prazo.',
      iconName: 'Share2',
      color: '#FF0000',
    },
  ];

  const getToolIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageSquare': return <MessageSquare className="w-6 h-6 text-[#C76CFF]" />;
      case 'Compass': return <Compass className="w-6 h-6 text-[#C76CFF]" />;
      case 'Video': return <Video className="w-6 h-6 text-[#C76CFF]" />;
      case 'Scissors': return <Scissors className="w-6 h-6 text-[#C76CFF]" />;
      default: return <Share2 className="w-6 h-6 text-[#C76CFF]" />;
    }
  };

  return (
    <section id="ferramentas" className="py-16 md:py-24 bg-gradient-to-b from-[#050508] via-[#090817] to-[#050508] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#C76CFF] text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full bg-[#090817] border border-[#231842] inline-block mb-3">
            ECOSSISTEMA TECNOLÓGICO
          </span>
          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tight mb-4">
            FERRAMENTAS QUE FAZEM PARTE DO PROCESSO
          </h2>
          <p className="text-gray-300 text-sm sm:text-base">
            O método ensina a combinar gratuitamente e estrategicamente as melhores soluções do mercado.
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {tools.map((tool, idx) => (
            <div
              key={idx}
              className="bg-[#090817] rounded-2xl p-5 border border-[#231842] hover:border-[#A742FF]/50 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#8A2BE2]/15 border border-[#8A2BE2]/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {getToolIcon(tool.iconName)}
                </div>
                <h3 className="font-heading font-extrabold text-base text-white mb-1 tracking-wider">
                  {tool.name}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  {tool.role}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#231842]/60 text-[11px] text-gray-500 font-medium">
                Integração no Método
              </div>
            </div>
          ))}
        </div>

        {/* Discreet Notice */}
        <div className="max-w-3xl mx-auto text-center bg-[#090817]/60 p-3.5 rounded-xl border border-[#231842] flex items-center justify-center gap-2 text-xs text-gray-400">
          <AlertCircle className="w-4 h-4 text-[#C76CFF] shrink-0" />
          <span>
            Disponibilidade, planos, nomes de funções e recursos das ferramentas podem mudar ao longo do tempo.
          </span>
        </div>

      </div>
    </section>
  );
};
