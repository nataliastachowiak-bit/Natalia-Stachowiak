import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Upload, Layers, Workflow, Sparkles, BriefcaseBusiness, GraduationCap, Target, UsersRound, ArrowUpRight, Clapperboard } from 'lucide-react';
import { Language, MediaAssets, ProjectData } from '../types';
import { NATALIA_BUSINESS_PORTRAIT } from '../data/assetRegistry';
import { PageTransition } from '../components/PageTransition';
import { resolveAssetUrl } from '../utils/assetPath';

interface HomePageProps {
  currentLang: Language;
  mediaAssets: MediaAssets;
  onUploadMedia?: (key: string) => void;
  onEditProjectLink?: (project: ProjectData) => void;
  isReadOnly?: boolean;
}

export const HomePage: React.FC<HomePageProps> = ({
  currentLang,
  mediaAssets,
  onUploadMedia,
  isReadOnly = false,
}) => {

  // Authentic original business portrait (black hair, black blazer, white top, green background) across desktop & mobile
  const portraitSrc = (mediaAssets.heroPortrait && !mediaAssets.heroPortrait.includes('hero_portrait.jpg'))
    ? mediaAssets.heroPortrait
    : NATALIA_BUSINESS_PORTRAIT;
  const desktopPortraitSrc = portraitSrc;
  const mobilePortraitSrc = portraitSrc;
  const optimizedMobilePortrait480 = resolveAssetUrl('/images/natalia-business-portrait-480.webp');
  const optimizedMobilePortrait960 = resolveAssetUrl('/images/natalia-business-portrait-960.webp');
  const useOptimizedPortrait = portraitSrc === NATALIA_BUSINESS_PORTRAIT;

  const t = {
    de: {
      subLocation: 'Bielefeld · Produkt & Innovation',
      badge: 'Digitales Produktmanagement & KI · Bielefeld',
      headlinePart1: 'Komplexität verstehen.',
      headlinePart2: 'Zukunft gestalten.',
      description: 'Ich verbinde wissenschaftliche Analyse und technische Praxiserfahrung mit unternehmerischem Denken. Von der Problemvalidierung bis zum digitalen Prototyp entwickle ich Lösungen für effizientere Prozesse und einen gezielten Ressourceneinsatz.\nKI nutze ich dort, wo sie einen konkreten Mehrwert bietet.',
      ctaContact: 'Kontakt aufnehmen',
      ctaWork: 'MEINE PROJEKTE ENTDECKEN →',
      ctaAbout: 'ÜBER MICH',
      selectedWorkBadge: 'AUSGEWÄHLTE PRODUKTE',
      selectedWorkTitle: 'Ausgewählte Produkte & Fallstudien',
      viewAll: 'Alle Fallstudien ansehen',
      viewCaseStudy: 'CASE STUDY ANSEHEN →',
      journeyEyebrow: 'MY JOURNEY',
      journeyTitle: 'Different disciplines. One direction.',
      journeySubtitle: 'Wissenschaft, Unternehmertum und Industrieerfahrung – heute für technische und digitale Produkte genutzt.',
      journeyCta: 'MEINE JOURNEY ENTDECKEN →',
    },
    en: {
      subLocation: 'Bielefeld · Product & Innovation',
      badge: 'Digital & AI Product Management · Bielefeld',
      headlinePart1: 'Understanding complexity.',
      headlinePart2: 'Shaping the future.',
      description: 'I combine scientific analysis and practical technical experience with entrepreneurial thinking. From problem validation to digital prototypes, I develop solutions for more efficient processes and resource use.\nI apply AI where it offers tangible value.',
      ctaContact: 'Get in touch',
      ctaWork: 'VIEW MY WORK →',
      ctaAbout: 'ABOUT ME',
      selectedWorkBadge: 'SELECTED PRODUCTS',
      selectedWorkTitle: 'Selected Products & Case Studies',
      viewAll: 'View all case studies',
      viewCaseStudy: 'VIEW CASE STUDY →',
      journeyEyebrow: 'MY JOURNEY',
      journeyTitle: 'Different disciplines. One direction.',
      journeySubtitle: 'Science, entrepreneurship and industry experience applied to technical and digital products.',
      journeyCta: 'EXPLORE MY JOURNEY →',
    },
    pl: {
      subLocation: 'Bielefeld · Produkty i innowacje',
      badge: 'Zarządzanie produktami cyfrowymi i AI · Bielefeld',
      headlinePart1: 'Rozumieć złożoność.',
      headlinePart2: 'Kształtować przyszłość.',
      description: 'Łączę analizę naukową i doświadczenie techniczne z myśleniem przedsiębiorczym. Od weryfikacji problemu po cyfrowe prototypy tworzę rozwiązania wspierające efektywność procesów i wykorzystanie zasobów.\nAI stosuję tam, gdzie przynosi konkretną wartość.',
      ctaContact: 'Skontaktuj się',
      ctaWork: 'ODKRYJ MOJE PROJEKTY →',
      ctaAbout: 'O MNIE',
      selectedWorkBadge: 'WYBRANE PRODUKTY',
      selectedWorkTitle: 'Wybrane produkty i studia przypadków',
      viewAll: 'Zobacz wszystkie case studies',
      viewCaseStudy: 'ZOBACZ CASE STUDY →',
      journeyEyebrow: 'MY JOURNEY',
      journeyTitle: 'Different disciplines. One direction.',
      journeySubtitle: 'Nauka, przedsiębiorczość i doświadczenie przemysłowe w rozwoju produktów technicznych i cyfrowych.',
      journeyCta: 'POZNAJ MOJĄ DROGĘ →',
    },
  }[currentLang];

  return (
    <PageTransition>
      <div className="relative w-full flex-grow px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-3 sm:py-4 lg:py-3 space-y-3">
        {/* Subtle Ambient Background Accents */}
        <div className="pointer-events-none absolute top-20 left-1/4 -translate-x-1/2 h-96 w-96 rounded-full bg-[#0F5C46]/15 blur-[160px]" />
        <div className="pointer-events-none absolute top-40 right-1/4 h-96 w-96 rounded-full bg-[#C7A35A]/10 blur-[160px]" />

        {/* 1. HERO SECTION: Image Left, Messaging Right */}
        <section className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 xl:gap-8 items-center rounded-3xl border border-[#C7A35A]/20 bg-gradient-to-br from-[#101714] via-[#080A09] to-[#063D2F]/20 p-5 sm:p-6 lg:p-5">
          {/* Left Column: Original Portrait */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start min-w-0">
            <div className="relative group max-w-[250px] sm:max-w-[320px] lg:max-w-[300px] xl:max-w-[320px] w-full">
              {/* Elegant Frame with subtle gold accent */}
              <div
                className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#C7A35A]/40 bg-[#101412] shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
                style={{ aspectRatio: '3 / 4' }}
              >
                <picture>
                  {/* Desktop viewports (min-width: 1024px): retain existing desktop portrait assignment */}
                  <source media="(min-width: 1024px)" srcSet={desktopPortraitSrc} />
                  {/* Smaller compressed photos for mobile Safari; retain full original on desktop. */}
                  {useOptimizedPortrait && (
                    <source media="(max-width: 1023px)" type="image/webp" srcSet={`${optimizedMobilePortrait480} 480w, ${optimizedMobilePortrait960} 960w`} sizes="(max-width: 640px) 280px, 320px" />
                  )}
                  {/* Mobile & tablet viewports: authentic business portrait */}
                  <img
                    src={mobilePortraitSrc}
                    alt="Natalia Stachowiak"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    onError={(e) => {
                      // Avoid an endless reload loop if the portrait is unavailable.
                      e.currentTarget.onerror = null;
                    }}
                    className="h-full w-full object-cover object-[center_top] transition-transform duration-700 group-hover:scale-105"
                  />
                </picture>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A09]/80 via-transparent to-transparent" />
                
                {/* Optional change image button on hover when editable */}
                {!isReadOnly && onUploadMedia && (
                  <button
                    type="button"
                    onClick={() => onUploadMedia('heroPortrait')}
                    className="absolute top-3 right-3 flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#C7A35A]/50 bg-[#080A09]/90 px-3 py-1.5 text-xs font-medium text-[#C7A35A] shadow-lg backdrop-blur-md opacity-0 transition-opacity duration-200 group-hover:opacity-100 hover:bg-[#0F5C46] hover:text-white z-20"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    <span>Bild ändern</span>
                  </button>
                )}

                {/* Subtle Name Tag */}
                <div className="absolute bottom-4 left-4 right-4 text-center sm:text-left">
                  <span className="font-serif text-base font-medium text-[#F4F1EA] block">Natalia Stachowiak</span>
                  <span className="font-sans text-xs text-[#E4C780] leading-snug">{t.subLocation}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Messaging & CTAs */}
          <div className="lg:col-span-8 min-w-0 space-y-3 lg:space-y-2.5 [container-type:inline-size]">
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C7A35A]" />
                <div className="min-w-0 font-sans text-sm font-medium leading-snug text-[#E4C780]">
                  {t.badge}
                </div>
              </div>

              <h1 className="font-serif text-[clamp(0.75rem,4.75cqi,2.85rem)] font-normal tracking-tight text-[#F4F1EA] leading-[1.15] whitespace-nowrap">
                {t.headlinePart1}{' '}
                <span className="italic text-[#C7A35A]">{t.headlinePart2}</span>
              </h1>
            </div>

            <p lang={currentLang} className="font-sans text-sm sm:text-base leading-[1.55] text-[#D1D5D1] text-justify [hyphens:none] [overflow-wrap:normal] [word-break:normal]">
              {t.description.split('\n').map((line, index) => <React.Fragment key={index}>{index > 0 && <br />}{line}</React.Fragment>)}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5" aria-label={currentLang==='de'?'Qualifikationen':currentLang==='pl'?'Kwalifikacje':'Qualifications'}>
              {[
                {icon:BriefcaseBusiness,value:currentLang==='de'?'12 Jahre':currentLang==='pl'?'12 lat':'12 years',label:currentLang==='de'?'Unternehmertum':currentLang==='pl'?'Przedsiębiorczość':'Entrepreneurship',detail:currentLang==='de'?'Unternehmensführung':currentLang==='pl'?'Zarządzanie firmą':'Business leadership',to:'/journey'},
                {icon:GraduationCap,value:'M.Sc.',label:currentLang==='de'?'Chemie':currentLang==='pl'?'Chemia':'Chemistry',detail:currentLang==='de'?'Umweltschutz (Aufbaustudium)':currentLang==='pl'?'Ochrona środowiska (studia podyplomowe)':'Environmental protection (postgraduate studies)',to:'/about'},
                {icon:UsersRound,value:'PSM I',label:'Scrum Master',detail:'Scrum.org',to:'/certificates'},
                {icon:Target,value:'PSPO I',label:'Product Owner',detail:'Scrum.org',to:'/certificates'}
              ].map(({icon:Icon,value,label,detail,to})=><Link key={value} to={to} className="group relative isolate flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#C7A35A]/35 bg-gradient-to-br from-[#16392C] via-[#111F19] to-[#101714] px-3 py-2 lg:px-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E4C780] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C780] motion-reduce:transform-none">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E4C780]/80 to-transparent"/>
                <div className="flex items-center justify-between gap-1">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#C7A35A]/35 bg-[#C7A35A]/10 text-[#E4C780]"><Icon className="h-4 w-4" aria-hidden="true"/></span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#E4C780]/75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true"/>
                </div>
                <p className="mt-1.5 font-serif text-2xl xl:text-[26px] font-semibold leading-none text-[#E4C780]">{value}</p>
                <p className="mt-1.5 text-xs font-semibold leading-snug text-[#F4F1EA] break-words">{label}</p>
                <p className="mt-auto pt-1 text-[11px] leading-snug text-[#C2CFC5] break-words">{detail}</p>
              </Link>)}
            </div>
            <div className="border-l-2 border-[#C7A35A] pl-3 sm:pl-4 py-1">
              <p className="text-xs sm:text-sm font-semibold text-[#E4C780]">{currentLang==='de'?'Zielrollen':currentLang==='pl'?'Role docelowe':'Target roles'}</p>
              <p className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-base xl:text-lg font-semibold leading-snug text-[#F4F1EA]">
                <span>{currentLang==='de'?'Product Managerin':'Product Manager'}</span>
                <span aria-hidden="true" className="text-[#C7A35A]">·</span><span>Product Owner</span>
                <span aria-hidden="true" className="text-[#C7A35A]">·</span><span>{currentLang==='de'?'Innovation Managerin':'Innovation Manager'}</span>
              </p>
              <p className="mt-1 text-sm leading-snug text-[#D1D5D1]">{currentLang==='de'?'Technische, digitale & KI-Produkte':currentLang==='pl'?'Produkty techniczne, cyfrowe i AI':'Technical, digital & AI products'}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {[
                {icon:Sparkles,title:currentLang==='de'?'KI & Innovation':currentLang==='pl'?'AI i innowacje':'AI & Innovation',detail:currentLang==='de'?'Ressourcenverluste bei Sanierungen vermeiden':currentLang==='pl'?'Ograniczanie strat zasobów przy renowacji':'Reduce resource waste in renovations',project:'ResourceLoop AI',subtitle:currentLang==='de'?'IHK · Bauteilscan & fundierter Variantenvergleich':currentLang==='pl'?'IHK · Skanowanie i porównanie wariantów':'IHK · Component scanning & informed option comparison',to:'/projects#resourceloop'},
                {icon:Layers,title:currentLang==='de'?'Produktmanagement':currentLang==='pl'?'Zarządzanie produktami':'Product Management',detail:currentLang==='de'?'Verstreute Erkenntnisse in fundierte Produktentscheidungen übersetzen':currentLang==='pl'?'Przekładanie rozproszonych wniosków na uzasadnione decyzje produktowe':'Turn fragmented insights into informed product decisions',project:'ASPM AI',subtitle:currentLang==='de'?'Research, Evidenz, Priorisierung & Roadmap in einem System':currentLang==='pl'?'Badania, dowody, priorytety i roadmapa w jednym systemie':'Research, evidence, prioritisation & roadmaps in one system',to:'/projects/aspm-ai'},
                {icon:Workflow,title:currentLang==='de'?'Digitale Transformation':currentLang==='pl'?'Transformacja cyfrowa':'Digital Transformation',detail:currentLang==='de'?'Kritische IT-Störungen nachvollziehbar steuern':currentLang==='pl'?'Przejrzyste zarządzanie krytycznymi incydentami IT':'Manage critical IT incidents with traceability',project:'Industrial Service Intelligence',subtitle:currentLang==='de'?'ServiceNow · Regelbasierte Eskalation & SLA':currentLang==='pl'?'ServiceNow · Eskalacja regułowa i SLA':'ServiceNow · Rule-based escalation & SLA',to:'/projects#servicenow-isi'},
                {icon:Clapperboard,title:currentLang==='de'?'Digitale Consumer-Produkte':currentLang==='pl'?'Cyfrowe produkty konsumenckie':'Digital Consumer Products',detail:currentLang==='de'?'Schluss mit endloser Filmsuche und Auswahlstress':currentLang==='pl'?'Koniec niekończącego się szukania i stresu wyboru':'Tackle endless browsing and choice overload',project:'GAIN V2.0',subtitle:currentLang==='de'?'LIVE · Filmwürfel, Swipe & gemeinsames Matching':currentLang==='pl'?'LIVE · Losowanie, swipe i dopasowanie grupowe':'LIVE · Movie dice, swipe & group matching',to:'/projects/gain'}
              ].map(({icon: Icon,title,detail,project,subtitle,to},index)=><Link key={title} to={to} className={`group flex min-w-0 flex-col rounded-xl border bg-[#101714] p-2.5 lg:p-2 transition-colors hover:border-[#E4C780] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C7A35A] ${index===0?'border-[#C7A35A]/60':'border-[#C7A35A]/25'}`}>
                <Icon className="h-4 w-4 text-[#E4C780] mb-1.5" aria-hidden="true"/>
                <h2 className="text-xs font-semibold leading-snug text-[#F4F1EA] break-words">{title}</h2><p className="mt-1 mb-1.5 text-[11px] leading-snug text-[#D1D5D1]">{detail}</p>
                <span className="mt-auto flex min-h-[62px] items-start justify-between gap-1 border-t border-[#C7A35A]/20 pt-1.5 text-xs font-medium text-[#E4C780]"><span className="min-w-0"><span className="block leading-snug">{project}</span>{subtitle && <span className="mt-1 block text-[11px] font-normal leading-snug text-[#D1D5D1]">{subtitle}</span>}</span><ArrowRight className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true"/></span>
              </Link>)}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Link
                to="/projects"
                className="inline-flex min-h-[42px] items-center gap-2.5 rounded-full bg-[#0F5C46] px-4 py-2 font-sans text-xs font-semibold tracking-wider text-[#F4F1EA] transition-all duration-300 hover:bg-[#148B78] hover:shadow-[0_0_20px_rgba(15,92,70,0.4)] uppercase"
              >
                <span>{t.ctaWork}</span>
              </Link>

              <Link
                to="/contact"
                className="inline-flex min-h-[42px] items-center gap-2.5 rounded-full border border-[#C7A35A]/50 bg-transparent px-4 py-2 font-sans text-xs font-semibold tracking-wider text-[#F4F1EA] transition-all duration-300 hover:border-[#C7A35A] hover:bg-[#101412] uppercase"
              >
                <span>{t.ctaContact}</span>
              </Link>
            </div>
          </div>
        </section>


        <div className="relative z-10 rounded-xl border border-[#C7A35A]/25 bg-[#101714] px-4 py-2 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0"><p className="text-sm font-semibold text-[#F4F1EA]">{currentLang==='de'?'Arbeitsweise & Kompetenzen':currentLang==='pl'?'Metody pracy i kompetencje':'Methods & capabilities'}</p><p className="mt-1 text-xs text-[#D1D5D1]">{currentLang==='de'?'Methoden, Fallstudien und praktische Nachweise.':currentLang==='pl'?'Metody, studia przypadków i praktyczne dowody.':'Methods, case studies and practical evidence.'}</p></div>
          <div className="flex flex-wrap gap-3"><Link to="/how-i-work" className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#E4C780] hover:underline">{currentLang==='de'?'Arbeitsweise':currentLang==='pl'?'Metody pracy':'How I work'}<ArrowRight className="h-4 w-4" aria-hidden="true"/></Link><Link to="/how-i-work#skills-evidence" className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#C7A35A]/40 px-3 py-2 text-sm font-medium text-[#E4C780] hover:bg-[#063D2F]">{currentLang==='de'?'Kompetenznachweise':currentLang==='pl'?'Dowody kompetencji':'Skills evidence'}<ArrowRight className="h-4 w-4" aria-hidden="true"/></Link></div>
        </div>

      </div>
    </PageTransition>
  );
};
