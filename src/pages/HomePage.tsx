import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Upload, Download, Layers, Workflow, Sparkles } from 'lucide-react';
import { Language, MediaAssets, ProjectData } from '../types';
import { NATALIA_BUSINESS_PORTRAIT } from '../data/assetRegistry';
import { PageTransition } from '../components/PageTransition';
import { downloadCvDocument } from '../utils/cvHelper';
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
      subLocation: 'Bielefeld · Produktmanagement & Innovation',
      badge: 'PRODUCT MANAGEMENT · DIGITAL & AI INNOVATION · DIGITAL TRANSFORMATION · PROCESS OPTIMIZATION',
      headlinePart1: 'Turning complexity',
      headlinePart2: 'into intelligent products.',
      description: 'Ich verbinde Wissenschaft, Unternehmertum und Technologie, um technische und digitale Produkte zu entwickeln, Prozesse zu optimieren und KI in wirtschaftlichen Nutzen zu übersetzen.',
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
      subLocation: 'Bielefeld · Product Management & Innovation',
      badge: 'PRODUCT MANAGEMENT · DIGITAL & AI INNOVATION · DIGITAL TRANSFORMATION · PROCESS OPTIMIZATION',
      headlinePart1: 'Turning complexity',
      headlinePart2: 'into intelligent products.',
      description: 'I connect science, entrepreneurship and technology to develop technical and digital products, optimise processes and translate AI into business value.',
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
      subLocation: 'Bielefeld · Zarządzanie Produktami i Innowacje',
      badge: 'PRODUCT MANAGEMENT · DIGITAL & AI INNOVATION · DIGITAL TRANSFORMATION · PROCESS OPTIMIZATION',
      headlinePart1: 'Turning complexity',
      headlinePart2: 'into intelligent products.',
      description: 'Łączę naukę, przedsiębiorczość i technologię, aby rozwijać produkty techniczne i cyfrowe, optymalizować procesy i przekładać AI na wartość biznesową.',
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
      <div className="relative w-full flex-grow px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-4 sm:py-5 space-y-3 sm:space-y-4">
        {/* Subtle Ambient Background Accents */}
        <div className="pointer-events-none absolute top-20 left-1/4 -translate-x-1/2 h-96 w-96 rounded-full bg-[#0F5C46]/15 blur-[160px]" />
        <div className="pointer-events-none absolute top-40 right-1/4 h-96 w-96 rounded-full bg-[#C7A35A]/10 blur-[160px]" />

        {/* 1. HERO SECTION: Image Left, Messaging Right */}
        <section className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center rounded-3xl border border-[#C7A35A]/15 bg-gradient-to-br from-[#101714] via-[#080A09] to-[#063D2F]/20 p-4 sm:p-5 lg:p-6">
          {/* Left Column: Original Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end lg:order-2">
            <div className="relative group max-w-[240px] sm:max-w-[300px] lg:max-w-[300px] w-full">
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
                  <span className="font-sans text-[11px] text-[#C7A35A] tracking-wider uppercase">{t.subLocation}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Messaging & CTAs */}
          <div className="lg:col-span-7 space-y-3 lg:order-1">
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C7A35A]" />
                <div className="flex min-w-0 flex-col gap-0.5 font-sans text-[11px] sm:text-xs font-semibold tracking-[0.16em] sm:tracking-[0.21em] leading-[1.4] text-[#C7A35A] uppercase" aria-label={t.badge}>
                  <span className="block sm:whitespace-nowrap">PRODUCT MANAGEMENT · DIGITAL &amp; AI INNOVATION</span>
                  <span className="block">DIGITAL TRANSFORMATION · PROCESS OPTIMIZATION</span>
                </div>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#F4F1EA] leading-[1.05]">
                {t.headlinePart1} <br />
                <span className="italic text-[#C7A35A]">{t.headlinePart2}</span>
              </h1>
            </div>

            <p className="font-sans text-sm sm:text-base leading-relaxed text-[#A9AEA9] max-w-xl">
              {t.description}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                {icon: Layers, title:'Product Management', detail: currentLang === 'de' ? 'Strategie · Discovery · MVP' : currentLang === 'pl' ? 'Strategia · Discovery · MVP' : 'Strategy · Discovery · MVP'},
                {icon: Workflow, title: currentLang === 'de' ? 'Prozessoptimierung' : currentLang === 'pl' ? 'Optymalizacja procesów' : 'Process Optimization', detail:'BPM · Digital Transformation'},
                {icon: Sparkles, title:'AI & Innovation', detail: currentLang === 'de' ? 'KI · Automatisierung' : currentLang === 'pl' ? 'AI · Automatyzacja' : 'AI · Automation'}
              ].map(({icon: Icon,title,detail}) => <div key={title} className="rounded-xl border border-[#C7A35A]/20 bg-[#101714] p-3 transition-colors hover:border-[#C7A35A]/60">
                <Icon className="h-5 w-5 text-[#C7A35A] mb-2" aria-hidden="true"/>
                <h2 className="text-sm font-semibold text-[#F4F1EA]">{title}</h2><p className="mt-1 text-[11px] leading-relaxed text-[#B9C4BD]">{detail}</p>
              </div>)}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#D6B15E]">
              <span>{currentLang === 'de' ? '12 Jahre Unternehmertum' : currentLang === 'pl' ? '12 lat przedsiębiorczości' : '12 years entrepreneurship'}</span>
              <span>M.Sc. · {currentLang === 'de' ? 'Chemie' : currentLang === 'pl' ? 'Chemia' : 'Chemistry'}</span>
              <Link to="/certificates" className="hover:underline focus-visible:ring-2 focus-visible:ring-[#C7A35A]">PSPO I · PSM I ↗</Link>
              <span>Sustainability · Circular Economy</span>
            </div>
            <p className="text-xs leading-relaxed text-[#B9C4BD]">{currentLang === 'de' ? 'Berufsziel: Product Managerin (technische, digitale & KI-Produkte) · Product Owner · Innovation Managerin' : currentLang === 'pl' ? 'Cel zawodowy: Product Manager (produkty techniczne, cyfrowe i AI) · Product Owner · Innovation Manager' : 'Target roles: Product Manager (technical, digital & AI products) · Product Owner · Innovation Manager'}</p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Link
                to="/projects"
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[#0F5C46] px-4 py-3 font-sans text-xs font-semibold tracking-wider text-[#F4F1EA] transition-all duration-300 hover:bg-[#148B78] hover:shadow-[0_0_20px_rgba(15,92,70,0.4)] uppercase"
              >
                <span>{t.ctaWork}</span>
              </Link>

              <Link
                to="/about"
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-[#C7A35A]/50 bg-transparent px-4 py-3 font-sans text-xs font-semibold tracking-wider text-[#F4F1EA] transition-all duration-300 hover:border-[#C7A35A] hover:bg-[#101412] uppercase"
              >
                <span>{t.ctaAbout}</span>
              </Link>
              <button
                type="button"
                onClick={() => void downloadCvDocument()}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#C7A35A]/50 bg-transparent px-4 py-3 font-sans text-xs font-semibold tracking-wider text-[#F4F1EA] hover:border-[#C7A35A] hover:bg-[#101412] uppercase transition-colors"
              >
                <Download className="h-4 w-4 text-[#C7A35A]" />
                <span>{currentLang === 'de' ? 'Lebenslauf herunterladen' : currentLang === 'pl' ? 'Pobierz CV' : 'Download CV'}</span>
              </button>
            </div>
          </div>
        </section>


        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-2">
          <Link to="/projects#resourceloop" className="sm:col-span-2 min-w-0 flex items-center justify-between gap-3 rounded-xl border border-[#C7A35A]/60 bg-[#101714] px-4 py-2 hover:border-[#C7A35A]">
            <div><p className="text-[10px] font-semibold uppercase tracking-wider text-[#C7A35A]">{currentLang==='de'?'Hauptreferenz · IHK-Projekt':currentLang==='pl'?'Główne studium przypadku · IHK':'Featured case study · IHK project'}</p><h2 className="font-serif text-xl text-[#F4F1EA]">ResourceLoop AI</h2><p className="text-xs text-[#B9C4BD]">{currentLang==='de'?'Discovery, Sanierungsentscheidungen und MVP-Entwicklung':currentLang==='pl'?'Discovery, decyzje remontowe i rozwój MVP':'Discovery, renovation decisions and MVP development'}</p></div><ArrowRight className="h-5 w-5 shrink-0 text-[#C7A35A]" aria-hidden="true"/>
          </Link>
          <Link to="/projects/aspm-ai" className="min-w-0 flex items-center justify-between gap-3 rounded-xl border border-[#C7A35A]/25 bg-[#101714] px-4 py-2 hover:border-[#C7A35A]"><div><h2 className="font-serif text-lg text-[#F4F1EA]">ASPM AI ♦</h2><p className="text-xs text-[#B9C4BD]">{currentLang==='de'?'Eigenständiges digitales Produkt':currentLang==='pl'?'Niezależny produkt cyfrowy':'Independent digital product'}</p></div><ArrowRight className="h-5 w-5 shrink-0 text-[#C7A35A]" aria-hidden="true"/></Link>
        </div>
        <Link to="/how-i-work" className="relative z-10 inline-flex items-center gap-2 text-xs font-medium text-[#C7A35A] hover:underline">How I Work <ArrowRight className="h-3 w-3" aria-hidden="true"/></Link>

      </div>
    </PageTransition>
  );
};
