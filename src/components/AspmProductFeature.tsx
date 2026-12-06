import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Language } from '../types';
import { PROJECT_ASPM_AI_IMAGE, PROJECT_RESOURCELOOP_IMAGE } from '../data/assetRegistry';

const copy = {
  de: {
    heading:'Product Experience Center', intro:'Zwei eigenständige Produktentwicklungen mit unterschiedlichen Zielgruppen und Zielen.',
    resource:{kind:'IHK-Abschlussprojekt · Industrial Innovation', subtitle:'Scan-to-Decision für zirkuläre Gebäudesanierung', description:'Technische, ökologische und wirtschaftliche Sanierungsoptionen nachvollziehbar vergleichen.', status:'Konzept & Demonstrator · Validierung offen', cta:'ResourceLoop AI · Fallstudie'},
    aspm:{kind:'Eigenständiges digitales Produkt', subtitle:'From Discovery to Impact', description:'KI-gestütztes Projekt- und Produktmanagement mit NACE: von Discovery und Evidenz bis Roadmap und Validierung.', status:'Gehosteter Release-Kandidat · separate öffentliche Demo · Pilot geplant', cta:'ASPM AI · Fallstudie'}
  },
  en: {
    heading:'Product Experience Center', intro:'Two independent product developments with different audiences and objectives.',
    resource:{kind:'IHK project · Industrial Innovation', subtitle:'Scan-to-Decision for Circular Building Renovation', description:'Compare technical, environmental and economic renovation options with traceability.', status:'Concept & demonstrator · validation pending', cta:'ResourceLoop AI · case study'},
    aspm:{kind:'Independent digital product', subtitle:'From Discovery to Impact', description:'AI-powered project and product management with NACE, connecting discovery and evidence to roadmaps and validation.', status:'Hosted release candidate · separate public demo · planned pilot', cta:'ASPM AI · case study'}
  },
  pl: {
    heading:'Product Experience Center', intro:'Dwa niezależne produkty, różne grupy docelowe i cele.',
    resource:{kind:'Projekt IHK · Industrial Innovation', subtitle:'Scan-to-Decision dla cyrkularnej renowacji budynków', description:'Przejrzyste porównanie technicznych, środowiskowych i ekonomicznych wariantów renowacji.', status:'Koncepcja i demonstrator · walidacja otwarta', cta:'ResourceLoop AI · studium przypadku'},
    aspm:{kind:'Niezależny produkt cyfrowy', subtitle:'From Discovery to Impact', description:'Zarządzanie projektami i produktami z NACE: od discovery i dowodów po roadmapy i walidację.', status:'Hostowana wersja testowa · osobne publiczne demo · planowany pilotaż', cta:'ASPM AI · studium przypadku'}
  }
};
export const AspmProductFeature: React.FC<{currentLang: Language}> = ({currentLang}) => {
  const t = copy[currentLang];
  const experience = {
    de: { audience:'Für wen?', workflow:'Entscheidungsweg', evidence:'Entwicklungsstand', resource:{ audience:'Fachplanung, Sanierungsprojektleitung und Bestandsmanagement', steps:['Gebäude & Bauteil','Material & Datenqualität','Variantenvergleich'], proof:'Demonstrator; fachliche Validierung und Nutzertests offen.'}, aspm:{audience:'Product Manager, Projektteams und Weiterbildungsteilnehmende', steps:['Discovery & Evidenz','Priorisierung & Roadmap','Validierung & Abgabe'], proof:'Öffentliche regelbasierte Fallstudien-Demo; keine Live-KI im Demo-Cockpit. Nutzerpilot offen.'}},
    en: { audience:'Who is it for?', workflow:'Decision journey', evidence:'Development status', resource:{audience:'Building planners, renovation project leads and asset managers', steps:['Building & component','Material & data quality','Option comparison'], proof:'Demonstrator; expert validation and user testing pending.'}, aspm:{audience:'Product managers, project teams and learners', steps:['Discovery & evidence','Prioritization & roadmap','Validation & submission'], proof:'Public rule-based case study demo; no live AI in the demo cockpit. User pilot pending.'}},
    pl: { audience:'Dla kogo?', workflow:'Ścieżka decyzji', evidence:'Etap rozwoju', resource:{audience:'Projektanci, kierownicy renowacji i zarządcy budynków',steps:['Budynek i element','Materiał i jakość danych','Porównanie wariantów'],proof:'Demonstrator; walidacja ekspercka i testy użytkowników przed nami.'},aspm:{audience:'Product managerowie, zespoły projektowe i uczestnicy szkoleń',steps:['Discovery i dowody','Priorytety i roadmapa','Walidacja i oddanie projektu'],proof:'Publiczne demo oparte na regułach, bez AI na żywo. Pilotaż przed nami.'}}
  }[currentLang];
  const products = [
    {id:'resourceloop-product-tile', title:'ResourceLoop AI', image:PROJECT_RESOURCELOOP_IMAGE, to:'/projects#resourceloop', ...t.resource, experience:experience.resource},
    {id:'aspm-ai', title:'ASPM AI ♦', image:PROJECT_ASPM_AI_IMAGE, to:'/projects/aspm-ai', ...t.aspm, experience:experience.aspm}
  ];
  return <section aria-labelledby="featured-products-heading" className="relative z-10 space-y-3">
    <div><p className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#C7A35A]">Product Portfolio · Featured Products</p><h2 id="featured-products-heading" className="mt-1 font-serif text-xl sm:text-2xl text-[#F4F1EA]">{t.heading}</h2><p className="mt-1 text-xs leading-relaxed text-[#A9AEA9]">{t.intro}</p></div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-stretch">
      {products.map(p=><article key={p.id} id={p.id} className="scroll-mt-24 min-w-0 flex flex-col rounded-2xl overflow-hidden border border-[#C7A35A]/40 bg-[#101412] shadow-[0_12px_35px_rgba(0,0,0,0.35)]">
        <Link to={p.to} aria-label={p.cta} className="block bg-[#080A09] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C7A35A]">
          <img src={p.image} alt={p.title + ' · Product Overview'} loading="lazy" className="block w-full h-32 sm:h-36 object-contain"/>
        </Link>
        <div className="flex flex-1 flex-col gap-2 p-3">
          <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#D6B15E]">{p.kind}</p>
          <div><h3 className="font-serif text-lg sm:text-xl text-[#F4F1EA]">{p.title}</h3><p className="mt-1 text-sm font-medium text-[#D6B15E]">{p.subtitle}</p></div>
          <p className="text-sm leading-relaxed text-[#D1D5DB]">{p.description}</p>
          <details className="border-y border-[#C7A35A]/20 py-2 space-y-2"><summary className="cursor-pointer text-xs text-[#D6B15E]">{experience.workflow} · {experience.audience}</summary>
            <div><p className="text-[10px] font-mono uppercase tracking-wider text-[#D6B15E]">{experience.audience}</p><p className="mt-1 text-xs leading-relaxed text-[#D1D5DB]">{p.experience.audience}</p></div>
            <div><p className="text-[10px] font-mono uppercase tracking-wider text-[#D6B15E]">{experience.workflow}</p><ol className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2">{p.experience.steps.map((step,i)=><li key={step} className="rounded-lg border border-[#C7A35A]/25 bg-[#063D2F]/35 p-2 text-xs leading-snug text-[#F4F1EA]"><span className="block text-[#D6B15E] font-mono text-[10px] mb-1">0{i+1}</span>{step}</li>)}</ol></div>
          </details>
          <div className="rounded-lg bg-[#080A09] p-2 space-y-1"><p className="text-[10px] font-mono uppercase tracking-wider text-[#D6B15E]">{experience.evidence}</p><p className="text-xs font-medium leading-relaxed text-[#F4F1EA]">{p.status}</p><p className="text-xs leading-relaxed text-[#A9AEA9]">{p.experience.proof}</p></div>
          <Link to={p.to} className="mt-auto inline-flex min-h-[36px] items-center justify-between gap-2 rounded-lg border border-[#C7A35A]/35 bg-[#0F5C46]/50 px-3 py-2 text-xs font-semibold text-[#F4F1EA] hover:bg-[#148B78] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C7A35A]">{p.cta}<ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true"/></Link>
          {p.id==='aspm-ai' && <a href="https://aspm-ai.onrender.com/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[36px] items-center justify-between rounded-lg border border-[#C6A45A] bg-[#063D2F] px-3 py-2 text-xs font-bold text-[#F4F1EA]">{currentLang==='de'?'ASPM AI · Vollprodukt öffnen':currentLang==='pl'?'ASPM AI · Otwórz pełną aplikację':'ASPM AI · Open full product'}<ArrowUpRight className="h-4 w-4" aria-hidden="true"/></a>}
          {p.id==='aspm-ai' && <a href={import.meta.env.BASE_URL+'aspm-ai-demo/'} className="inline-flex min-h-[36px] items-center justify-between rounded-lg bg-[#C6A45A] px-3 py-2 text-xs font-bold text-[#101714]">{currentLang==='de'?'Interaktive Demo · Submission Cockpit (DE)':currentLang==='pl'?'Otwórz Case Study & Submission Cockpit (DE)':'Open Case Study & Submission Cockpit (DE)'}<ArrowUpRight className="h-4 w-4" aria-hidden="true"/></a>}
        </div>
      </article>)}
    </div>
  </section>;
};
