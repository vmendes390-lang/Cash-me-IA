import React, { useState } from 'react';
import { X, Mail, Shield, FileText, HelpCircle, MessageCircle } from 'lucide-react';
import { SalesConfig } from '../types';

interface FooterProps {
  config: SalesConfig;
}

export const Footer: React.FC<FooterProps> = ({ config }) => {
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | 'contact' | 'support' | null>(null);

  const closeModal = () => setActiveModal(null);

  return (
    <footer className="bg-[#090817] border-t border-white/5 py-10 px-4 sm:px-10 text-white/50 text-xs relative">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        
        {/* Method 6 Steps Summary Bar in Footer */}
        <div className="w-full max-w-5xl mb-8 pb-8 border-b border-white/5 text-left hidden md:block">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">MÉTODO EM 6 PASSOS</h4>
            <div className="flex gap-1.5">
              <div className="h-1 w-8 bg-[#8A2BE2] rounded-full" />
              <div className="h-1 w-2 bg-white/10 rounded-full" />
              <div className="h-1 w-2 bg-white/10 rounded-full" />
            </div>
          </div>
          <div className="grid grid-cols-6 gap-4">
            <div className="flex flex-col gap-1 border-r border-white/5 pr-4">
              <span className="text-[#8A2BE2] font-black text-xs">01</span>
              <span className="text-[10px] font-bold text-white/90 leading-tight">ESCOLHA UM NICHO</span>
            </div>
            <div className="flex flex-col gap-1 border-r border-white/5 pr-4">
              <span className="text-[#8A2BE2] font-black text-xs">02</span>
              <span className="text-[10px] font-bold text-white/90 leading-tight">CRIE SUA MODELO IA</span>
            </div>
            <div className="flex flex-col gap-1 border-r border-white/5 pr-4">
              <span className="text-[#8A2BE2] font-black text-xs">03</span>
              <span className="text-[10px] font-bold text-white/90 leading-tight">ESCOLHA PRODUTOS</span>
            </div>
            <div className="flex flex-col gap-1 border-r border-white/5 pr-4">
              <span className="text-[#8A2BE2] font-black text-xs">04</span>
              <span className="text-[10px] font-bold text-white/90 leading-tight">CRIE IMAGENS/VÍDEO</span>
            </div>
            <div className="flex flex-col gap-1 border-r border-white/5 pr-4">
              <span className="text-[#8A2BE2] font-black text-xs">05</span>
              <span className="text-[10px] font-bold text-white/90 leading-tight">PUBLIQUE NAS REDES</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[#8A2BE2] font-black text-xs">06</span>
              <span className="text-[10px] font-bold text-white/90 leading-tight">VENDA COMO AFILIADO</span>
            </div>
          </div>
        </div>

        {/* Brand & Copyright */}
        <div className="font-heading font-black text-sm text-white uppercase tracking-wider mb-2">
          CASH COM IA © 2026 — <span className="text-[#A742FF]">{config.brandOwner}</span>
        </div>

        {/* Disclaimer */}
        <p className="max-w-3xl text-white/40 leading-relaxed mb-6 text-[11px]">
          Material educacional. Este produto não garante resultados financeiros. Resultados dependem da aplicação individual, estratégias utilizadas, mercado e outros fatores.
        </p>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-[10px] uppercase tracking-widest font-semibold text-white/60 mb-6">
          <button
            onClick={() => setActiveModal('privacy')}
            className="hover:text-[#A742FF] transition-colors cursor-pointer"
          >
            Política de Privacidade
          </button>
          <span className="text-white/20">•</span>
          <button
            onClick={() => setActiveModal('terms')}
            className="hover:text-[#A742FF] transition-colors cursor-pointer"
          >
            Termos de Uso
          </button>
          <span className="text-white/20">•</span>
          <button
            onClick={() => setActiveModal('contact')}
            className="hover:text-[#A742FF] transition-colors cursor-pointer"
          >
            Contato
          </button>
          <span className="text-white/20">•</span>
          <button
            onClick={() => setActiveModal('support')}
            className="hover:text-[#A742FF] transition-colors cursor-pointer"
          >
            Suporte
          </button>
        </div>

        <div className="text-white/30 text-[10px] uppercase tracking-widest">
          Todos os direitos reservados.
        </div>

      </div>

      {/* MODAL DIALOGS */}
      {activeModal && (
        <div className="fixed inset-0 z-50 bg-[#050508]/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#090817] border border-white/10 rounded-2xl max-w-xl w-full p-6 relative max-h-[85vh] overflow-y-auto">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-white/60 hover:text-white p-1 rounded-lg bg-white/5 border border-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            {activeModal === 'privacy' && (
              <div>
                <div className="flex items-center gap-2 text-[#A742FF] mb-3">
                  <Shield className="w-5 h-5" />
                  <h3 className="font-heading font-bold text-lg text-white">Política de Privacidade</h3>
                </div>
                <div className="text-white/70 text-xs space-y-3 leading-relaxed">
                  <p>A sua privacidade é fundamental para nós. Esta política descreve como os dados coletados através da compra do produto digital CASH COM IA são processados com total segurança e sigilo.</p>
                  <p><strong>1. Coleta de Informações:</strong> Dados pessoais (nome, e-mail) fornecidos durante a transação de compra são utilizados exclusivamente para o envio do acesso ao e-book e comunicação sobre atualizações do produto.</p>
                  <p><strong>2. Processamento Seguro:</strong> Todas as transações financeiras são processadas através da plataforma Kiwify sob protocolos de criptografia SSL de 256 bits.</p>
                  <p><strong>3. Compartilhamento:</strong> Não vendemos, alugamos nem compartilhamos dados de clientes com terceiros para fins publicitários.</p>
                  <p>Dúvidas sobre dados podem ser enviadas para: {config.contactEmail}</p>
                </div>
              </div>
            )}

            {activeModal === 'terms' && (
              <div>
                <div className="flex items-center gap-2 text-[#A742FF] mb-3">
                  <FileText className="w-5 h-5" />
                  <h3 className="font-heading font-bold text-lg text-white">Termos de Uso</h3>
                </div>
                <div className="text-white/70 text-xs space-y-3 leading-relaxed">
                  <p>Ao adquirir ou utilizar o e-book CASH COM IA, você concorda expressamente com os seguintes termos:</p>
                  <p><strong>1. Licença de Uso Pessoal:</strong> O conteúdo digital concedido destina-se estritamente ao uso individual e intransferível do comprador. É proibida a cópia, pirataria, distribuição não autorizada ou revenda do e-book.</p>
                  <p><strong>2. Isenção de Garantia Financeira:</strong> Este e-book possui caráter estritamente educacional. O sucesso individual depende diretamente da dedicação, testes, escolha de produtos e condições de mercado de cada usuário.</p>
                  <p><strong>3. Ferramentas de Terceiros:</strong> O produto ensina a utilizar diversas ferramentas públicas (como ChatGPT, CapCut, TikTok, etc.). A empresa não possui vínculo direto nem responsabilidade por eventuais alterações nos planos de preços ou termos dessas ferramentas.</p>
                </div>
              </div>
            )}

            {activeModal === 'contact' && (
              <div>
                <div className="flex items-center gap-2 text-[#A742FF] mb-3">
                  <Mail className="w-5 h-5" />
                  <h3 className="font-heading font-bold text-lg text-white">Contato</h3>
                </div>
                <div className="text-white/70 text-xs space-y-3 leading-relaxed">
                  <p>Fale diretamente com a equipe do CASH COM IA para parcerias, imprensa ou dúvidas comerciais:</p>
                  <div className="p-3 bg-[#050508] rounded-xl border border-white/10 flex items-center gap-3">
                    <Mail className="w-4 h-4 text-[#A742FF]" />
                    <span>E-mail: <strong>{config.contactEmail}</strong></span>
                  </div>
                  <p>Horário de atendimento: Segunda a Sexta, das 09h às 18h.</p>
                </div>
              </div>
            )}

            {activeModal === 'support' && (
              <div>
                <div className="flex items-center gap-2 text-[#A742FF] mb-3">
                  <HelpCircle className="w-5 h-5" />
                  <h3 className="font-heading font-bold text-lg text-white">Atendimento e Suporte ao Aluno</h3>
                </div>
                <div className="text-white/70 text-xs space-y-3 leading-relaxed">
                  <p>Precisa de auxílio com seu acesso ou teve dúvidas no download do material?</p>
                  <div className="p-3 bg-[#050508] rounded-xl border border-white/10 space-y-2">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#A742FF]" />
                      <span>Suporte via E-mail: <strong>{config.contactEmail}</strong></span>
                    </div>
                    {config.whatsappSupportUrl && (
                      <a
                        href={config.whatsappSupportUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[#A742FF] hover:underline font-bold pt-1"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Atendimento via WhatsApp
                      </a>
                    )}
                  </div>
                  <p>Nosso tempo médio de resposta para suporte é de até 24 horas úteis.</p>
                </div>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-white/10 text-right">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-[#8A2BE2] text-white text-xs font-bold rounded-xl hover:bg-[#A742FF] transition-colors"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

    </footer>
  );
};
