import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { PageTransition } from '../components/PageTransition';
import { BackToPortfolio } from '../components/BackToPortfolio';

export const HowIWorkPage: React.FC<{currentLang: Language}> = ({currentLang}) => (
  <PageTransition>
    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 space-y-3">
      <BackToPortfolio currentLang={currentLang}/>
      <header className="border-b border-[#C7A35A]/25 pb-3">
        <p className="font-mono text-xs tracking-widest text-[#C7A35A]">METHODS · BUSINESS OPERATIONS · DIGITAL TRANSFORMATION</p>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#F4F1EA]">How I Work <span className="italic text-[#C7A35A]">· Enterprise Transformation</span></h1>
      </header>
      <section aria-labelledby="how-i-work-heading" className="relative z-10 rounded-2xl border border-[#C7A35A]/30 bg-gradient-to-br from-[#101714] to-[#063D2F]/30 p-4 sm:p-5">
          <p className="text-[11px] font-mono font-semibold tracking-[.22em] text-[#C7A35A]">HOW I WORK</p>
          <h2 id="how-i-work-heading" className="mt-2 font-serif text-3xl sm:text-4xl text-[#F4F1EA]">From Complexity to <span className="italic text-[#C7A35A]">Impact.</span></h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#B9C4BD]">{currentLang==='de'?'Mein Arbeitsprinzip verbindet wissenschaftliche Evidenz, Nutzerbedürfnisse, wirtschaftliche Verantwortung und Technologie. Ergebnisse werden überprüft, nicht vorausgesetzt.':currentLang==='pl'?'Łączę dowody naukowe, potrzeby użytkowników, odpowiedzialność biznesową i technologię. Wyniki weryfikuję, zamiast je zakładać.':'My approach connects scientific evidence, user needs, commercial responsibility and technology. Outcomes are tested, not assumed.'}</p>
          <ol className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {[
              {title:'Discover',de:'Problem und Nutzer verstehen',en:'Understand the problem and users',pl:'Zrozumieć problem i użytkowników',method:'Interviews · Discovery',output:['Problem Statement','Problem statement','Opis problemu']},
              {title:'Analyze',de:'Daten, Prozesse und Risiken untersuchen',en:'Examine data, processes and risks',pl:'Analizować dane, procesy i ryzyka',method:'Evidence · Process Mapping',output:['Evidenz & Prozessbild','Evidence & process map','Dowody i mapa procesu']},
              {title:'Decide',de:'Optionen und Nutzen abwägen',en:'Compare options and value',pl:'Porównać opcje i wartość',method:'Prioritization · Trade-offs',output:['Roadmap & Entscheidung','Roadmap & decision','Roadmapa i decyzja']},
              {title:'Build',de:'Kleine, testbare Lösungen entwickeln',en:'Build small, testable solutions',pl:'Tworzyć małe, testowalne rozwiązania',method:'MVP · Agile · AI',output:['Prototyp','Prototype','Prototyp']},
              {title:'Validate',de:'Hypothesen prüfen und iterieren',en:'Test hypotheses and iterate',pl:'Testować hipotezy i iterować',method:'User Testing · KPIs',output:['Lernen & nächste Entscheidung','Learning & next decision','Wnioski i następna decyzja']}
            ].map((step,i)=><li key={step.title} className="min-w-0 flex flex-col gap-2 rounded-xl border border-[#C7A35A]/25 bg-[#080A09] p-4">
              <span className="flex items-center justify-between text-xs font-mono text-[#C7A35A]"><span>0{i+1}</span><ArrowRight className="h-4 w-4" aria-hidden="true"/></span>
              <h3 className="font-serif text-xl text-[#F4F1EA]">{step.title}</h3>
              <p className="text-sm leading-relaxed text-[#B9C4BD]">{step[currentLang]}</p>
              <p className="mt-auto text-[11px] text-[#C7A35A]">{step.method}</p>
              <p className="border-t border-[#C7A35A]/20 pt-2 text-xs text-[#F4F1EA]">{step.output[currentLang==='de'?0:currentLang==='en'?1:2]}</p>
            </li>)}
          </ol>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#C7A35A]/20 pt-4">
            <p className="text-xs text-[#B9C4BD]">{currentLang==='de'?'↻ Neue Erkenntnisse führen zurück zur Discovery.':currentLang==='pl'?'↻ Nowe wnioski prowadzą z powrotem do Discovery.':'↻ New evidence feeds back into discovery.'}</p>
            <Link to="/projects" className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#C7A35A] hover:underline">{currentLang==='de'?'Methodik in meinen Projekten entdecken':currentLang==='pl'?'Zobacz metodę w moich projektach':'Explore the approach in my projects'}<ArrowRight className="h-4 w-4" aria-hidden="true"/></Link>
          </div>
        </section>
      <section id="skills-evidence" className="rounded-xl border border-[#C7A35A]/30 bg-[#101412] p-4">
        <p className="text-[10px] font-mono uppercase tracking-widest text-[#C7A35A]">Skills in action · Portfolio evidence</p>
        <h2 className="mt-1 font-serif text-2xl text-[#F4F1EA]">{currentLang==='de'?'Kompetenzen. Angewandt.':currentLang==='pl'?'Kompetencje w praktyce.':'Skills. Applied.'}</h2>
        <p className="mt-1 text-xs text-[#B9C4BD]">{currentLang==='de'?'Von der Fähigkeit direkt zur passenden Fallstudie. Entwicklungsstand und Validierungsgrenzen bleiben transparent.':currentLang==='pl'?'Od kompetencji do odpowiedniego studium przypadku. Etap rozwoju i granice walidacji pozostają przejrzyste.':'From a capability directly to the relevant case study, with transparent maturity and validation limits.'}</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {title:'Product Discovery & Strategy',desc:['Problemverständnis, Hypothesen und Priorisierung','Problem discovery, hypotheses and prioritization','Problemy, hipotezy i priorytety'],links:[['ResourceLoop AI','/projects#resourceloop'],['ASPM AI','/projects/aspm-ai']]},
            {title:'AI Product Development',desc:['KI-gestützte Entscheidungshilfe und Datenqualität','AI-assisted decision support and data quality','Wsparcie decyzji przez AI i jakość danych'],links:[['ResourceLoop AI','/projects#resourceloop'],['ASPM AI','/projects/aspm-ai']]},
            {title:'Enterprise ITSM & Automation',desc:['Incident Management, CMDB, SLA und regelbasierte Eskalation','Incident management, CMDB, SLA and rule-based escalation','Incydenty, CMDB, SLA i eskalacja regułowa'],links:[['ServiceNow · ISI','/projects#servicenow-isi']]},
            {title:'Sustainability & Industrial Innovation',desc:['Materialien, Kreislaufwirtschaft und Umweltkennzahlen','Materials, circular economy and environmental metrics','Materiały, gospodarka obiegu zamkniętego i wskaźniki środowiskowe'],links:[['ResourceLoop AI','/projects#resourceloop'],['eNvironix AI','/projects/environix'],['CircularTwin AI','/projects/circulartwin-ai']]},
            {title:'Roadmapping & Agile Delivery',desc:['Priorisierung, Roadmaps, Evidenz und Abgabeprozesse','Prioritization, roadmaps, evidence and submission workflows','Priorytety, roadmapy, dowody i proces oddania'],links:[['ASPM AI','/projects/aspm-ai']]},
            {title:'Business Value & Technology Fit',desc:['Wirtschaftlichkeit und bewusste Auswahl geeigneter Technologien','Business value and deliberate technology selection','Wartość biznesowa i świadomy dobór technologii'],links:[['ServiceNow · ISI','/projects#servicenow-isi'],['EcoMargin AI','/projects/ecomargin-ai'],['ResourceLoop AI','/projects#resourceloop']]}
          ].map(item=><article key={item.title} className="min-w-0 flex flex-col gap-2 rounded-lg border border-[#C7A35A]/20 bg-[#080A09] p-3"><h3 className="text-sm font-semibold text-[#F4F1EA]">{item.title}</h3><p className="text-xs leading-relaxed text-[#B9C4BD]">{item.desc[currentLang==='de'?0:currentLang==='en'?1:2]}</p><div className="mt-auto flex flex-wrap gap-1">{item.links.map(([label,to])=><Link key={to} to={to} className="inline-flex items-center gap-1 rounded border border-[#C7A35A]/30 px-2 py-1 text-[11px] text-[#C7A35A] hover:bg-[#063D2F]">{label}<ArrowRight className="h-3 w-3" aria-hidden="true"/></Link>)}</div></article>)}
        </div>
      </section>
      <details className="rounded-xl border border-[#C7A35A]/30 bg-[#101412]">
        <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-[#C7A35A]">Enterprise Transformation · SAP Signavio · ServiceNow · Change Management</summary>
        <section id="enterprise-transformation" aria-labelledby="enterprise-heading" className="relative z-10 rounded-2xl border border-[#C7A35A]/30 bg-[#101412] p-5 sm:p-8">
          <div className="space-y-3 max-w-3xl mb-6">
            <p className="font-mono text-xs font-semibold tracking-wider uppercase text-[#C7A35A]">Enterprise Transformation · Business Operations</p>
            <h2 id="enterprise-heading" className="font-serif text-2xl sm:text-3xl text-[#F4F1EA]">
              {currentLang === 'de' ? 'Prozesse verstehen. Veränderung gestalten.' : currentLang === 'pl' ? 'Rozumieć procesy. Kształtować zmiany.' : 'Understand processes. Shape change.'}
            </h2>
            <p className="text-sm leading-relaxed text-[#B9C4BD]">
              {currentLang === 'de' ? 'Meine Erfahrung in Unternehmensführung und Produktion ergänzt die methodische Weiterbildung in digitaler Transformation. Ich vertiefe, wie Geschäftsprozesse, IT-Service-Management, Mitarbeitende und Wirtschaftlichkeit bei Veränderungen zusammenwirken.' : currentLang === 'pl' ? 'Doświadczenie w prowadzeniu firmy i produkcji uzupełniam nauką metod transformacji cyfrowej. Zgłębiam powiązania między procesami biznesowymi, zarządzaniem usługami IT, pracownikami i efektywnością ekonomiczną.' : 'My business leadership and manufacturing experience complements my digital transformation training. I explore how business processes, IT service management, people and economic value interact during change.'}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {title:'ServiceNow · ITSM', status:['Lernkurs läuft','Course in progress','Kurs w toku'], body:['Grundlagen des IT-Service-Managements und eigenständige praktische ITSM-Simulation in ServiceNow; keine CSA-Zertifizierung.','IT service management fundamentals and an independent hands-on ServiceNow ITSM simulation; no CSA certification.','Podstawy ITSM i samodzielna praktyczna symulacja w ServiceNow; bez certyfikatu CSA.']},
              {title:'SAP Signavio · BPM', status:['Lernkurs abgeschlossen · ohne Zertifikat','Course completed · no certificate','Kurs ukończony · bez certyfikatu'], body:['Managing Business Processes with SAP Signavio Solutions – Vertiefung des Geschäftsprozessmanagements.','Managing Business Processes with SAP Signavio Solutions – business process management learning.','Managing Business Processes with SAP Signavio Solutions – nauka zarządzania procesami biznesowymi.']},
              {title:'Change & Business Value', status:['Selbstständige Fallübungen','Independent case exercises','Samodzielne ćwiczenia'], body:['Projektmanagement, Change Management, Management-Kommunikation sowie Wirtschaftlichkeit und ROI anhand KI-gestützter Lernfälle.','Project management, change management, management communication, business value and ROI through AI-assisted learning cases.','Zarządzanie projektami i zmianą, komunikacja menedżerska, efektywność ekonomiczna i ROI w ćwiczeniach wspieranych przez AI.']}
            ].map(item => {
              const i = currentLang === 'de' ? 0 : currentLang === 'en' ? 1 : 2;
              return <article key={item.title} className="min-w-0 rounded-xl border border-[#0F5C46]/50 bg-[#080A09] p-4 space-y-2">
                <p className="text-xs font-medium text-[#C7A35A]">{item.status[i]}</p>
                <h3 className="font-serif text-xl text-[#F4F1EA]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#B9C4BD]">{item.body[i]}</p>
              </article>;
            })}
          </div>
          <div className="mt-5 border-t border-[#C7A35A]/20 pt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C7A35A]">{currentLang === 'de' ? 'Nächster Lernschritt · geplant' : currentLang === 'pl' ? 'Następny etap nauki · planowany' : 'Next learning step · planned'}</p>
            <h3 className="font-serif text-xl text-[#F4F1EA] mt-2">ResourceLoop AI · Enterprise Integration</h3>
            <p className="text-sm leading-relaxed text-[#B9C4BD] mt-2">{currentLang === 'de' ? 'Langfristige Erweiterung von ResourceLoop AI: geplante ServiceNow- und SAP-Anbindung für fachlich freigegebene Maßnahmen, Material- und Kostendaten sowie Prozessoptimierung. Außerhalb des aktuellen IHK-MVP; keine implementierten Enterprise-Integrationen oder CSA-Zertifizierung.' : currentLang === 'pl' ? 'Długoterminowe rozszerzenie ResourceLoop AI: planowana integracja ServiceNow i SAP dla zatwierdzonych działań, danych materiałowych i kosztowych oraz optymalizacji procesów. Poza zakresem obecnego MVP IHK; bez wdrożonych integracji i certyfikatu CSA.' : 'Long-term ResourceLoop AI extension: proposed ServiceNow and SAP integrations for approved actions, material and cost data, and process optimisation. Outside the current IHK MVP; no implemented enterprise integrations or CSA certification.'}</p>
            <Link to="/certificates" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#C7A35A] hover:underline">{currentLang === 'de' ? 'Zertifikate und Lernstatus ansehen' : currentLang === 'pl' ? 'Zobacz certyfikaty i status nauki' : 'View credentials and learning status'} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
        </section>
      </details>
    </div>
  </PageTransition>
);
