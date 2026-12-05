import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Language } from '../types';
import { PROJECT_ASPM_AI_IMAGE } from '../data/assetRegistry';

const copy = {
  de: { eyebrow:'Eigenständiges digitales Produkt', title:'KI-gestütztes Projekt- & Produktmanagement', desc:'ASPM AI verbindet Research, Projektplanung, Priorisierung, Roadmaps und nachvollziehbare Ergebnisse. NACE analysiert den Projektstand und empfiehlt konkrete nächste Schritte.', stage:'Technischer Release-Kandidat · 04.12.2026', pilot:'Nutzerpilot und Marktvalidierung geplant', business:'SaaS-Geschäftsmodell als Hypothese', cta:'ASPM AI · eigene Fallstudie ansehen', tests:'Automatisierte Tests', browser:'Browserprüfungen', note:'Unabhängige Produktentwicklung – kein Teil des IHK-Projekts ResourceLoop AI. Noch keine öffentliche Live-App oder bestätigte Marktergebnisse.' },
  en: { eyebrow:'Independent digital product', title:'AI-powered project & product management', desc:'ASPM AI connects research, planning, prioritisation, roadmaps and documented outcomes. NACE analyses project status and recommends next actions.', stage:'Technical release candidate · 4 December 2026', pilot:'User pilot and market validation planned', business:'Potential SaaS business model', cta:'ASPM AI · explore dedicated case study', tests:'Automated tests', browser:'Browser checks', note:'Independent product development, not part of the ResourceLoop AI IHK project. No public live app or confirmed market outcomes yet.' },
  pl: { eyebrow:'Niezależny produkt cyfrowy', title:'Zarządzanie projektami i produktami z AI', desc:'ASPM AI łączy badania, planowanie, priorytetyzację, roadmapy i dokumentację wyników. NACE analizuje stan projektu i proponuje kolejne działania.', stage:'Techniczny kandydat do wydania · 4.12.2026', pilot:'Planowany pilotaż i walidacja rynkowa', business:'Potencjalny model biznesowy SaaS', cta:'ASPM AI · osobne studium przypadku', tests:'Testy automatyczne', browser:'Testy przeglądarkowe', note:'Niezależny produkt, nie jest częścią projektu IHK ResourceLoop AI. Brak publicznej aplikacji i potwierdzonych wyników rynkowych.' }
};

export const AspmProductFeature: React.FC<{currentLang: Language}> = ({currentLang}) => {
  const t = copy[currentLang];
  return <section id="aspm-ai" aria-labelledby="aspm-product-heading" className="scroll-mt-24 relative z-10 rounded-2xl border border-[#C7A35A]/50 bg-gradient-to-br from-[#101714] via-[#101412] to-[#063D2F]/40 p-5 sm:p-8 shadow-[0_12px_35px_rgba(0,0,0,0.35)]">
    <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8">
      <div className="lg:col-span-7 min-w-0 space-y-4">
        <p className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#D6B15E]">{t.eyebrow}</p>
        <div><h2 id="aspm-product-heading" className="font-serif text-3xl sm:text-4xl text-[#F4F1EA]">ASPM AI <span className="text-[#C7A35A]" aria-hidden="true">♦</span></h2><p className="mt-1 text-sm font-medium text-[#D6B15E]">Powered by NACE · From Research to Decision</p></div>
        <h3 className="text-lg font-medium text-[#F4F1EA]">{t.title}</h3>
        <p className="text-sm leading-relaxed text-[#D1D5DB]">{t.desc}</p>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[#0F5C46]/60 bg-[#080A09]/75 p-3"><strong className="block text-2xl font-mono text-[#D6B15E]">81/81</strong><span className="text-xs text-[#D1D5DB]">{t.tests}</span></div>
          <div className="rounded-xl border border-[#0F5C46]/60 bg-[#080A09]/75 p-3"><strong className="block text-2xl font-mono text-[#D6B15E]">12/12</strong><span className="text-xs text-[#D1D5DB]">{t.browser}</span></div>
        </div>
        <p className="text-xs text-[#A9AEA9]">{t.stage}</p>
        <div className="flex flex-wrap gap-2">{[t.pilot,t.business].map(item=><span key={item} className="rounded-lg border border-[#C7A35A]/30 px-3 py-1.5 text-xs text-[#EAD8B1]">{item}</span>)}</div>
        <p className="text-xs leading-relaxed text-[#A9AEA9]">{t.note}</p>
        <Link to="/projects/aspm-ai" className="inline-flex min-h-[46px] max-w-full items-center gap-2 rounded-full bg-[#0F5C46] px-5 py-3 text-xs font-semibold text-[#F4F1EA] hover:bg-[#148B78] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C7A35A]">{t.cta}<ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true"/></Link>
      </div>
      <Link to="/projects/aspm-ai" aria-label={t.cta} className="lg:col-span-5 min-w-0 rounded-xl overflow-hidden border border-[#C7A35A]/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C7A35A]">
        <img src={PROJECT_ASPM_AI_IMAGE} alt="ASPM AI — Powered by NACE · Product Overview" width="1200" height="760" loading="lazy" className="block w-full h-auto"/>
      </Link>
    </div>
  </section>;
};
