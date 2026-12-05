import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Language } from '../types';
import { PROJECT_ASPM_AI_IMAGE, PROJECT_RESOURCELOOP_IMAGE } from '../data/assetRegistry';

const copy = {
  de: {
    heading:'Meine aktuellen Produkte', intro:'Zwei eigenständige Produktentwicklungen mit unterschiedlichen Zielgruppen und Zielen.',
    resource:{kind:'IHK-Abschlussprojekt · Industrial Innovation', subtitle:'Scan-to-Decision für zirkuläre Gebäudesanierung', description:'Technische, ökologische und wirtschaftliche Sanierungsoptionen nachvollziehbar vergleichen.', status:'Konzept & Demonstrator · Validierung offen', cta:'ResourceLoop AI · Fallstudie'},
    aspm:{kind:'Eigenständiges digitales Produkt', subtitle:'From Discovery to Impact', description:'KI-gestütztes Projekt- und Produktmanagement mit NACE: von Discovery und Evidenz bis Roadmap und Validierung.', status:'Technischer Release-Kandidat · 82/82 Tests · 13/13 Browser · Nutzerpilot und SaaS-Modell geplant', cta:'ASPM AI · Fallstudie'}
  },
  en: {
    heading:'My current products', intro:'Two independent product developments with different audiences and objectives.',
    resource:{kind:'IHK project · Industrial Innovation', subtitle:'Scan-to-Decision for Circular Building Renovation', description:'Compare technical, environmental and economic renovation options with traceability.', status:'Concept & demonstrator · validation pending', cta:'ResourceLoop AI · case study'},
    aspm:{kind:'Independent digital product', subtitle:'From Discovery to Impact', description:'AI-powered project and product management with NACE, connecting discovery and evidence to roadmaps and validation.', status:'Technical release candidate · 82/82 tests · 13/13 browser checks · pilot and SaaS model planned', cta:'ASPM AI · case study'}
  },
  pl: {
    heading:'Moje aktualne produkty', intro:'Dwa niezależne produkty, różne grupy docelowe i cele.',
    resource:{kind:'Projekt IHK · Industrial Innovation', subtitle:'Scan-to-Decision dla cyrkularnej renowacji budynków', description:'Przejrzyste porównanie technicznych, środowiskowych i ekonomicznych wariantów renowacji.', status:'Koncepcja i demonstrator · walidacja otwarta', cta:'ResourceLoop AI · studium przypadku'},
    aspm:{kind:'Niezależny produkt cyfrowy', subtitle:'From Discovery to Impact', description:'Zarządzanie projektami i produktami z NACE: od discovery i dowodów po roadmapy i walidację.', status:'Techniczny kandydat do wydania · 82/82 testów · 13/13 testów przeglądarkowych · planowany pilotaż i model SaaS', cta:'ASPM AI · studium przypadku'}
  }
};
export const AspmProductFeature: React.FC<{currentLang: Language}> = ({currentLang}) => {
  const t = copy[currentLang];
  const products = [
    {id:'resourceloop-product-tile', title:'ResourceLoop AI', image:PROJECT_RESOURCELOOP_IMAGE, to:'/projects#resourceloop', ...t.resource},
    {id:'aspm-ai', title:'ASPM AI ♦', image:PROJECT_ASPM_AI_IMAGE, to:'/projects/aspm-ai', ...t.aspm}
  ];
  return <section aria-labelledby="featured-products-heading" className="relative z-10 space-y-5">
    <div><p className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#C7A35A]">Product Portfolio · Featured Products</p><h2 id="featured-products-heading" className="mt-2 font-serif text-2xl sm:text-3xl text-[#F4F1EA]">{t.heading}</h2><p className="mt-2 text-sm leading-relaxed text-[#A9AEA9]">{t.intro}</p></div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
      {products.map(p=><article key={p.id} id={p.id} className="scroll-mt-24 min-w-0 flex flex-col rounded-2xl overflow-hidden border border-[#C7A35A]/40 bg-[#101412] shadow-[0_12px_35px_rgba(0,0,0,0.35)]">
        <Link to={p.to} aria-label={p.cta} className="block bg-[#080A09] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C7A35A]">
          <img src={p.image} alt={p.title + ' · Product Overview'} loading="lazy" className="block w-full aspect-[16/10] object-contain"/>
        </Link>
        <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
          <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#D6B15E]">{p.kind}</p>
          <div><h3 className="font-serif text-2xl sm:text-3xl text-[#F4F1EA]">{p.title}</h3><p className="mt-1 text-sm font-medium text-[#D6B15E]">{p.subtitle}</p></div>
          <p className="text-sm leading-relaxed text-[#D1D5DB]">{p.description}</p>
          <p className="text-xs leading-relaxed text-[#A9AEA9]">{p.status}</p>
          <Link to={p.to} className="mt-auto inline-flex min-h-[46px] items-center justify-between gap-2 rounded-lg border border-[#C7A35A]/35 bg-[#0F5C46]/50 px-4 py-3 text-xs font-semibold text-[#F4F1EA] hover:bg-[#148B78] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C7A35A]">{p.cta}<ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true"/></Link>
          {p.id==='aspm-ai' && <a href={import.meta.env.BASE_URL+'aspm-ai-demo/'} className="inline-flex min-h-[46px] items-center justify-between rounded-lg bg-[#C6A45A] px-4 py-3 text-xs font-bold text-[#101714]">{currentLang==='de'?'Case Study & Submission Cockpit (DE)':currentLang==='pl'?'Otwórz Case Study & Submission Cockpit (DE)':'Open Case Study & Submission Cockpit (DE)'}<ArrowUpRight className="h-4 w-4" aria-hidden="true"/></a>}
        </div>
      </article>)}
    </div>
  </section>;
};
