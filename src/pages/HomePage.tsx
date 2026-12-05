import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Upload, Download } from 'lucide-react';
import { Language, MediaAssets, ProjectData } from '../types';
import { LOCKED_ASSETS, HOME_MAIN_IMAGE, NATALIA_BUSINESS_PORTRAIT, getLockedAsset } from '../data/assetRegistry';
import { PROJECTS } from '../data/portfolioData';
import { getProjectPath } from '../utils/projectRoutes';
import { PageTransition } from '../components/PageTransition';
import { AspmProductFeature } from '../components/AspmProductFeature';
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
  // Curate cross-industry examples: industrial B2B, consumer UX / experimentation and digital service design.
  // ResourceLoop AI is featured separately above this list.
  const previewProjects = ['environix', 'circulartwin-ai', 'gain']
    .map((id) => PROJECTS.find((project) => project.id === id))
    .filter((project): project is ProjectData => Boolean(project));

  const t = {
    de: {
      subLocation: 'Bielefeld · Produktmanagement & Innovation',
      badge: 'PRODUCT MANAGEMENT · DIGITAL & AI INNOVATION · DIGITAL TRANSFORMATION · PROCESS OPTIMIZATION',
      headlinePart1: 'Turning problems',
      headlinePart2: 'into products.',
      description: 'Ich verbinde zwölf Jahre unternehmerische Führungserfahrung, naturwissenschaftliche Expertise und industrielle Praxis mit Produktmanagement, digitaler Transformation und KI. Mein Fokus liegt auf wirtschaftlich tragfähigen, kundenorientierten und nachhaltigen technischen und digitalen Produkten.',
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
      headlinePart1: 'Turning problems',
      headlinePart2: 'into products.',
      description: 'I combine twelve years of entrepreneurial leadership, scientific expertise and industrial experience with product management, digital transformation and AI. My focus is on commercially viable, customer-oriented and sustainable technical and digital products.',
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
      headlinePart1: 'Turning problems',
      headlinePart2: 'into products.',
      description: 'Łączę dwanaście lat prowadzenia firmy, wiedzę naukową i doświadczenie przemysłowe z zarządzaniem produktami, transformacją cyfrową i AI. Koncentruję się na rentownych, zorientowanych na klienta i zrównoważonych produktach technicznych oraz cyfrowych.',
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
      <div className="relative w-full flex-grow px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-8 sm:py-14 space-y-16 sm:space-y-24">
        {/* Subtle Ambient Background Accents */}
        <div className="pointer-events-none absolute top-20 left-1/4 -translate-x-1/2 h-96 w-96 rounded-full bg-[#0F5C46]/15 blur-[160px]" />
        <div className="pointer-events-none absolute top-40 right-1/4 h-96 w-96 rounded-full bg-[#C7A35A]/10 blur-[160px]" />

        {/* 1. HERO SECTION: Image Left, Messaging Right */}
        <section className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Original Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative group max-w-[280px] sm:max-w-[320px] lg:max-w-[360px] w-full">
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
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C7A35A]" />
                <div className="flex min-w-0 flex-col gap-0.5 font-sans text-[11px] sm:text-xs font-semibold tracking-[0.16em] sm:tracking-[0.21em] leading-[1.4] text-[#C7A35A] uppercase" aria-label={t.badge}>
                  <span className="block sm:whitespace-nowrap">PRODUCT MANAGEMENT · DIGITAL &amp; AI INNOVATION</span>
                  <span className="block">DIGITAL TRANSFORMATION · PROCESS OPTIMIZATION</span>
                </div>
              </div>

              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-[#F4F1EA] leading-[1.05]">
                {t.headlinePart1} <br />
                <span className="italic text-[#C7A35A]">{t.headlinePart2}</span>
              </h1>
            </div>

            <p className="font-sans text-sm sm:text-base leading-relaxed text-[#A9AEA9] max-w-xl">
              {t.description}
            </p>
            <p className="text-sm font-medium leading-relaxed text-[#D6B15E]">{currentLang === 'de' ? 'Berufsziel: Product Managerin (technische, digitale & KI-Produkte) · Product Owner · Innovation Managerin' : currentLang === 'pl' ? 'Cel zawodowy: Product Manager (produkty techniczne, cyfrowe i AI) · Product Owner · Innovation Manager' : 'Target roles: Product Manager (technical, digital & AI products) · Product Owner · Innovation Manager'}</p>


            {/* Agile methods support both technical and digital product management. */}
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
              <span className="rounded-lg border border-[#0F5C46]/50 bg-[#0F5C46]/15 px-3 py-2 font-medium text-[#D1D5DB]">
                Agile Product Development · Scrum
              </span>
              <Link to="/certificates"
                aria-label={currentLang === 'de' ? 'Scrum-Zertifikate PSPO I und PSM I ansehen' : currentLang === 'pl' ? 'Zobacz certyfikaty Scrum PSPO I i PSM I' : 'View Scrum credentials PSPO I and PSM I'}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#C7A35A]/35 px-3 py-2 font-medium text-[#C7A35A] hover:border-[#C7A35A] hover:bg-[#C7A35A]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A35A]">
                <span>PSPO I · PSM I (Scrum.org)</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-lg border border-[#C7A35A]/30 bg-[#C7A35A]/10 px-3 py-2 text-xs sm:text-sm font-medium tracking-wide text-[#C7A35A]">
                Sustainability · Circular Economy
              </span>
            </div>
            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/projects"
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[#0F5C46] px-7 py-3 font-sans text-xs font-semibold tracking-wider text-[#F4F1EA] transition-all duration-300 hover:bg-[#148B78] hover:shadow-[0_0_20px_rgba(15,92,70,0.4)] uppercase"
              >
                <span>{t.ctaWork}</span>
              </Link>

              <Link
                to="/about"
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-[#C7A35A]/50 bg-transparent px-7 py-3 font-sans text-xs font-semibold tracking-wider text-[#F4F1EA] transition-all duration-300 hover:border-[#C7A35A] hover:bg-[#101412] uppercase"
              >
                <span>{t.ctaAbout}</span>
              </Link>
              <button
                type="button"
                onClick={() => void downloadCvDocument()}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#C7A35A]/50 bg-transparent px-6 py-3 font-sans text-xs font-semibold tracking-wider text-[#F4F1EA] hover:border-[#C7A35A] hover:bg-[#101412] uppercase transition-colors"
              >
                <Download className="h-4 w-4 text-[#C7A35A]" />
                <span>{currentLang === 'de' ? 'Lebenslauf herunterladen' : currentLang === 'pl' ? 'Pobierz CV' : 'Download CV'}</span>
              </button>
            </div>
          </div>
        </section>


        <section aria-label={currentLang === 'de' ? 'Mein Kompetenzprofil' : currentLang === 'pl' ? 'Moje kompetencje' : 'My strengths'} className="relative z-10">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#F4F1EA] mb-5">
            {currentLang === 'de' ? 'Drei Perspektiven. Ein Produktfokus.' : currentLang === 'pl' ? 'Trzy perspektywy. Jeden kierunek.' : 'Three perspectives. One product focus.'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { n: '01', title: ['Wissenschaftliche Analyse', 'Scientific analysis', 'Analiza naukowa'], body: ['Hypothesen prüfen, Datenlücken erkennen und Entscheidungen nachvollziehbar machen.', 'Test hypotheses, identify evidence gaps and make decisions traceable.', 'Weryfikowanie hipotez, identyfikacja brakujących danych i uzasadnianie decyzji.'] },
              { n: '02', title: ['Unternehmerische Praxis', 'Entrepreneurial experience', 'Doświadczenie biznesowe'], body: ['Zwölf Jahre Führung eines Produktionsunternehmens: Verantwortung für Prioritäten, Mitarbeitende, Qualität und Wirtschaftlichkeit.', 'Twelve years leading a manufacturing business: responsibility for priorities, people, quality and commercial viability.', 'Dwanaście lat prowadzenia firmy produkcyjnej: odpowiedzialność za priorytety, zespół, jakość i rentowność.'] },
              { n: '03', title: ['Produktstrategie & Innovation', 'Product strategy & innovation', 'Myślenie produktowe'], body: ['Kundenbedürfnisse, Machbarkeit und wirtschaftliche Ziele in Produktkonzepte und testbare MVPs übersetzen.', 'Connect customer needs, feasibility and business goals to product concepts and testable MVPs.', 'Łączenie potrzeb klientów, wykonalności i celów biznesowych w koncepcje produktów oraz testowalne MVP.'] }
            ].map(s => {
              const i = currentLang === 'de' ? 0 : currentLang === 'en' ? 1 : 2;
              return <div key={s.n} className="rounded-2xl border border-[#C7A35A]/20 bg-[#101412] p-5">
                <span className="text-xs font-semibold tracking-wider text-[#C7A35A]">{s.n}</span>
                <h3 className="font-serif text-xl text-[#F4F1EA] mt-2 mb-2">{s.title[i]}</h3>
                <p className="text-sm leading-relaxed text-[#B9C4BD]">{s.body[i]}</p>
              </div>;
            })}
          </div>
        </section>

        {/* Independent learning and enterprise transformation — distinct from certified qualifications. */}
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
              {title:'ServiceNow · ITSM', status:['Lernkurs läuft','Course in progress','Kurs w toku'], body:['Grundlagen des IT-Service-Managements; konzeptionelle Übungen zu ServiceNow, Prozessoptimierung und SAP-Integration.','IT service management fundamentals; conceptual exercises in ServiceNow, process optimization and SAP integration.','Podstawy zarządzania usługami IT; ćwiczenia koncepcyjne z ServiceNow, optymalizacji procesów i integracji SAP.']},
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

        {/* Featured current product case study */}
        <section className="relative z-10 rounded-2xl border border-[#C7A35A]/45 bg-gradient-to-r from-[#0F5C46]/25 to-[#101412] p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#D6B15E]">Featured Case Study · ResourceLoop AI</p>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#F4F1EA]">{currentLang === 'de' ? 'Bessere Entscheidungen für zirkuläre Sanierung' : currentLang === 'pl' ? 'Lepsze decyzje w cyrkularnej renowacji' : 'Better decisions for circular renovation'}</h2>
              <p className="text-sm text-[#D1D5DB] leading-relaxed">
                {currentLang === 'de' ? 'Von der Problem Discovery zum Scan-to-Decision-Demonstrator: Bauteile erfassen, Datenlücken erkennen und Sanierungsoptionen nachvollziehbar vergleichen.' : currentLang === 'pl' ? 'Od odkrywania problemu do demonstratora Scan-to-Decision: dokumentacja elementów, luk w danych i porównanie scenariuszy.' : 'From problem discovery to a Scan-to-Decision demonstrator: document components, flag missing evidence and compare renovation options.'}
              </p>
              <p className="text-xs text-[#A9AEA9]">{currentLang === 'de' ? 'IHK-Projekt · Konzept & Demonstrator · Validierung läuft' : currentLang === 'pl' ? 'Projekt IHK · koncepcja i demonstrator · walidacja trwa' : 'IHK project · concept and demonstrator · validation ongoing'}</p>
            </div>
            <Link to="/projects#resourceloop" className="inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-full bg-[#0F5C46] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#F4F1EA] hover:bg-[#148B78]">
              {currentLang === 'de' ? 'Fallstudie ansehen →' : currentLang === 'pl' ? 'Zobacz studium →' : 'View case study →'}
            </Link>
          </div>
        </section>

        {/* Independent product — sibling of ResourceLoop, not nested in its case study */}
        <AspmProductFeature currentLang={currentLang} />

        {/* 2. SELECTED WORK PREVIEW */}
        <section className="relative z-10 border-t border-[#C7A35A]/15 pt-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C7A35A]" />
                <span className="font-sans text-[11px] sm:text-xs font-semibold tracking-[0.25em] text-[#C7A35A] uppercase">
                  {t.selectedWorkBadge}
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#F4F1EA] tracking-tight">
                {t.selectedWorkTitle}
              </h2>
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-2 font-sans text-xs font-semibold tracking-wider text-[#C7A35A] hover:text-[#F4F1EA] transition-colors uppercase"
            >
              <span>{t.viewAll}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Three cross-industry selected project cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {previewProjects.map((p) => {
              const fallbackImg = getLockedAsset(p.mediaKey);
              const imgSrc = mediaAssets[p.mediaKey as keyof MediaAssets] || fallbackImg;

              return (
                <Link
                  key={p.id}
                  to={getProjectPath(p)}
                  aria-label={currentLang === 'de' ? 'Fallstudie ' + p.name : currentLang === 'pl' ? 'Studium ' + p.name : 'Case study ' + p.name}
                  className="group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A35A] rounded-2xl border border-[#0F5C46]/30 bg-[#101412] p-4 transition-all duration-300 hover:border-[#C7A35A] hover:bg-[#141A16] flex flex-col justify-between shadow-[0_6px_25px_rgba(0,0,0,0.5)]"
                >
                  <div>
                    <div
                      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#C7A35A]/20 bg-[#080A09]"
                      style={{ aspectRatio: '16 / 10' }}
                    >
                      <img
                        src={imgSrc}
                        alt={p.name}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src = fallbackImg;
                        }}
                        className={`h-full w-full ${p.id === 'du-bist-nicht-zu-viel' ? 'object-contain p-2' : 'object-cover object-center'} transition-transform duration-500 group-hover:scale-105`}
                      />
                      <div className="absolute top-2.5 left-2.5 rounded bg-[#080A09]/85 px-2 py-0.5 text-xs font-mono font-bold text-[#C7A35A] border border-[#C7A35A]/20">
                        {p.number.startsWith('0') ? p.number : `0${p.number}`}
                      </div>
                    </div>

                    <div className="mt-3.5">
                      <h3 className="font-serif text-lg font-medium text-[#F4F1EA] group-hover:text-[#C7A35A] transition-colors truncate">
                        {p.name}
                      </h3>
                      <p className="font-sans text-xs text-[#C7A35A] mt-0.5 line-clamp-2">
                        {p.subtitle}
                      </p>

                      {/* Key Competencies Tags */}
                      <div className="mt-2.5 flex flex-wrap gap-1">
                        {p.tags.slice(0, 4).map((tag, idx) => (
                          <span
                            key={idx}
                            className="rounded border border-[#0F5C46]/50 bg-[#063F35]/30 px-1.5 py-0.5 text-[11px] font-mono font-medium text-[#B9C4BD]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <p className="mt-2 text-sm text-[#A9AEA9] line-clamp-2 leading-relaxed">
                        {p.description[currentLang] || p.description.de}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#C7A35A]/15 flex items-center justify-between text-xs font-semibold text-[#C7A35A] group-hover:text-[#F4F1EA] uppercase">
                    <span>{t.viewCaseStudy}</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

      </div>
    </PageTransition>
  );
};
