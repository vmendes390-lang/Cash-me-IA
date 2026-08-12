import { useState, useEffect } from 'react';
import { initialSalesConfig } from './config/salesConfig';
import { SalesConfig } from './types';

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BeliefBreakerSection } from './components/BeliefBreakerSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { VisualExampleSection } from './components/VisualExampleSection';
import { WhatYouWillLearnSection } from './components/WhatYouWillLearnSection';
import { WhoIsItForSection } from './components/WhoIsItForSection';
import { ToolsSection } from './components/ToolsSection';
import { ProductShowcaseSection } from './components/ProductShowcaseSection';
import { DifferentiatorSection } from './components/DifferentiatorSection';
import { ComplementaryMaterialsSection } from './components/ComplementaryMaterialsSection';
import { OfferSection } from './components/OfferSection';
import { GuaranteeSection } from './components/GuaranteeSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { FloatingMobileBar } from './components/FloatingMobileBar';
import { Footer } from './components/Footer';
import { ConfigPanelModal } from './components/ConfigPanelModal';

export default function App() {
  const [config, setConfig] = useState<SalesConfig>(() => {
    const saved = localStorage.getItem('cash_com_ia_config');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved config:', e);
      }
    }
    return initialSalesConfig;
  });

  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('cash_com_ia_config', JSON.stringify(config));
  }, [config]);

  const handleSaveConfig = (newConfig: SalesConfig) => {
    setConfig(newConfig);
  };

  const handleResetConfig = () => {
    setConfig(initialSalesConfig);
    localStorage.removeItem('cash_com_ia_config');
  };

  return (
    <div className="min-h-screen bg-[#050508] text-white flex flex-col font-sans selection:bg-[#8A2BE2] selection:text-white">
      {/* Navigation Bar */}
      <Navbar
        config={config}
        onOpenAdminModal={() => setIsAdminModalOpen(true)}
      />

      <main className="flex-1">
        {/* Section 1: Hero */}
        <HeroSection config={config} />

        {/* Section 2: Quebra de Crença */}
        <BeliefBreakerSection />

        {/* Section 3: Como Funciona */}
        <HowItWorksSection config={config} />

        {/* Section 4: Exemplo Visual */}
        <VisualExampleSection />

        {/* Section 5: O que vai Aprender */}
        <WhatYouWillLearnSection config={config} />

        {/* Section 6: Para quem é */}
        <WhoIsItForSection />

        {/* Section 7: Ferramentas */}
        <ToolsSection />

        {/* Section 8: Visual do Produto */}
        <ProductShowcaseSection />

        {/* Section 9: Diferencial */}
        <DifferentiatorSection />

        {/* Section 10: Materiais Complementares */}
        <ComplementaryMaterialsSection />

        {/* Section 11: Oferta */}
        <OfferSection config={config} />

        {/* Section 12: Garantia */}
        <GuaranteeSection config={config} />

        {/* Section 13: FAQ */}
        <FaqSection />

        {/* Section 14: CTA Final */}
        <FinalCtaSection config={config} />
      </main>

      {/* Footer & Legal Modals */}
      <Footer config={config} />

      {/* Sticky Mobile Floating CTA */}
      <FloatingMobileBar config={config} />

      {/* Admin Quick Config Modal */}
      <ConfigPanelModal
        config={config}
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onSave={handleSaveConfig}
        onReset={handleResetConfig}
      />
    </div>
  );
}
