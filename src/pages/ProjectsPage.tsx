import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Sparkles, Layers, ShieldCheck, Compass, Info, CheckCircle2, Eye, X } from 'lucide-react';
import { Language, MediaAssets, ProjectData } from '../types';
import { getProjectUrl, getProjectActionLabel } from '../data/mediaConfig';
import { PROJECTS } from '../data/portfolioData';
import { getProjectPath } from '../utils/projectRoutes';
import { getLockedAsset, PROJECT_CIRCULAR_AI_IMAGE, PROJECT_RESOURCELOOP_IMAGE, PROJECT_ASPM_AI_IMAGE } from '../data/assetRegistry';
import { PageTransition } from '../components/PageTransition';
import { BackToPortfolio } from '../components/BackToPortfolio';

interface ProjectsPageProps {
  currentLang: Language;
  mediaAssets: MediaAssets;
  onUploadMedia?: (key: string) => void;
  onEditProjectLink?: (project: ProjectData) => void;
  isReadOnly?: boolean;
}

type ProjectFilter = 'all' | 'prototype' | 'concept';

// Optional ISI artwork: the existing vector preview remains available until the image is added.
const isiArtwork = import.meta.glob<string>(['../assets/images/Industrielle Serviceintelligenz Workflow.png', '../assets/images/isi_workflow.webp'], { eager: true, query: '?url', import: 'default' });
const isiWorkflowImage = isiArtwork['../assets/images/Industrielle Serviceintelligenz Workflow.png'] || isiArtwork['../assets/images/isi_workflow.webp'] || '';

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  currentLang,
  mediaAssets,
  isReadOnly = false,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<ProjectFilter>('all');
  const {hash,key:locationKey}=useLocation();
  const [resourceDetailsOpen,setResourceDetailsOpen]=useState(hash==='#resourceloop');
  const [resourceLoopExpanded, setResourceLoopExpanded] = useState<boolean>(false);
  const [selectedModalImage, setSelectedModalImage] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    if (!['#resourceloop','#aspm-ai','#servicenow-isi'].includes(hash)) return;
    if(hash==='#resourceloop') setResourceDetailsOpen(true);
    if(hash==='#servicenow-isi'){const panel=document.getElementById('servicenow-isi');if(panel instanceof HTMLDetailsElement)panel.open=true;}
    const timer=window.setTimeout(()=>document.getElementById(hash.slice(1))?.scrollIntoView({block:'start'}),120);
    return ()=>window.clearTimeout(timer);
  }, [hash,locationKey]);
  // Selected work projects (excluding personal book which has dedicated /book route)
  const priorityIds = ['gain', 'environix', 'circulartwin-ai', 'ecomargin-ai', 'ai-building-concept'];
  const priorityRank = (id: string) => { const index = priorityIds.indexOf(id); return index < 0 ? priorityIds.length : index; };
  const caseStudies = PROJECTS.filter((p) => p.id !== 'du-bist-nicht-zu-viel' && p.id !== 'aspm-ai').sort((a, b) => priorityRank(a.id) - priorityRank(b.id));

  // Classification helper to clearly distinguish concept work, prototypes, and implemented solutions
  const getProjectStage = (id: string): { type: 'prototype' | 'concept'; label: { de: string; en: string; pl: string }; color: string } => {
    switch (id) {
      case 'aspm-ai':
        return {
          type: 'prototype',
          label: { de: 'Technischer Release-Kandidat', en: 'Technical Release Candidate', pl: 'Techniczny kandydat do wydania' },
          color: 'text-[#10B981] border-[#10B981]/40 bg-[#063F35]/30',
        };
      case 'environix':
        return {
          type: 'prototype',
          label: {
            de: 'Interaktive Demo · Konzept',
            en: 'Interactive Demo · Concept',
            pl: 'Interaktywne demo · Koncepcja',
          },
          color: 'text-[#10B981] border-[#10B981]/40 bg-[#063F35]/30',
        };
      case 'gain':
        return {type:'prototype',label:{de:'LIVE · V2.0',en:'LIVE · V2.0',pl:'LIVE · V2.0'},color:'text-[#10B981] border-[#10B981]/40 bg-[#063F35]/30'};
      case 'dine-ease':
        return {type:'prototype',label:{de:'Web-App',en:'Web app',pl:'Aplikacja webowa'},color:'text-[#D6B15E] border-[#D6B15E]/40 bg-[#141A16]'};
      case 'street-life':
      case 'ai-building-concept':
        return {
          type: 'prototype',
          label: {
            de: 'Interaktiver Prototyp',
            en: 'Interactive Prototype',
            pl: 'Interaktywny prototyp',
          },
          color: 'text-[#D6B15E] border-[#D6B15E]/40 bg-[#141A16]',
        };
      default:
        return {
          type: 'concept',
          label: {
            de: 'Konzeptstudie & Spezifikation',
            en: 'Concept Study & Spec',
            pl: 'Studium koncepcyjne i specyfikacja',
          },
          color: 'text-[#C7A35A] border-[#C7A35A]/35 bg-[#101412]',
        };
    }
  };

  const filteredProjects = caseStudies.filter((p) => {
    if (selectedFilter === 'all') return true;
    const stage = getProjectStage(p.id);
    return stage.type === selectedFilter;
  });

  return (
    <PageTransition>
      <div className="relative w-full flex-grow px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-4 sm:py-5 space-y-3 sm:space-y-4">
        {/* Subtle Ambient Background Accent */}
        <div className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 h-96 w-[700px] rounded-full bg-[#0F5C46]/15 blur-[160px]" />

        {/* Top Back to Portfolio */}
        <div className="relative z-10 mb-2 sm:mb-4">
          <BackToPortfolio currentLang={currentLang} />
        </div>

        {/* Recruiter-facing portfolio introduction */}
        <header className="relative z-10 rounded-xl border border-[#C7A35A]/25 bg-gradient-to-br from-[#101714] via-[#101412] to-[#063D2F]/40 p-4 sm:p-5">
          <p className="text-[10px] font-mono tracking-[0.2em] text-[#C7A35A] uppercase">Selected Work · Product Management · Digital Transformation</p>
          <h1 className="mt-2 font-serif text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[#F4F1EA]">Turning complex problems into <span className="italic text-[#C7A35A]">intelligent products.</span></h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#D1D5DB]">{currentLang==='de'?'Ich verbinde naturwissenschaftliche Expertise, Industrieerfahrung und Produktmanagement: vom Verständnis komplexer Probleme über fundierte Technologieentscheidungen bis zum testbaren Prototyp. KI dort, wo sie Mehrwert schafft – klare Automatisierung dort, wo Regeln genügen.':currentLang==='pl'?'Łączę wiedzę naukową, doświadczenie przemysłowe i zarządzanie produktami: od zrozumienia złożonych problemów przez dobór technologii aż do testowalnego prototypu. AI tam, gdzie daje wartość, a automatyzacja tam, gdzie wystarczą reguły.':'I combine scientific expertise, industrial experience and product management: from understanding complex problems to choosing the right technology and building testable prototypes. AI where it adds value; deterministic automation where rules are enough.'}</p>
          <div className="mt-3 grid grid-cols-3 gap-2 text-[10px] sm:text-xs">
            {['Discover the problem','Design the right solution','Build & validate'].map((step,i)=><div key={step} className="rounded-md border border-[#C7A35A]/20 bg-[#080A09]/60 px-2 py-2 text-[#F4F1EA]"><span className="mr-1 font-mono text-[#C7A35A]">0{i+1}</span>{step}</div>)}
          </div>
        </header>

        {/* Two equal, independent product tiles; ResourceLoop details follow separately. */}
        <nav aria-label={currentLang==='de'?'Projektnavigation':currentLang==='pl'?'Nawigacja projektów':'Project navigation'} className="relative z-20 flex flex-wrap items-center gap-2 rounded-xl border border-[#C7A35A]/25 bg-[#101412] p-2 text-xs">
          <button type="button" onClick={()=>{setResourceDetailsOpen(true);requestAnimationFrame(()=>document.getElementById('resourceloop')?.scrollIntoView({block:'start'}));}} className="rounded-full border border-[#C7A35A]/40 px-3 py-2 text-[#C7A35A] hover:bg-[#0F5C46]">ResourceLoop AI</button>
          <Link to="/projects/aspm-ai" className="rounded-full border border-[#C7A35A]/40 px-3 py-2 text-[#C7A35A] hover:bg-[#0F5C46]">ASPM AI ♦</Link>
          <a href="#servicenow-isi" onClick={e=>{e.preventDefault();const panel=document.getElementById('servicenow-isi');if(panel instanceof HTMLDetailsElement)panel.open=true;panel?.scrollIntoView({block:'start'});}} className="rounded-full border border-[#C7A35A]/40 px-3 py-2 text-[#C7A35A] hover:bg-[#0F5C46]">ServiceNow · ISI</a>
          {caseStudies.map(p=><Link key={p.id} to={getProjectPath(p)} className="rounded-full border border-[#0F5C46]/50 px-3 py-2 text-[#F4F1EA] hover:border-[#C7A35A]">{p.name}</Link>)}
        </nav>
        <h2 className="relative z-10 font-serif text-2xl text-[#F4F1EA]">{currentLang === 'de' ? 'Projekte' : currentLang === 'pl' ? 'Projekty' : 'Projects'}</h2>
        {/* ============================================================ */}
        {/* FILTER BAR: Distinguish demonstrated prototypes from concepts; no production deployments claimed */}
        {/* ============================================================ */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#C7A35A]/15">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-[#A9AEA9] uppercase tracking-wider hidden sm:inline">
              {currentLang === 'de' ? 'Filter nach Reifegrad:' : currentLang === 'pl' ? 'Filtruj wg statusu:' : 'Filter by maturity:'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedFilter('all')}
              className={`rounded-full px-3.5 py-1.5 font-sans text-xs font-medium transition-all ${
                selectedFilter === 'all'
                  ? 'bg-[#0F5C46] text-[#F4F1EA] border border-[#C7A35A]/60 shadow-sm'
                  : 'bg-[#101412] text-[#A9AEA9] border border-[#0F5C46]/30 hover:text-[#F4F1EA]'
              }`}
            >
              {currentLang === 'de' ? 'Alle Projekte' : currentLang === 'pl' ? 'Wszystkie projekty' : 'All projects'} ({caseStudies.length + 3})
            </button>
            <button
              type="button"
              onClick={() => setSelectedFilter('prototype')}
              className={`rounded-full px-3.5 py-1.5 font-sans text-xs font-medium transition-all ${
                selectedFilter === 'prototype'
                  ? 'bg-[#0F5C46] text-[#F4F1EA] border border-[#D6B15E] shadow-sm'
                  : 'bg-[#101412] text-[#A9AEA9] border border-[#0F5C46]/30 hover:text-[#D6B15E]'
              }`}
            >
              ● {currentLang === 'de' ? 'Interaktive Prototypen' : currentLang === 'pl' ? 'Prototypy interaktywne' : 'Interactive Prototypes'}
            </button>
            <button
              type="button"
              onClick={() => setSelectedFilter('concept')}
              className={`rounded-full px-3.5 py-1.5 font-sans text-xs font-medium transition-all ${
                selectedFilter === 'concept'
                  ? 'bg-[#0F5C46] text-[#F4F1EA] border border-[#C7A35A] shadow-sm'
                  : 'bg-[#101412] text-[#A9AEA9] border border-[#0F5C46]/30 hover:text-[#C7A35A]'
              }`}
            >
              ● {currentLang === 'de' ? 'Konzeptstudien' : currentLang === 'pl' ? 'Koncepcje i specyfikacje' : 'Concept Studies'}
            </button>
          </div>
        </div>

        <div className="relative z-10 space-y-3">
          {(()=>{const products=[
            ...(selectedFilter !== 'concept' ? [
              {id:'resource-feature',name:'ResourceLoop AI',subtitle:'Circular Renovation · Scan-to-Decision',category:'IHK · Industrial Innovation',image:PROJECT_RESOURCELOOP_IMAGE,description:currentLang==='de'?'Ressourcen erhalten: Bauteile scannen und Sanierungsvarianten fundiert vergleichen.':currentLang==='pl'?'Porównanie cyrkularnych wariantów renowacji.':'From component scan to traceable renovation decisions.',status:currentLang==='de'?'Demonstrator · Validierung offen':'Demonstrator · Validation pending',to:'/projects#resourceloop',tags:['Circular Economy','AI','Decision Support'],productUrl:'',action:''},
              {id:'aspm-feature',name:'ASPM AI',subtitle:'From Discovery to Impact',category:'AI Product & Project Management',image:PROJECT_ASPM_AI_IMAGE,description:currentLang==='de'?'Research, Evidenz, Priorisierung und Delivery zu nachvollziehbaren Produktentscheidungen verbinden.':currentLang==='pl'?'Discovery, dowody, priorytety i roadmapa z NACE.':'Connect research and evidence to prioritized roadmaps and documented outcomes.',status:currentLang==='de'?'Release-Kandidat · Pilot offen':'Release candidate · Pilot pending',to:'/projects/aspm-ai',tags:['AI','Roadmap','Product Management'],productUrl:'https://aspm-ai.onrender.com/',action:'Open product ↗'},
              {id:'isi-feature',name:'ServiceNow · ISI',subtitle:'Industrial Service Intelligence',category:'Enterprise Transformation',image:isiWorkflowImage,description:currentLang==='de'?'Kritische IT-Störungen mit nachvollziehbaren Regeln und automatisierten Eskalationen steuern.':currentLang==='pl'?'Przemysłowa symulacja ITSM: reguły zamiast AI.':'Manage critical IT incidents with traceable rules and automated escalation.',status:'Hands-on PDI simulation',to:'/projects#servicenow-isi',tags:['ITSM','CMDB','SLA'],productUrl:'',action:''}
            ] : []),
            ...filteredProjects.map(p=>({id:p.id,name:p.name,subtitle:p.subtitle,category:p.category||'Case study',image:mediaAssets[p.mediaKey as keyof MediaAssets]||getLockedAsset(p.mediaKey),description:p.id==='gain'&&currentLang==='de'?'Weniger Auswahlstress: Filmwürfel, Swipe und gemeinsames Film-Matching.':p.description[currentLang]||p.description.de,status:getProjectStage(p.id).label[currentLang],to:getProjectPath(p),tags:p.tags.slice(0,3),productUrl:['gain','dine-ease','street-life','ai-building-concept','environix','circulartwin-ai'].includes(p.id)?getProjectUrl(p.id,mediaAssets,p):'',action:getProjectActionLabel(p.id,currentLang)+' ↗'}))
          ];
            const featured=products.filter(p=>p.id.endsWith('-feature'));
            const others=products.filter(p=>!p.id.endsWith('-feature'));
            return <><div className="flex items-center justify-between gap-2 border-b border-[#C7A35A]/25 pb-2"><h2 className="font-serif text-lg text-[#F4F1EA]">Product Gallery</h2><p className="text-xs text-[#D1D5D1]"><strong className="font-serif text-xl text-[#C7A35A]">{products.length}</strong> / {caseStudies.length+3} {currentLang==='de'?'Projekte':currentLang==='pl'?'projektów':'projects'}</p></div>
            {[{title:'Featured Products',items:featured,featured:true},{title:'Digital Products & Innovation Lab',items:others,featured:false}].filter(section=>section.items.length).map(section=><section key={section.title} className="space-y-2"><h3 className="text-[11px] uppercase tracking-widest text-[#C7A35A]">{section.title}</h3><div className={section.featured?'grid grid-cols-1 sm:grid-cols-3 gap-2':'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-4 gap-2'}>
            {section.items.map(p=><article key={p.id} className="min-w-0 flex flex-col rounded-lg border border-[#C7A35A]/30 bg-[#101412] p-2 gap-1 transition-colors hover:border-[#C7A35A]/80 focus-within:border-[#C7A35A]/80">
            <Link to={p.to} onClick={()=>{if(p.id==='resource-feature')setResourceDetailsOpen(true);if(p.id==='isi-feature'){const panel=document.getElementById('servicenow-isi');if(panel instanceof HTMLDetailsElement)panel.open=true;}}} className="group flex flex-1 flex-col gap-1 focus-visible:outline focus-visible:outline-[#C7A35A]">
              <div className={`relative w-full overflow-hidden rounded-md border border-[#C7A35A]/20 bg-[#080A09] ${section.featured?'aspect-[16/7]':'aspect-[16/8]'} max-h-[120px]`}>
                {p.image?<img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-contain"/>:<svg viewBox="0 0 320 140" className="w-full h-full" role="img" aria-label="Industrial service workflow"><rect width="320" height="140" fill="#063D2F"/>{[42,160,278].map((x,i)=><g key={x}><rect x={x-31} y="45" width="62" height="44" rx="6" fill="#101714" stroke="#C6A45A"/><text x={x} y="71" textAnchor="middle" fill="#F4F1EA" fontSize="10">{['Incident','CMDB','Task'][i]}</text>{i<2&&<path d={'M'+(x+31)+' 67 h56'} stroke="#C6A45A" strokeWidth="2"/>}</g>)}<text x="160" y="115" textAnchor="middle" fill="#C6A45A" fontSize="10" letterSpacing="2">INDUSTRIAL ITSM</text></svg>}
              </div>
              <p className="truncate text-[10px] uppercase tracking-wider text-[#C7A35A]">{p.category}</p>
              <h3 className="font-serif text-sm leading-tight text-[#F4F1EA] group-hover:text-[#C7A35A]">{p.name}</h3>
              <p className="text-[11px] leading-snug text-[#C7A35A]">{p.subtitle}</p>
              <p className="text-[11px] leading-snug text-[#D1D5D1] line-clamp-2">{p.description}</p>
              <div className="hidden">{p.tags.map(tag=><span key={tag} className="rounded border border-[#0F5C46]/50 px-1.5 py-0.5 text-[10px] text-[#A9AEA9]">{tag}</span>)}</div>
              <p className="text-[10px] leading-snug text-[#D6B15E]" title={p.status}>{p.status}</p>
              <div className="mt-auto flex justify-between border-t border-[#C7A35A]/20 pt-1 text-[10px] font-semibold text-[#C7A35A]">{currentLang==='de'?'CASE STUDY ANSEHEN':currentLang==='pl'?'ZOBACZ CASE STUDY':'VIEW CASE STUDY'}<ArrowRight className="h-4 w-4"/></div>
            </Link>
            {p.id==='aspm-feature'&&<a href={import.meta.env.BASE_URL+'aspm-ai-demo/'} className="block rounded-lg bg-[#C7A35A] px-1.5 py-1.5 text-center text-[10px] font-bold text-[#101714] hover:bg-[#E2C98C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#F4F1EA]">{currentLang==='de'?'INTERAKTIVE DEMO STARTEN':currentLang==='pl'?'URUCHOM DEMO (DE)':'LAUNCH INTERACTIVE DEMO (DE)'} ↗</a>}
            {p.productUrl&&<div><a href={p.productUrl} target="_blank" rel="noopener noreferrer" className="block truncate rounded-md border border-[#C7A35A]/25 px-2 py-1 text-center text-xs text-[#F4F1EA]">{p.action}</a></div>}
          </article>)}
            </div></section>)}
            </>;
          })()}
        </div>
        
        <details id="servicenow-isi" className="relative z-10 scroll-mt-24 overflow-hidden rounded-2xl border border-[#C7A35A]/40 bg-[#101714] p-3">
          <summary className="cursor-pointer text-[#F4F1EA] font-serif text-lg"><span className="ml-1">ServiceNow · Industrial Service Intelligence</span><span className="ml-2 text-xs font-sans text-[#C7A35A]">ITSM · CMDB · Workflow Automation</span></summary>
          <div className="mt-3 grid gap-3 lg:grid-cols-2 items-start">
            <div className="space-y-2">
              <p className="text-xs tracking-[0.22em] text-[#C7A35A] uppercase">ServiceNow · Hands-on case study · PDI</p>
              <h2 className="font-serif text-lg sm:text-xl text-[#F4F1EA]">Industrial Service Intelligence</h2>
              <p className="text-[#C7A35A] text-sm">From incident to intelligent response.</p>
              <p className="text-sm leading-relaxed text-[#A9AEA9]">An independent industrial ITSM simulation exploring incident management, configuration relationships, service levels and automated escalation in ServiceNow.</p>
              <div className="flex flex-wrap gap-2">{['ITSM','CMDB','SLA','Flow Designer','Quality Assurance'].map(t=><span key={t} className="rounded-full border border-[#C7A35A]/30 px-3 py-1 text-xs text-[#F4F1EA]">{t}</span>)}</div>
            </div>
            <div className="rounded-xl border border-[#C7A35A]/25 bg-[#063D2F]/40 p-3">
              <p className="text-xs tracking-widest text-[#C7A35A] mb-2">WORKFLOW ARCHITECTURE</p>
              {['Industrial incident · P1','CMDB & support assignment','SLA lifecycle','Escalation & task creation','Quality checks & evidence'].map((step,i)=><div key={step} className="flex items-center gap-3 mb-2"><span className="text-[#C7A35A] font-mono text-xs">0{i+1}</span><div className="flex-1 rounded-lg border border-[#C7A35A]/25 bg-[#101714] px-3 py-1.5 text-sm text-[#F4F1EA]">{step}</div></div>)}
            </div>
          </div>
          {isiWorkflowImage && <figure className="mt-3 mx-auto w-full max-w-4xl rounded-xl border border-[#C7A35A]/25 bg-[#080A09] p-3 sm:p-4">
            <button type="button" onClick={()=>setSelectedModalImage({src:isiWorkflowImage,title:'ISI · Workflow Architecture'})} className="block w-full overflow-hidden rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C7A35A]">
              <img src={isiWorkflowImage} alt="Industrial Service Intelligence – workflow architecture" loading="lazy" decoding="async" className="block w-full h-auto object-contain"/>
            </button>
            <figcaption className="mt-2 text-xs text-[#B9C4BD]">{currentLang==='de'?'Workflow-Architektur · Zum Vergrößern anklicken.':currentLang==='pl'?'Architektura procesu · Kliknij, aby powiększyć.':'Workflow architecture · Select to enlarge.'}</figcaption>
          </figure>}
          <section id="isi-test-evidence" className="mt-3 rounded-xl border border-[#C7A35A]/30 bg-[#080A09] p-4 space-y-3">
            <p className="text-[10px] font-mono uppercase tracking-widest text-[#C7A35A]">TEST EVIDENCE · ISI-TEST-03 · 06 DEC 2026</p>
            <h3 className="font-serif text-xl text-[#F4F1EA]">{currentLang==='de'?'Automatische Eskalation im Praxistest':currentLang==='pl'?'Automatyczna eskalacja w teście':'Automatic escalation: documented test'}</h3>
            <div className="grid grid-cols-3 gap-2">
              {[
                ['15 min',currentLang==='de'?'Konfigurierte P1 Response SLA':currentLang==='pl'?'Skonfigurowane SLA P1':'Configured P1 response SLA'],
                ['3 sec',currentLang==='de'?'Beobachteter Abstand zur Soll-Frist':currentLang==='pl'?'Zaobserwowany odstęp od terminu':'Observed delay after deadline'],
                ['1 / 1',currentLang==='de'?'Task / System-Work-Note':currentLang==='pl'?'Zadanie / notatka systemowa':'Task / system work note']
              ].map(([value,label])=><div key={value} className="rounded-lg border border-[#C7A35A]/20 bg-[#063D2F]/30 p-2"><p className="font-serif text-xl sm:text-2xl text-[#C7A35A]">{value}</p><p className="text-[10px] leading-relaxed text-[#D1D5DB]">{label}</p></div>)}
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              {[
                ['04:35:35','SLA start'],['04:50:35','Response deadline'],['04:50:38','System escalation']
              ].map(([time,label])=><div key={time} className="border-t border-[#C7A35A]/40 pt-2"><p className="font-mono text-[#C7A35A]">{time}</p><p className="text-[#B9C4BD]">{label}</p></div>)}
            </div>
            <p className="text-xs leading-relaxed text-[#D1D5DB]">{currentLang==='de'?'INC0010013 → TASK0020101: genau eine Eskalationsaufgabe und eine System-Work-Note im dokumentierten Test; keine Duplikate für diesen Incident zum Prüfzeitpunkt. Zwei ältere Duplikate betrafen einen anderen Test.':currentLang==='pl'?'INC0010013 → TASK0020101: jedno zadanie eskalacyjne i jedna notatka systemowa w udokumentowanym teście; brak duplikatów dla tego incydentu w chwili kontroli. Dwa wcześniejsze duplikaty dotyczyły innego testu.':'INC0010013 → TASK0020101: one escalation task and one system work note in the documented test; no duplicates for this incident at the inspection point. Two older duplicates concerned a different test.'}</p>
                        <div id="isi-evidence-gallery" className="space-y-2 border-t border-[#C7A35A]/20 pt-3">
              <h4 className="text-sm font-semibold text-[#F4F1EA]">{currentLang==='de'?'Original-Testnachweise':currentLang==='pl'?'Oryginalne dowody testów':'Original test evidence'}</h4>
              <p className="text-xs text-[#B9C4BD]">{currentLang==='de'?'Eigene ServiceNow-Screenshots aus dem dokumentierten Test. Zum Vergrößern anklicken.':currentLang==='pl'?'Własne zrzuty ekranu z udokumentowanego testu ServiceNow. Kliknij, aby powiększyć.':'Original ServiceNow screenshots from the documented test. Select an image to enlarge it.'}</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                {[
                  ['workflow.webp','Workflow Architecture'],
                  ['sla-incident.webp','Incident & SLA'],
                  ['task-list.webp','Task List & Duplicate Check'],
                  ['task-detail.webp','Escalation Task'],
                  ['sla-lifecycle.webp','SLA Lifecycle']
                ].map(([file,title],i)=><button type="button" key={file} onClick={()=>setSelectedModalImage({src:import.meta.env.BASE_URL+file,title:'ISI · '+title})} className="group min-w-0 overflow-hidden rounded-lg border border-[#C7A35A]/25 bg-[#101412] text-left hover:border-[#C7A35A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C7A35A]" aria-label={title}>
                  <div className="aspect-[16/10] w-full bg-[#080A09]"><img src={import.meta.env.BASE_URL+file} alt={title} loading="lazy" decoding="async" className="h-full w-full object-contain"/></div>
                  <span className="flex items-start gap-1 p-2 text-[10px] leading-snug text-[#F4F1EA]"><span className="font-mono text-[#C7A35A]">0{i+1}</span><span className="flex-1">{title}</span><Eye className="h-3 w-3 shrink-0 text-[#C7A35A]" aria-hidden="true"/></span>
                </button>)}
              </div>
            </div>
<details className="rounded-lg border border-[#C7A35A]/20 p-2"><summary className="cursor-pointer text-xs font-semibold text-[#C7A35A]">{currentLang==='de'?'Nachweisgrenzen und nächste Schritte':currentLang==='pl'?'Ograniczenia i kolejne kroki':'Evidence limits and next steps'}</summary><p className="mt-2 text-xs leading-relaxed text-[#B9C4BD]">{currentLang==='de'?'Quelle: eigene ISI ServiceNow Case Study vom 06.12.2026 mit Original-Screenshots. Die Kennzahlen stammen aus einem synthetischen Test, nicht aus einer Produktionsumgebung. Separates Execution-Protokoll, CI-Übernahme, Impact-Konsistenz, Stop-time-Anomalie und Parallelitätstests bleiben offen. Keine gemessene Kosteneinsparung oder MTTR-Verbesserung.':currentLang==='pl'?'Źródło: własne studium ISI ServiceNow z 06.12.2026 ze zrzutami ekranu. Wyniki pochodzą z testu syntetycznego, nie z produkcji. Log wykonania, przekazanie CI, spójność Impact, anomalia Stop-time i testy współbieżności pozostają otwarte. Brak pomiaru oszczędności i poprawy MTTR.':'Source: independent ISI ServiceNow case study dated 06 Dec 2026 with original screenshots. Metrics are from a synthetic test, not production. Separate execution log, CI propagation, impact consistency, stop-time anomaly and concurrency testing remain open. No measured cost savings or MTTR improvement.'}</p></details>
          </section>
          <div className="mt-3 rounded-xl border border-[#C7A35A]/35 bg-[#080A09] p-4 space-y-3">
            <p className="text-[10px] font-mono uppercase tracking-widest text-[#C7A35A]">Product decision · Technology fit</p>
            <h3 className="font-serif text-xl text-[#F4F1EA]">{currentLang==='de'?'Intelligenz bedeutet nicht automatisch KI':currentLang==='pl'?'Inteligencja nie zawsze oznacza AI':'Intelligence does not always require AI'}</h3>
            <p className="text-sm leading-relaxed text-[#D1D5DB]">{currentLang==='de'?'Digitale Transformation beginnt mit dem Problem, nicht mit der Technologie. In dieser industriellen ITSM-Simulation sind Prioritäten, Zuständigkeiten und Eskalationsbedingungen klar definierbar. Deshalb setzt das Konzept bewusst auf regelbasierte Automatisierung statt generativer KI im kritischen Entscheidungspfad.':currentLang==='pl'?'Transformacja cyfrowa zaczyna się od problemu, nie od technologii. W tej symulacji przemysłowego ITSM priorytety, odpowiedzialność i warunki eskalacji można jasno zdefiniować. Dlatego w krytycznej ścieżce decyzyjnej wybrano automatyzację regułową zamiast generatywnej AI.':'Digital transformation starts with the problem, not the technology. In this industrial ITSM simulation, priorities, ownership and escalation conditions can be defined explicitly. Rule-based automation is therefore a deliberate choice instead of generative AI in the critical decision path.'}</p>
            <div className="grid gap-2 sm:grid-cols-2">
              <article className="rounded-lg border border-[#0F5C46]/60 bg-[#063D2F]/30 p-3"><h4 className="text-sm font-semibold text-[#F4F1EA]">{currentLang==='de'?'Regelbasierte Automatisierung':currentLang==='pl'?'Automatyzacja regułowa':'Rule-based automation'}</h4><p className="mt-1 text-xs leading-relaxed text-[#D1D5DB]">{currentLang==='de'?'SLA-Überwachung, P1-Eskalation, Task-Erstellung und Duplikatprüfung: deterministische Regeln sind reproduzierbar, nachvollziehbar und gezielt testbar.':currentLang==='pl'?'Monitorowanie SLA, eskalacja P1, tworzenie zadań i kontrola duplikatów: reguły deterministyczne są powtarzalne, przejrzyste i testowalne.':'SLA monitoring, P1 escalation, task creation and duplicate checks: deterministic rules are reproducible, traceable and directly testable.'}</p></article>
              <article className="rounded-lg border border-[#C7A35A]/25 p-3"><h4 className="text-sm font-semibold text-[#F4F1EA]">{currentLang==='de'?'KI nur bei zusätzlichem Nutzen':currentLang==='pl'?'AI tylko przy dodatkowej wartości':'AI only where it adds value'}</h4><p className="mt-1 text-xs leading-relaxed text-[#D1D5DB]">{currentLang==='de'?'Potenzielle Erweiterungen: unstrukturierte Störungsmeldungen zusammenfassen, ähnliche Incidents finden oder Wissensartikel empfehlen. Erst nach Nutzen-, Qualitäts- und Risikoprüfung; nicht Bestandteil der aktuellen Implementierung.':currentLang==='pl'?'Możliwe rozszerzenia: podsumowanie zgłoszeń, wyszukiwanie podobnych incydentów i rekomendowanie artykułów wiedzy. Dopiero po ocenie wartości, jakości i ryzyka; poza aktualną implementacją.':'Potential extensions: summarizing unstructured incident reports, finding similar incidents or recommending knowledge articles. Only after value, quality and risk assessment; not part of the current implementation.'}</p></article>
            </div>
            <p className="border-t border-[#C7A35A]/20 pt-2 text-xs leading-relaxed text-[#C7A35A]">{currentLang==='de'?'Produktprinzip: Die einfachste geeignete Lösung wählen. Zuverlässigkeit, Wartbarkeit, Auditierbarkeit und Geschäftsnutzen vor Technologie-Hype.':currentLang==='pl'?'Zasada produktowa: wybierać najprostsze odpowiednie rozwiązanie. Niezawodność, utrzymanie, audytowalność i wartość biznesowa przed modą technologiczną.':'Product principle: choose the simplest suitable solution. Reliability, maintainability, auditability and business value come before technology hype.'}</p>
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {[
              ['Business challenge','Coordinate critical industrial IT incidents, clarify ownership and make escalation traceable.'],
              ['My role','Independent case study: process design, platform configuration, workflow testing and documentation.'],
              ['Solution architecture','Incident records, configuration items, assignment rules, SLA lifecycle and escalation tasks.'],
              ['Validation & limitations','Simulation in a personal developer instance. Documented test results and original screenshots are presented here; a separate execution log of the automatic run is not available. No production deployment or measured business impact is claimed.']
            ].map(([title,body])=><details key={title} className="rounded-xl border border-[#C7A35A]/20 bg-[#080A09] p-2"><summary className="cursor-pointer text-[#F4F1EA] font-medium">{title}</summary><p className="mt-3 text-sm leading-relaxed text-[#A9AEA9]">{body}</p></details>)}
          </div>
        </details>

        {/* FEATURED CASE STUDY: ResourceLoop AI – Circular Renovation */}
        <details id="resourceloop" open={resourceDetailsOpen} onToggle={e=>setResourceDetailsOpen(e.currentTarget.open)} className="scroll-mt-24 relative z-10 rounded-2xl border border-[#C7A35A]/50 bg-gradient-to-b from-[#0F5C46]/20 via-[#101412] to-[#080A09] p-3 shadow-[0_15px_40px_rgba(0,0,0,0.7)]">
          <summary className="cursor-pointer font-serif text-xl text-[#F4F1EA] py-1"><span className="ml-2">ResourceLoop AI · {currentLang==='de'?'Research, Methodik & Roadmap':currentLang==='pl'?'Badania, metodyka i roadmapa':'Research, methodology & roadmap'}</span></summary>
          <div className="mt-2">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#D6B15E] bg-[#D6B15E]/10 px-3 py-1 text-[11px] font-bold text-[#D6B15E] uppercase tracking-wider">Featured Case Study</span>
                <span className="rounded-full border border-[#0F5C46] bg-[#080A09] px-3 py-1 text-[11px] font-medium text-[#10B981] uppercase tracking-wider">
                  {currentLang === 'de' ? 'IHK-Projekt · Konzept & Demonstrator' : currentLang === 'pl' ? 'Projekt IHK · koncepcja i demonstrator' : 'IHK Project · Concept & Demonstrator'}
                </span>
              </div>
              <div>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#F4F1EA]">ResourceLoop AI</h2>
                <p className="mt-1 text-sm sm:text-base font-medium text-[#D6B15E]">
                  {currentLang === 'de' ? 'Scan-to-Decision für zirkuläre Gebäudesanierung' : currentLang === 'pl' ? 'Scan-to-Decision dla cyrkularnej renowacji budynków' : 'Scan-to-Decision for Circular Building Renovation'}
                </p>
              </div>
              <p className="text-sm leading-relaxed text-[#D1D5DB]">
                {currentLang === 'de'
                  ? 'Problem: Ob ein bestehendes Bauteil erhalten, repariert, wiederverwendet, aufgearbeitet oder recycelt werden sollte, ist bei unvollständigen Material-, Zustands- und Umweltdaten schwer nachvollziehbar.'
                  : currentLang === 'pl'
                  ? 'Problem: Bez pełnych danych o materiale, stanie i wpływie na środowisko trudno uzasadnić decyzję o zachowaniu, naprawie, ponownym wykorzystaniu, odnowieniu lub recyklingu elementu budynku.'
                  : 'Problem: Decisions to retain, repair, reuse, refurbish or recycle an existing building component are difficult to justify when material, condition and environmental evidence is incomplete.'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-xl border border-[#0F5C46]/40 bg-[#080A09]/70 p-4">
                  <span className="font-mono text-[11px] text-[#10B981] font-bold uppercase">01 · Discovery</span>
                  <h3 className="mt-1 text-sm font-medium text-[#F4F1EA]">{currentLang === 'de' ? 'Problem verstehen' : currentLang === 'pl' ? 'Zrozumieć problem' : 'Understand the problem'}</h3>
                  <p className="mt-1 text-xs text-[#A9AEA9]">{currentLang === 'de' ? 'Stakeholdergespräche, Pain Points und offene Annahmen dokumentieren.' : currentLang === 'pl' ? 'Rozmowy z interesariuszami, problemy i otwarte założenia.' : 'Stakeholder conversations, pain points and explicit open assumptions.'}</p>
                </div>
                <div className="rounded-xl border border-[#0F5C46]/40 bg-[#080A09]/70 p-4">
                  <span className="font-mono text-[11px] text-[#10B981] font-bold uppercase">02 · MVP</span>
                  <h3 className="mt-1 text-sm font-medium text-[#F4F1EA]">{currentLang === 'de' ? 'Fassadenelement als Beispiel' : currentLang === 'pl' ? 'Przykład: element elewacji' : 'Façade component use case'}</h3>
                  <p className="mt-1 text-xs text-[#A9AEA9]">{currentLang === 'de' ? 'Aluminium-Bauteil, Evidenzerfassung und transparenter Szenarienvergleich.' : currentLang === 'pl' ? 'Element aluminiowy, zbieranie dowodów i porównanie scenariuszy.' : 'Aluminium component, evidence capture and transparent scenario comparison.'}</p>
                </div>
                <div className="rounded-xl border border-[#0F5C46]/40 bg-[#080A09]/70 p-4">
                  <span className="font-mono text-[11px] text-[#D6B15E] font-bold uppercase">03 · Decision</span>
                  <h3 className="mt-1 text-sm font-medium text-[#F4F1EA]">{currentLang === 'de' ? 'Entscheidung statt KI-Behauptung' : currentLang === 'pl' ? 'Decyzje oparte na dowodach' : 'Evidence-based decisions'}</h3>
                  <p className="mt-1 text-xs text-[#A9AEA9]">{currentLang === 'de' ? 'Technische, ökologische und wirtschaftliche Kriterien; Datenlücken sichtbar.' : currentLang === 'pl' ? 'Kryteria techniczne, środowiskowe i ekonomiczne oraz luki w danych.' : 'Technical, environmental and economic criteria, with data gaps visible.'}</p>
                </div>
              </div>
              <div className="rounded-xl border border-[#C7A35A]/30 bg-[#080A09]/85 p-4">
                <p className="text-xs leading-relaxed text-[#D1D5DB]">
                  <strong className="text-[#D6B15E]">{currentLang === 'de' ? 'Verlässlichkeit des Scanners: ' : currentLang === 'pl' ? 'Wiarygodność skanera: ' : 'Scanner reliability: '}</strong>
                  {currentLang === 'de'
                    ? 'Fotos können sichtbare Merkmale dokumentieren und Rückfragen auslösen. Materialzusammensetzung, verdeckte Schäden, Schadstoffe, Einbaujahr, Tragfähigkeit und Restlebensdauer gelten ohne zusätzliche Belege ausdrücklich als unbekannt.'
                    : currentLang === 'pl'
                    ? 'Zdjęcia dokumentują widoczne cechy i pytania uzupełniające. Skład materiału, ukryte uszkodzenia, substancje szkodliwe, wiek, nośność i żywotność wymagają dodatkowych dowodów.'
                    : 'Photos can capture visible features and trigger follow-up questions. Composition, hidden defects, hazardous materials, age, structural safety and remaining life require independent evidence.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href="https://scan-to-sure-decision.lovable.app/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center rounded-full bg-[#0F5C46] px-5 py-2.5 text-xs font-semibold text-[#F4F1EA] hover:bg-[#148B78]">
                  {currentLang === 'de' ? 'Scanner-Demo öffnen ↗' : currentLang === 'pl' ? 'Otwórz demonstrator ↗' : 'Open scanner demo ↗'}
                </a>
                <p className="text-xs text-[#B9C4BD]">{currentLang==='de'?'Lovable zeigt den ursprünglichen Scanner-Demonstrator, nicht die vollständige V2-Full-Stack-Anwendung.':currentLang==='pl'?'Lovable prezentuje pierwotny demonstrator skanera, a nie pełną aplikację V2.':'Lovable shows the original scanner demonstrator, not the complete V2 full-stack application.'}</p>
                <button type="button" onClick={() => setResourceLoopExpanded(!resourceLoopExpanded)} className="min-h-[44px] rounded-full border border-[#C7A35A]/50 px-5 py-2.5 text-xs font-semibold text-[#D6B15E] hover:border-[#D6B15E]">
                  {currentLang === 'de' ? (resourceLoopExpanded ? 'Methodik schließen' : 'Methodik & Scope ansehen') : currentLang === 'pl' ? (resourceLoopExpanded ? 'Zamknij metodę' : 'Metoda i zakres') : (resourceLoopExpanded ? 'Close methodology' : 'Methodology & scope')}
                </button>
              </div>
              {resourceLoopExpanded && (
                <div className="rounded-xl border border-[#0F5C46]/35 bg-[#0C120F] p-4 space-y-3 text-xs leading-relaxed text-[#D1D5DB]">
                  <p><strong className="text-[#D6B15E]">Problem Discovery:</strong> {currentLang === 'de' ? 'Stakeholdergespräche und Problemhypothesen; Erkenntnisse und offene Annahmen getrennt dokumentieren.' : currentLang === 'pl' ? 'Rozmowy z interesariuszami i hipotezy; oddzielenie wniosków od założeń.' : 'Stakeholder conversations and problem hypotheses; findings are separated from assumptions.'}</p>
                  <p><strong className="text-[#D6B15E]">Solution Discovery:</strong> {currentLang === 'de' ? 'Optionen KEEP, REPAIR/REUSE, REFURBISH, REMANUFACTURE und RECYCLE vergleichen.' : currentLang === 'pl' ? 'Porównanie KEEP, REPAIR/REUSE, REFURBISH, REMANUFACTURE i RECYCLE.' : 'Compare KEEP, REPAIR/REUSE, REFURBISH, REMANUFACTURE and RECYCLE.'}</p>
                  <p><strong className="text-[#D6B15E]">Status:</strong> {currentLang === 'de' ? 'Konzept und interaktiver Demonstrator. Keine produktive Diagnostik und keine nachgewiesenen CO₂-Einsparungen; Validierung läuft.' : currentLang === 'pl' ? 'Koncepcja i interaktywny demonstrator; bez zweryfikowanych oszczędności CO₂. Walidacja trwa.' : 'Concept and interactive demonstrator, not production diagnostics; no verified CO₂ savings are claimed. Validation remains ongoing.'}</p>
                  <p><strong className="text-[#D6B15E]">{currentLang === 'de' ? 'Produktentscheidung:' : currentLang === 'pl' ? 'Decyzja produktowa:' : 'Product decision:'}</strong> {currentLang === 'de' ? 'Ein Aluminium-Fassadenelement bildet den MVP-Demonstrator. Sichtbare Merkmale sind nur Hinweise; verdeckte Material- und Sicherheitsdaten benötigen Nachweise.' : currentLang === 'pl' ? 'MVP wykorzystuje aluminiowy element fasady. Informacje wizualne są wskazówkami; ukryte właściwości wymagają dowodów.' : 'An aluminium façade component serves as the MVP case. Visible features are clues; hidden material and safety data require evidence.'}</p>
                  <p><strong className="text-[#D6B15E]">{currentLang === 'de' ? 'Nächster Validierungsschritt:' : currentLang === 'pl' ? 'Kolejny krok:' : 'Next validation:'}</strong> {currentLang === 'de' ? 'Mit Anwendern prüfen, ob Scan-Hinweise, Unsicherheiten und Szenarienvergleich eine reale Sanierungsentscheidung nachvollziehbarer machen.' : currentLang === 'pl' ? 'Zbadanie z użytkownikami, czy wskazówki skanowania, niepewność i porównanie scenariuszy pomagają w decyzji.' : 'Test with practitioners whether scan observations, uncertainty flags and scenario comparison support a renovation decision.'}</p>
                </div>
              )}
            </div>
            <div className="lg:col-span-4 space-y-4">
              <button type="button" onClick={() => setSelectedModalImage({ src: mediaAssets.resourceLoopImage || PROJECT_RESOURCELOOP_IMAGE, title: 'ResourceLoop AI · Concept' })} className="w-full overflow-hidden rounded-xl border border-[#C7A35A]/40 bg-[#080A09] text-left">
                <img src={mediaAssets.resourceLoopImage || PROJECT_RESOURCELOOP_IMAGE} alt="ResourceLoop AI – Konzeptgrafik" loading="lazy" className="aspect-[16/11] w-full object-cover" />
                <span className="block px-3 py-2 text-xs text-[#D6B15E]">{currentLang === 'de' ? 'Konzeptgrafik vergrößern' : currentLang === 'pl' ? 'Powiększ grafikę' : 'Enlarge concept image'}</span>
              </button>
              <div className="rounded-xl border border-[#0F5C46]/40 bg-[#080A09]/80 p-4 text-xs leading-relaxed text-[#D1D5DB]">
                <span className="block font-mono text-[11px] font-bold uppercase tracking-wider text-[#D6B15E]">Product scope</span>
                <p className="mt-2">{currentLang === 'de' ? 'Bau & Sanierung · Aluminium-Fassadenelement · KI-gestützte Entscheidungsunterstützung' : currentLang === 'pl' ? 'Budownictwo i renowacja · element aluminiowy · wspomaganie decyzji AI' : 'Building renovation · aluminium façade component · AI-assisted decision support'}</p>
              </div>
            </div>
          </div>
          <div className="mt-8 border-t border-[#C7A35A]/30 pt-7 space-y-5">
            <h3 className="font-serif text-2xl text-[#F4F1EA]">{currentLang === 'de' ? 'Research, Entwicklung und Evidenz' : currentLang === 'pl' ? 'Badania, rozwój i dowody' : 'Research, development and evidence'}</h3>
            <p className="text-sm leading-relaxed text-[#D1D5DB]">{currentLang === 'de' ? 'Die Research-Ergebnisse basieren auf sieben dokumentierten Expertengesprächen mit acht Fachpersonen aus der Bauwirtschaft, Architektur, Sanierung und Kreislaufwirtschaft. Die Erkenntnisse wurden systematisch ausgewertet, in der Evidence Matrix erfasst und als Grundlage für Produktentscheidungen, Anforderungspriorisierung und die Definition des MVP verwendet.' : currentLang === 'pl' ? 'Wyniki badań opierają się na siedmiu udokumentowanych rozmowach eksperckich z ośmioma specjalistami z branży budowlanej, architektury, renowacji i gospodarki o obiegu zamkniętym. Wnioski zostały systematycznie przeanalizowane, ujęte w Evidence Matrix i wykorzystane jako podstawa decyzji produktowych, priorytetyzacji wymagań oraz definicji MVP.' : 'The research findings are based on seven documented expert discussions with eight professionals from construction, architecture, renovation and the circular economy. Findings were systematically analysed, recorded in the Evidence Matrix and used to inform product decisions, requirements prioritisation and the MVP definition.'}</p>
            <div className="rounded-xl border border-[#C7A35A]/30 bg-[#080A09] p-4 sm:p-5 space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    {title:['Technische Evidenz','Technical evidence','Dowody techniczne'],finding:['Datenlücken und technische Verantwortung erschweren belastbare Sanierungsentscheidungen.','Data gaps and technical accountability complicate renovation decisions.','Braki danych i odpowiedzialność techniczna utrudniają decyzje remontowe.'],decision:['Data Trust: fehlende Nachweise sichtbar machen; keine Diagnose aus einem Foto ableiten.','Data Trust: expose missing evidence; do not infer a diagnosis from a photo.','Data Trust: ujawniać brakujące dowody; nie diagnozować na podstawie zdjęcia.']},
                    {title:['Wirtschaftlichkeit','Economic feasibility','Opłacalność'],finding:['Technische und wirtschaftliche Kriterien müssen gemeinsam mit ökologischen Kriterien betrachtet werden.','Technical and economic criteria need to be considered alongside environmental criteria.','Kryteria techniczne i ekonomiczne należy analizować wraz z ekologicznymi.'],decision:['Circular Decision Compass: fünf Sanierungsoptionen strukturiert vergleichen.','Circular Decision Compass: compare five renovation options in a structured way.','Circular Decision Compass: porównywać pięć wariantów renowacji.']},
                    {title:['MVP-Fokus','MVP focus','Zakres MVP'],finding:['Ein klar abgegrenzter Bauteilfall erlaubt einen nachvollziehbaren Vergleich.','A bounded component case enables a traceable comparison.','Ograniczony przypadek elementu umożliwia przejrzyste porównanie.'],decision:['Aluminium-Fassadenelement als Demonstrator; Scanner mit Rückfragen bei fehlenden Informationen.','Aluminium façade component as demonstrator; scanner with follow-up questions for missing information.','Aluminiowy element fasady jako demonstrator; skaner z pytaniami uzupełniającymi.']}
                  ].map(item=>{const i=currentLang==='de'?0:currentLang==='en'?1:2;return <article key={item.title[1]} className="rounded-xl border border-[#C7A35A]/25 bg-[#101714] p-3 space-y-2"><h4 className="font-serif text-lg text-[#F4F1EA]">{item.title[i]}</h4><p className="text-xs text-[#B9C4BD]">{item.finding[i]}</p><p className="text-xs font-semibold text-[#C7A35A]">{currentLang==='de'?'Produktentscheidung':currentLang==='pl'?'Decyzja produktowa':'Product decision'} →</p><p className="text-sm text-[#F4F1EA]">{item.decision[i]}</p></article>})}
                </div>
                <p className="text-xs text-[#A9AEA9]">{currentLang==='de'?'Synthese der dokumentierten Discovery-Themen und Produktentscheidungen; keine unabhängig bestätigten Interviewzitate oder gemessenen Nutzereffekte.':currentLang==='pl'?'Synteza udokumentowanych tematów discovery i decyzji produktowych; bez niezależnie potwierdzonych cytatów i pomiarów efektów.':'Synthesis of documented discovery themes and product decisions; not independently verified interview quotations or measured user outcomes.'}</p>
              <h4 className="font-serif text-xl text-[#F4F1EA]">Research &amp; Evidence-Based Product Development</h4>
              <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {[
                  {t:'Expert Discovery',d:['7 Gespräche · 8 Fachpersonen','7 discussions · 8 professionals','7 rozmów · 8 specjalistów']},
                  {t:'Research Synthesis',d:['155 dokumentierte Registereinträge','155 documented register entries','155 udokumentowanych wpisów']},
                  {t:'Evidence Matrix',d:['Strukturierte Zuordnung der Erkenntnisse','Structured mapping of findings','Uporządkowane przypisanie wniosków']},
                  {t:'Problem & Opportunity Definition',d:['Problem Statement · HMW · Opportunity Solution Tree','Problem Statement · HMW · Opportunity Solution Tree','Problem Statement · HMW · Opportunity Solution Tree']},
                  {t:'Product Strategy',d:['Impact Mapping · Priorisierung · MVP-Scope','Impact Mapping · prioritisation · MVP scope','Impact Mapping · priorytetyzacja · zakres MVP']},
                  {t:'Product Development',d:['Interaktiver ResourceLoop-AI-Demonstrator','Interactive ResourceLoop AI demonstrator','Interaktywny demonstrator ResourceLoop AI']},
                  {t:'Product Validation',d:['Technische Abnahme und Nutzertests ausstehend','Technical acceptance and user tests pending','Odbiór techniczny i testy użytkowników przed nami']}
                ].map((item,i) => <li key={item.t} className={i===6 ? 'rounded-lg border border-[#C7A35A]/50 bg-[#101412] p-3' : 'rounded-lg border border-[#0F5C46]/50 bg-[#0F5C46]/15 p-3'}><span className="text-xs font-mono text-[#D6B15E]">{String(i+1).padStart(2,'0')}</span><h5 className="mt-1 text-sm font-medium text-[#F4F1EA]">{item.t}</h5><p className="mt-1 text-xs leading-relaxed text-[#B9C4BD]">{item.d[currentLang === 'de' ? 0 : currentLang === 'en' ? 1 : 2]}</p></li>)}
              </ol>
              <p className="text-xs leading-relaxed text-[#A9AEA9]">{currentLang === 'de' ? 'Dokumentierte Research-Erkenntnisse sind von der Produktvalidierung getrennt. Die unabhängige Prüfung der Interview-Originalnachweise bleibt offen.' : currentLang === 'pl' ? 'Udokumentowane wyniki badań są oddzielone od walidacji produktu. Niezależna weryfikacja oryginalnych materiałów z wywiadów pozostaje otwarta.' : 'Documented research findings are distinct from product validation. Independent verification of original interview records remains pending.'}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {n:'7 / 8',t:['Gesprächseinheiten / Personen, intern dokumentiert','Interview units / people, internally documented','Rozmowy / osoby, udokumentowane wewnętrznie']},
                {n:'2 + 1',t:['Fallrekonstruktionen + Teilfall, keine Produkttests','Case reconstructions + partial case, not product tests','Rekonstrukcje przypadków + przypadek częściowy, nie testy produktu']},
                {n:'0',t:['Nachgewiesene MVP-Nutzertests (Stand 27.11.2026)','Documented MVP user tests (as of 27 Nov 2026)','Udokumentowane testy MVP (stan 27.11.2026)']}
              ].map(item => <article key={item.n} className="rounded-xl border border-[#0F5C46]/50 bg-[#080A09] p-4"><p className="font-serif text-3xl text-[#D6B15E]">{item.n}</p><p className="text-sm text-[#D1D5DB]">{item.t[currentLang === 'de' ? 0 : currentLang === 'en' ? 1 : 2]}</p></article>)}
            </div>
            <p className="text-sm leading-relaxed text-[#B9C4BD]">{currentLang === 'de' ? 'Die qualitative Discovery untersucht Datenlücken, technische Verantwortung und Wirtschaftlichkeit. Der Forschungsbericht enthält 155 Registereinträge; die unabhängige Originalprüfung bleibt offen. Der Full-Stack-Quellcode enthält Scanner, Resource DNA, Data Trust, Compass und Decision Memory sowie eine KI-Schnittstelle mit gekennzeichnetem Simulationsmodus. Technische Abnahme, Lehrkraftfreigabe und gemessene Nutzereffekte stehen noch aus.' : currentLang === 'pl' ? 'Badania jakościowe obejmują luki w danych, odpowiedzialność techniczną i opłacalność. Raport zawiera 155 wpisów; niezależna weryfikacja źródeł pozostaje otwarta. Kod zawiera skaner, Resource DNA, Data Trust, Compass, Decision Memory i interfejs AI z oznaczonym trybem symulacji. Odbiór techniczny, akceptacja prowadzącego i pomiary efektów są nadal otwarte.' : 'Qualitative discovery explores data gaps, technical accountability and economic value. The research report contains 155 register entries; independent source verification remains open. Full-stack source code includes the scanner, Resource DNA, Data Trust, Compass, Decision Memory and an AI interface with a labelled simulation mode. Technical acceptance, instructor approval and measured user outcomes remain pending.'}</p>
            <p className="text-xs text-[#A9AEA9]">{currentLang === 'de' ? 'Validierungshypothesen: Recherchezeit −40 %, Vergleichszeit −30 %, Nutzen ≥4/5, Aufgabenerfolg ≥80 %. Noch keine gemessenen Ergebnisse.' : currentLang === 'pl' ? 'Hipotezy walidacyjne: czas wyszukiwania −40%, czas porównania −30%, użyteczność ≥4/5, skuteczność zadań ≥80%. Brak zmierzonych wyników.' : 'Validation hypotheses: research time −40%, comparison time −30%, usefulness ≥4/5, task success ≥80%. No measured results yet.'}</p>
          </div>
          <div className="mt-8 border-t border-[#C7A35A]/30 pt-7 space-y-5">
            <p className="font-mono text-xs font-semibold tracking-wider uppercase text-[#D6B15E]">Product Strategy · Post-MVP · Enterprise Integration</p>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#F4F1EA]">ResourceLoop AI · Enterprise Edition</h3>
            <p className="text-sm leading-relaxed text-[#D1D5DB]">{currentLang === 'de' ? 'Ein Produkt, mehrere Unternehmenssysteme. ResourceLoop AI bleibt die Entscheidungshilfe; bestehende Unternehmenssysteme sollen genehmigte Maßnahmen umsetzen und Ergebnisse zurückmelden.' : currentLang === 'pl' ? 'Jeden produkt, wiele systemów przedsiębiorstwa. ResourceLoop AI wspiera decyzje, a istniejące systemy mają obsługiwać zatwierdzone działania i przekazywać wyniki.' : 'One product, multiple enterprise systems. ResourceLoop AI supports decisions; existing enterprise systems would execute approved actions and return results.'}</p>
            <p className="rounded-lg border border-[#C7A35A]/40 bg-[#080A09] p-3 text-xs leading-relaxed text-[#D6B15E]">{currentLang === 'de' ? 'Scope Freeze: Der 16-Tage-IHK-MVP bleibt unverändert. Alle Enterprise-Integrationen sind langfristige Backlog-Ideen, nicht implementiert oder validiert.' : currentLang === 'pl' ? 'Zamrożenie zakresu: 16-dniowy MVP IHK bez zmian. Integracje to przyszłe pozycje backlogu, bez wdrożenia i walidacji.' : 'Scope freeze: the 16-day IHK MVP remains unchanged. Enterprise integrations are future backlog ideas, not implemented or validated.'}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <article className="rounded-xl border border-[#0F5C46]/50 bg-[#080A09] p-4"><h4 className="font-medium text-[#D6B15E]">BUILD · ResourceLoop AI</h4><p className="mt-2 text-sm text-[#B9C4BD]">Circular Decision Compass · Mobile Scanner · Product Twin · Material Intelligence · Data Trust Layer · Decision Memory</p></article>
              <article className="rounded-xl border border-[#0F5C46]/50 bg-[#080A09] p-4"><h4 className="font-medium text-[#D6B15E]">INTEGRATE · Enterprise Systems</h4><p className="mt-2 text-sm text-[#B9C4BD]">REST API · ServiceNow · SAP S/4HANA · SAP Signavio · ERP / CMMS</p></article>
            </div>
            <div className="rounded-xl border border-[#C7A35A]/25 bg-[#080A09] p-4">
              <h4 className="font-serif text-xl text-[#F4F1EA]">{currentLang === 'de' ? 'Geplanter End-to-End-Prozess' : currentLang === 'pl' ? 'Planowany proces end-to-end' : 'Proposed end-to-end process'}</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#B9C4BD]">{currentLang === 'de' ? 'Scan → Variantenvergleich → fachliche Freigabe → Serviceauftrag → Kosten und Material → Rückmeldung in Decision Memory.' : currentLang === 'pl' ? 'Skan → porównanie opcji → akceptacja eksperta → zlecenie → koszty i materiały → informacja zwrotna w Decision Memory.' : 'Scan → compare options → expert approval → service request → cost and materials → feedback into Decision Memory.'}</p>
            </div>
            <h4 className="font-serif text-xl text-[#F4F1EA]">{currentLang === 'de' ? 'Langfristige Roadmap' : currentLang === 'pl' ? 'Długoterminowa mapa rozwoju' : 'Long-term roadmap'}</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                {v:'V2.1 · NOW',name:'IHK MVP',desc:['Abnahme, Baseline, Nutzertests und Dokumentation','Acceptance, baseline, user testing and documentation','Odbiór, pomiar bazowy, testy i dokumentacja']},
                {v:'V2.2 · NEXT',name:'Integration Readiness',desc:['ENT-01/05: Bauteil-ID, API, Mapping, Sicherheit','ENT-01/05: component ID, API, mapping, security','ENT-01/05: ID elementu, API, mapowanie, bezpieczeństwo']},
                {v:'V3.0 · LATER',name:'ServiceNow',desc:['ENT-02: Serviceanfrage, Freigabe, Status','ENT-02: service request, approval, status','ENT-02: zgłoszenie, akceptacja, status']},
                {v:'V3.1 · LATER',name:'SAP S/4HANA',desc:['ENT-03: Material-, Kosten- und Instandhaltungsdaten','ENT-03: materials, costs and maintenance data','ENT-03: materiały, koszty i dane utrzymania']},
                {v:'V3.2 · LATER',name:'Process Intelligence',desc:['ENT-04/06: Signavio, Ist/Soll, Business Value','ENT-04/06: Signavio, as-is/to-be, business value','ENT-04/06: Signavio, AS-IS/TO-BE, wartość biznesowa']},
                {v:'V4.0 · VISION',name:'Enterprise Edition',desc:['ENT-07: Pilot; ENT-08: weitere Konnektoren optional','ENT-07: pilot; ENT-08: optional additional connectors','ENT-07: pilotaż; ENT-08: opcjonalne konektory']}
              ].map(item => <article key={item.v} className="rounded-xl border border-[#C7A35A]/30 bg-[#101412] p-4"><p className="text-xs font-mono text-[#D6B15E]">{item.v}</p><h5 className="mt-1 font-medium text-[#F4F1EA]">{item.name}</h5><p className="mt-2 text-xs leading-relaxed text-[#B9C4BD]">{item.desc[currentLang === 'de' ? 0 : currentLang === 'en' ? 1 : 2]}</p></article>)}
            </div>
            <p className="text-xs text-[#A9AEA9]">{currentLang === 'de' ? 'Reihenfolge und Freigaben sind Planungshypothesen. Keine verbindlichen Termine, keine produktiven Integrationen, kein zweites Produkt.' : currentLang === 'pl' ? 'Kolejność i akceptacje są założeniami planistycznymi. Bez wiążących terminów, wdrożeń produkcyjnych i drugiego produktu.' : 'Sequence and approvals are planning hypotheses. No committed dates, production integrations or second product.'}</p>
          </div>
        </div>
        </details>

        {/* Bottom Note */}
        <div className="relative z-10 border-t border-[#C7A35A]/15 pt-6 mt-12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A9AEA9]">
          <span>
            {currentLang === 'de'
              ? 'VINYL AI ist ein eigenständiges Produktkonzept · Alle Fallstudien basieren auf realen PM-Methoden'
              : currentLang === 'pl'
              ? 'VINYL AI jest niezależną koncepcją produktową · Wszystkie studia przypadków opierają się na metodykach PM'
              : 'VINYL AI is an independent product concept · All case studies are grounded in structured PM frameworks'}
          </span>
          <span className="text-[#C7A35A]">Problem Discovery · User Research · MVP · Prototyping</span>
        </div>

        {/* High-Resolution Diagram Modal */}
        {selectedModalImage && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 sm:p-6 backdrop-blur-md animate-fadeIn"
            onClick={() => setSelectedModalImage(null)}
          >
            <div
              className="relative max-w-6xl w-full max-h-[92vh] flex flex-col items-center justify-center bg-[#080A09] rounded-2xl border border-[#C7A35A]/50 p-3 sm:p-5 shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full flex items-center justify-between pb-3 border-b border-[#C7A35A]/20 px-2">
                <span className="font-serif text-sm sm:text-base text-[#F4F1EA] truncate">
                  {selectedModalImage.title}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedModalImage(null)}
                  className="rounded-full p-1.5 text-[#A9AEA9] hover:text-[#F4F1EA] hover:bg-[#141A16] transition-colors"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="relative w-full overflow-auto max-h-[82vh] flex items-center justify-center p-2">
                <img
                  src={selectedModalImage.src}
                  alt={selectedModalImage.title}
                  className="max-h-[80vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
};
