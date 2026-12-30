import { useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { DifferentialsSection } from './components/DifferentialsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PackagesSection } from './components/PackagesSection';
import { PricingSection } from './components/PricingSection';
import { QuoteModal } from './components/QuoteModal';
import { ResultsSection } from './components/ResultsSection';
import { ServicesSection } from './components/ServicesSection';
import { VideoProofSection } from './components/VideoProofSection';
import type { QuoteFormState, VehicleSize } from './data/catalog';

const STORAGE_KEY = 'top-brilho-quote-draft-v1';

const DEFAULT_QUOTE: QuoteFormState = {
  name: '',
  car: '',
  porte: 'Carro Pequeno',
  estado: 'Uso diário',
  isEvOrHybrid: false,
  services: [],
  notes: '',
};

function loadSavedQuote(): QuoteFormState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_QUOTE;
    const parsed = JSON.parse(raw) as Partial<QuoteFormState>;
    return {
      ...DEFAULT_QUOTE,
      ...parsed,
      services: Array.isArray(parsed.services) ? parsed.services : [],
    };
  } catch {
    return DEFAULT_QUOTE;
  }
}

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [formState, setFormState] = useState<QuoteFormState>(() => loadSavedQuote());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(formState));
    } catch {
      // Ignore storage errors inside restricted contexts
    }
  }, [formState]);

  const handleOpenQuote = () => {
    setQuoteOpen(true);
  };

  const handleSelectService = (serviceName: string) => {
    setFormState((prev) => ({
      ...prev,
      services: [serviceName],
    }));
    setQuoteOpen(true);
  };

  const handleSelectPriceOption = (size: VehicleSize, serviceName: string) => {
    setFormState((prev) => ({
      ...prev,
      porte: size,
      services: [serviceName],
    }));
    setQuoteOpen(true);
  };

  const handleOpenEvQuote = () => {
    setFormState((prev) => ({
      ...prev,
      isEvOrHybrid: true,
    }));
    setQuoteOpen(true);
  };

  return (
    <div className="min-h-screen text-on-surface flex flex-col relative isolate">
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-[#07090f]"
        style={{
          backgroundImage: [
            'radial-gradient(circle at 12% 18%, rgba(220, 38, 38, 0.24), transparent 46%)',
            'radial-gradient(circle at 88% 24%, rgba(37, 99, 235, 0.28), transparent 48%)',
            'radial-gradient(circle at 78% 82%, rgba(220, 38, 38, 0.18), transparent 48%)',
            'radial-gradient(circle at 18% 84%, rgba(37, 99, 235, 0.22), transparent 50%)',
            'linear-gradient(135deg, rgba(153, 27, 27, 0.22) 0%, rgba(7, 9, 15, 0.92) 50%, rgba(30, 64, 175, 0.26) 100%)',
          ].join(', '),
        }}
        aria-hidden="true"
      />
      <Header onOpenQuote={handleOpenQuote} />

      <main className="flex-1">
        <Hero onOpenQuote={handleOpenQuote} />
        <ServicesSection onSelectService={handleSelectService} />
        <ResultsSection onSelectService={handleSelectService} />
        <VideoProofSection />
        <PricingSection
          onSelectPriceOption={handleSelectPriceOption}
          onOpenQuote={handleOpenQuote}
        />
        <PackagesSection onSelectService={handleSelectService} />
        <DifferentialsSection onOpenEvQuote={handleOpenEvQuote} />
        <FaqSection />
        <ContactSection onOpenQuote={handleOpenQuote} />
      </main>

      <Footer />

      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        formState={formState}
        onChange={setFormState}
      />
    </div>
  );
}
