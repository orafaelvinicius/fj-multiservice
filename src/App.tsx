import { useEffect, useState } from 'react';
import company from './config/company.json';
import { ContactSection } from './components/ContactSection';
import { CoverageAndHours } from './components/CoverageAndHours';
import { Differentials } from './components/Differentials';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { ServicesSection } from './components/ServicesSection';
import { sanitizeDigits } from './lib/whatsapp';

export function App() {
  const [selectedService, setSelectedService] = useState<'Refrigeração' | 'Elétrica'>('Refrigeração');

  useEffect(() => {
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'HomeAndConstructionBusiness',
      name: `${company.brandName} — ${company.legalSubtitle}`,
      description: company.tagline,
      url: company.site.baseUrl,
      telephone: `+${sanitizeDigits(company.contact.whatsappDigits)}`,
      email: company.contact.email,
      image: `${company.site.baseUrl}/images/hero-bg.png`,
      logo: `${company.site.baseUrl}/images/logo-fj.png`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: company.location.city,
        addressRegion: company.location.state,
        addressCountry: 'BR',
      },
      areaServed: [
        company.location.serviceAreaSummary,
        ...company.location.neighborhoods,
        ...company.location.industrialAreas,
      ],
      sameAs: [company.contact.instagramUrl],
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'fj-local-business-jsonld';
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <ServicesSection onSelectService={setSelectedService} />
        <Differentials />
        <HowItWorks />
        <CoverageAndHours />
        <FaqSection />
        <ContactSection selectedService={selectedService} />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
