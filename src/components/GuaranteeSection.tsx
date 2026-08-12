import React from 'react';
import { ShieldCheck, Award } from 'lucide-react';
import { SalesConfig } from '../types';

interface GuaranteeProps {
  config: SalesConfig;
}

export const GuaranteeSection: React.FC<GuaranteeProps> = ({ config }) => {
  return (
    <section className="py-16 bg-[#050508] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-[#090817] rounded-3xl p-8 sm:p-10 border border-[#A742FF]/40 glow-purple flex flex-col md:flex-row items-center gap-8">
          
          {/* Guarantee Badge Icon */}
          <div className="shrink-0 flex items-center justify-center">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-[#A742FF] to-[#8A2BE2] p-1 glow-purple">
              <div className="w-full h-full bg-[#050508] rounded-full flex flex-col items-center justify-center text-center p-2 border border-[#231842]">
                <ShieldCheck className="w-8 h-8 text-[#C76CFF] mb-1" />
                <span className="font-heading font-black text-2xl text-white leading-none">
                  {config.guaranteeDays}
                </span>
                <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest mt-0.5">
                  DIAS GARANTIA
                </span>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#231842]/80 text-[#C76CFF] text-xs font-bold uppercase mb-3">
              <Award className="w-4 h-4" />
              <span>COMPRA 100% SEGURA</span>
            </div>
            
            <h2 className="font-heading font-black text-xl sm:text-2xl text-white tracking-tight mb-3">
              VOCÊ TEM {config.guaranteeDays} DIAS PARA CONHECER O MATERIAL
            </h2>

            <p className="text-gray-300 text-sm leading-relaxed">
              Após adquirir o produto, você poderá acessar o conteúdo e conhecer o método. Caso esteja dentro das condições previstas para reembolso, poderá solicitar dentro do prazo informado.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
