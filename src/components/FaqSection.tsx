import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FaqItem } from '../types';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      question: 'Preciso aparecer nos vídeos?',
      answer: 'Não. O método é justamente baseado na possibilidade de utilizar uma personagem virtual para produzir os conteúdos.',
    },
    {
      question: 'Preciso saber utilizar Inteligência Artificial?',
      answer: 'Não. O material foi desenvolvido pensando também em iniciantes.',
    },
    {
      question: 'O CASH COM IA é um curso em vídeo?',
      answer: 'Não. É um material digital em formato de e-book/guia.',
    },
    {
      question: 'Como recebo o material?',
      answer: 'Após a confirmação do pagamento, o acesso ao conteúdo digital é liberado pela plataforma.',
    },
    {
      question: 'Posso acessar pelo celular?',
      answer: 'Sim.',
    },
    {
      question: 'Preciso investir em anúncios?',
      answer: 'O método apresentado tem foco em estratégias de conteúdo e tráfego orgânico.',
    },
    {
      question: 'O produto garante vendas ou renda?',
      answer: 'Não. O material é educacional e apresenta estratégias e ferramentas. Resultados dependem de aplicação, escolha de produtos, público, consistência e diversos outros fatores.',
    },
    {
      question: 'Os materiais extras estão incluídos?',
      answer: 'Não necessariamente. Materiais complementares podem ser oferecidos separadamente no checkout.',
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-[#050508] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-[#C76CFF] text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full bg-[#090817] border border-[#231842] inline-block mb-3">
            TRANSPARÊNCIA
          </span>
          <h2 className="font-heading font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tight mb-4">
            DÚVIDAS FREQUENTES
          </h2>
          <p className="text-gray-300 text-sm sm:text-base">
            Tire todas as suas dúvidas antes de garantir seu acesso ao e-book.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`bg-[#090817] rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen ? 'border-[#A742FF] glow-purple' : 'border-[#231842] hover:border-[#8A2BE2]/50'
                }`}
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-heading font-bold text-base text-white hover:text-[#C76CFF] transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className={`w-5 h-5 shrink-0 ${isOpen ? 'text-[#C76CFF]' : 'text-gray-500'}`} />
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#C76CFF] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-gray-300 text-sm leading-relaxed border-t border-[#231842]/50">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
