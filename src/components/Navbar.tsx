import React from 'react';
import { Sparkles, ArrowRight, Settings } from 'lucide-react';
import { SalesConfig } from '../types';

interface NavbarProps {
  config: SalesConfig;
  onOpenAdminModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ config, onOpenAdminModal }) => {
  return (
    <header className="sticky top-0 z-40 bg-[#050508]/90 backdrop-blur-md border-b border-white/5 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-8 h-8 bg-gradient-to-tr from-[#8A2BE2] to-[#C76CFF] rounded-lg flex items-center justify-center font-bold text-black text-xs shadow-[0_0_15px_rgba(138,43,226,0.4)]">
            IA
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-black text-lg sm:text-xl tracking-tighter text-white">
              CASH <span className="text-[#A742FF]">COM IA</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-semibold hidden sm:inline">
              Por {config.brandOwner}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-wider text-white/60">
          <a href="#como-funciona" className="hover:text-[#A742FF] transition-colors">Como Funciona</a>
          <a href="#modulos" className="hover:text-[#A742FF] transition-colors">O Que Vai Aprender</a>
          <a href="#ferramentas" className="hover:text-[#A742FF] transition-colors">Ferramentas</a>
          <a href="#oferta" className="hover:text-[#A742FF] transition-colors">Oferta</a>
          <a href="#faq" className="hover:text-[#A742FF] transition-colors">Dúvidas</a>
        </nav>

        {/* Right CTA + Config Button */}
        <div className="flex items-center gap-3">
          {onOpenAdminModal && (
            <button
              onClick={onOpenAdminModal}
              title="Configurações da Página"
              className="p-2 text-white/60 hover:text-white bg-[#090817] hover:bg-[#1a1a2e] border border-white/10 rounded-lg transition-colors"
            >
              <Settings className="w-4 h-4" />
            </button>
          )}

          <a
            href={config.kiwifyCheckoutUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-bold border border-[#8A2BE2] px-4 py-2 rounded-full text-[#A742FF] hover:bg-[#8A2BE2] hover:text-white transition-all shadow-[0_0_15px_rgba(138,43,226,0.2)] flex items-center gap-1.5"
          >
            <span>ÁREA DO ALUNO</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
};
