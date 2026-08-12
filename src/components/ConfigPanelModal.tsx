import React, { useState } from 'react';
import { X, Settings, RotateCcw, Save, Link as LinkIcon, DollarSign, Check } from 'lucide-react';
import { SalesConfig } from '../types';

interface ConfigPanelModalProps {
  config: SalesConfig;
  isOpen: boolean;
  onClose: () => void;
  onSave: (newConfig: SalesConfig) => void;
  onReset: () => void;
}

export const ConfigPanelModal: React.FC<ConfigPanelModalProps> = ({
  config,
  isOpen,
  onClose,
  onSave,
  onReset,
}) => {
  const [formData, setFormData] = useState<SalesConfig>(config);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'guaranteeDays' ? Number(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#050508]/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#090817] border border-[#A742FF] rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl glow-purple max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#231842] mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#8A2BE2]/20 border border-[#A742FF]/40 flex items-center justify-center text-[#C76CFF]">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-lg text-white">Painel de Configuração</h3>
              <p className="text-xs text-gray-400">Personalize os links e valores da página de vendas</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-white rounded-lg bg-[#231842]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Kiwify URL */}
          <div>
            <label className="block text-xs font-bold text-gray-300 mb-1 flex items-center gap-1.5">
              <LinkIcon className="w-3.5 h-3.5 text-[#C76CFF]" />
              Link do Checkout Kiwify:
            </label>
            <input
              type="text"
              name="kiwifyCheckoutUrl"
              value={formData.kiwifyCheckoutUrl}
              onChange={handleChange}
              className="w-full bg-[#050508] border border-[#231842] focus:border-[#A742FF] rounded-xl px-3.5 py-2.5 text-xs text-white outline-none font-mono"
              placeholder="https://pay.kiwify.com.br/..."
              required
            />
          </div>

          {/* Price */}
          <div>
            <label className="block text-xs font-bold text-gray-300 mb-1 flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-[#C76CFF]" />
              Preço de Exibição (com R$):
            </label>
            <input
              type="text"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="w-full bg-[#050508] border border-[#231842] focus:border-[#A742FF] rounded-xl px-3.5 py-2.5 text-xs text-white outline-none font-mono"
              placeholder="R$ 27,90"
              required
            />
          </div>

          {/* Guarantee Days */}
          <div>
            <label className="block text-xs font-bold text-gray-300 mb-1">
              Dias de Garantia Configurados:
            </label>
            <input
              type="number"
              name="guaranteeDays"
              value={formData.guaranteeDays}
              onChange={handleChange}
              className="w-full bg-[#050508] border border-[#231842] focus:border-[#A742FF] rounded-xl px-3.5 py-2.5 text-xs text-white outline-none font-mono"
              min={1}
              max={30}
              required
            />
          </div>

          {/* Brand Owner */}
          <div>
            <label className="block text-xs font-bold text-gray-300 mb-1">
              Nome da Marca / Produtor:
            </label>
            <input
              type="text"
              name="brandOwner"
              value={formData.brandOwner}
              onChange={handleChange}
              className="w-full bg-[#050508] border border-[#231842] focus:border-[#A742FF] rounded-xl px-3.5 py-2.5 text-xs text-white outline-none"
              required
            />
          </div>

          {/* Support Email */}
          <div>
            <label className="block text-xs font-bold text-gray-300 mb-1">
              E-mail de Suporte:
            </label>
            <input
              type="email"
              name="contactEmail"
              value={formData.contactEmail}
              onChange={handleChange}
              className="w-full bg-[#050508] border border-[#231842] focus:border-[#A742FF] rounded-xl px-3.5 py-2.5 text-xs text-white outline-none"
              required
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-4 flex items-center justify-between gap-3 border-t border-[#231842]">
            <button
              type="button"
              onClick={() => {
                onReset();
                onClose();
              }}
              className="px-4 py-2 bg-[#231842] text-gray-300 hover:text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restaurar Padrão
            </button>

            <button
              type="submit"
              className="px-5 py-2.5 bg-[#8A2BE2] hover:bg-[#C76CFF] text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg glow-purple transition-all"
            >
              {savedSuccess ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  Atualizado!
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Salvar Alterações
                </>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
