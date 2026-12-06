import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, ChevronUp, Brain, Lightbulb, Compass } from 'lucide-react';
import { Language, MediaAssets } from '../types';
import { LOCKED_ASSETS, ABOUT_IMAGE } from '../data/assetRegistry';
import { PageTransition } from '../components/PageTransition';
import { BackToPortfolio } from '../components/BackToPortfolio';
import { resolveAssetUrl } from '../utils/assetPath';

import { PersonalStoryDialog } from '../components/PersonalStoryDialog';

const personalNightImage = resolveAssetUrl('/assets/personal-evening.avif');

interface AboutPageProps {
  currentLang: Language;
  mediaAssets: MediaAssets;
  onUploadMedia?: (key: string) => void;
  isReadOnly?: boolean;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  currentLang,
  mediaAssets,
  isReadOnly = false,
}) => {
  const [showMore, setShowMore] = useState(false);
  const [personalStoryOpen, setPersonalStoryOpen] = useState(false);
  const aboutImageSrc = mediaAssets.aboutPortrait || mediaAssets.aboutPhoto || mediaAssets.aboutImage || ABOUT_IMAGE;
  const useOptimizedPortrait = aboutImageSrc === ABOUT_IMAGE;
  const mobileAbout480 = resolveAssetUrl('/images/natalia-about-portrait-480.webp');
  const mobileAbout960 = resolveAssetUrl('/images/natalia-about-portrait-960.webp');

  return (
    <PageTransition>
      <div className="relative w-full flex-grow flex flex-col justify-start px-5 sm:px-8 lg:px-12 max-w-6xl mx-auto py-3 sm:py-4">
        {/* Subtle Ambient Background Accent */}
        <div className="pointer-events-none absolute top-1/3 right-1/4 h-80 w-80 rounded-full bg-[#0F5C46]/12 blur-[140px]" />
        <div className="pointer-events-none absolute bottom-1/4 left-1/4 h-72 w-72 rounded-full bg-[#C7A35A]/10 blur-[130px]" />

        {/* Back to Portfolio */}
        <div className="relative z-10 mb-3 sm:mb-4">
          <BackToPortfolio currentLang={currentLang} />
        </div>

        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start rounded-3xl bg-gradient-to-br from-[#101714]/60 via-transparent to-[#063D2F]/15 p-3 sm:p-4 lg:p-5">
          
          {/* LEFT SIDE: Exact Photograph (Untouched, Clean Editorial Frame) */}
          <div className="lg:col-span-5 flex flex-col items-center gap-4 lg:items-start">
            <div className="relative group max-w-[280px] sm:max-w-[320px] lg:max-w-[360px] xl:max-w-[380px] w-full">
              <div
                className="relative aspect-[1008/947] w-full overflow-hidden rounded-2xl border border-[#C7A35A]/30 bg-[#101412] shadow-[0_20px_45px_rgba(0,0,0,0.85)]"
                style={{ aspectRatio: '1008 / 947' }}
              >
                <picture>
                  <source media="(min-width: 1024px)" srcSet={aboutImageSrc} />
                  {useOptimizedPortrait && (
                    <source media="(max-width: 1023px)" type="image/webp" srcSet={`${mobileAbout480} 480w, ${mobileAbout960} 960w`} sizes="(max-width: 640px) 320px, 360px" />
                  )}
                  <img
                  src={aboutImageSrc}
                  alt="Natalia Stachowiak"
                  loading="eager"
                  decoding="async"
                  onError={(e) => {
                    if (e.currentTarget.getAttribute('src') !== ABOUT_IMAGE) e.currentTarget.src = ABOUT_IMAGE;
                  }}
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  fetchPriority="high"
                />
                </picture>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080A09]/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-center">
                  <p className="font-['Caveat',cursive] text-lg sm:text-xl text-[#C7A35A]">
                    „Different experiences. One direction.“
                  </p>
                </div>
              </div>
            </div>
            {/* Compact personal card immediately beneath portrait, fully clickable. */}
            <button
              type="button"
              onClick={() => setPersonalStoryOpen(true)}
              aria-haspopup="dialog"
              className="group flex w-full max-w-[320px] items-center overflow-hidden rounded-2xl border border-[#C7A35A]/30 bg-[#101412] text-left shadow-[0_12px_32px_rgba(0,0,0,0.38)] transition-all hover:border-[#C7A35A]/75 hover:bg-[#161B17] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C7A35A] sm:max-w-[360px] lg:max-w-[400px] xl:max-w-[440px]"
            >
              <img
                src={personalNightImage}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="h-[80px] w-[100px] shrink-0 object-cover sm:w-[116px]"
              />
              <span className="min-w-0 flex-1 px-4 py-3">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.20em] text-[#C7A35A]">
                  {currentLang === 'de' ? 'PERSÖNLICH' : currentLang === 'pl' ? 'OSOBIŚCIE' : 'PERSONAL'}
                </span>
                <span className="mt-1 block font-serif text-lg leading-tight text-[#F4F1EA] sm:text-xl">
                  {currentLang === 'de' ? 'Der Mensch hinter den Projekten' : currentLang === 'pl' ? 'Człowiek stojący za projektami' : 'The person behind the projects'}
                </span>
                <span className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#C7A35A]">
                  {currentLang === 'de' ? 'Karte öffnen' : currentLang === 'pl' ? 'Otwórz kartę' : 'Open card'}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </span>
            </button>
          </div>

          {/* RIGHT SIDE: Clean Editorial Persona & Biography */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-3 lg:space-y-4">
            
            {/* Small Label */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C7A35A]" />
                <span className="font-sans text-[11px] font-semibold tracking-[0.25em] text-[#C7A35A] uppercase">
                  THE MIND BEHIND THE PRODUCTS
                </span>
              </div>

              {/* Large Editorial Headline */}
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#F4F1EA] leading-[1.15]">
                Curiosity drives me. <br />
                <span className="italic text-[#C7A35A]">Impact inspires me.</span>
              </h1>
            </div>

            <div className="space-y-4">
              <p className="text-sm sm:text-base leading-relaxed text-[#F4F1EA]/90">{currentLang === 'de' ? 'Mich begeistert es, Zusammenhänge zu erkennen, Bestehendes zu hinterfragen und aus komplexen Herausforderungen neue Möglichkeiten zu entwickeln.' : currentLang === 'pl' ? 'Fascynuje mnie odkrywanie powiązań, kwestionowanie utartych schematów i dostrzeganie nowych możliwości w złożonych wyzwaniach.' : 'I love discovering connections, questioning assumptions and finding new possibilities in complex challenges.'}</p>
              <p className="text-sm sm:text-base leading-relaxed text-[#B9C4BD]">{currentLang === 'de' ? 'Ich denke analytisch, handle unternehmerisch und verbinde Kreativität mit Struktur. Technologie ist für mich kein Selbstzweck, sondern ein Werkzeug für sinnvolle Veränderung.' : currentLang === 'pl' ? 'Myślę analitycznie, działam przedsiębiorczo i łączę kreatywność ze strukturą. Technologia jest dla mnie narzędziem sensownej zmiany, a nie celem samym w sobie.' : 'I think analytically, act with an entrepreneurial mindset and connect creativity with structure. Technology is not an end in itself, but a tool for meaningful change.'}</p>
              <div className="grid grid-cols-3 gap-2 border-y border-[#C7A35A]/25 py-4">
                {[
                  {icon:Brain,title:'Think deeper.',sub:currentLang === 'de' ? 'Verstehen' : currentLang === 'pl' ? 'Zrozumieć' : 'Understand'},
                  {icon:Lightbulb,title:'Think different.',sub:currentLang === 'de' ? 'Hinterfragen' : currentLang === 'pl' ? 'Kwestionować' : 'Question'},
                  {icon:Compass,title:'Create value.',sub:currentLang === 'de' ? 'Gestalten' : currentLang === 'pl' ? 'Tworzyć' : 'Create'}
                ].map(({icon:Icon,title,sub}) => <div key={title} className="min-w-0 flex flex-col items-center text-center gap-2">
                  <Icon className="h-6 w-6 text-[#C7A35A]" aria-hidden="true"/>
                  <h2 className="font-serif text-base sm:text-xl leading-tight text-[#F4F1EA]">{title}</h2>
                  <span className="text-[11px] text-[#B9C4BD]">{sub}</span>
                </div>)}
              </div>
            </div>

            {/* Clean Accordion for Additional Personal Biography */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setShowMore(!showMore)}
                aria-expanded={showMore}
                className="group inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#C7A35A] hover:text-[#F4F1EA] transition-colors focus:outline-none"
              >
                <span>
                  {showMore
                    ? (currentLang === 'de' ? 'Weniger anzeigen ↑' : currentLang === 'pl' ? 'Zwiń ↑' : 'Show less ↑')
                    : (currentLang === 'de' ? 'Mehr über mich lesen ↓' : currentLang === 'pl' ? 'Więcej o mnie czytaj ↓' : 'Read more about me ↓')}
                </span>
                {showMore ? (
                  <ChevronUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
                )}
              </button>

              {showMore && (
                <div className="mt-3.5 p-4 sm:p-5 rounded-xl border border-[#C7A35A]/20 bg-[#101412] text-xs sm:text-sm text-[#A9AEA9] leading-relaxed animate-fadeIn space-y-2.5">
                  <div className="space-y-3.5 text-sm sm:text-base leading-relaxed text-[#F4F1EA]/90 font-sans">
              <p>
                {currentLang === 'de' ? (
                  <>
                    Mein Profil verbindet wissenschaftliche Analyse (M.Sc. Chemie), unternehmerische
                    Verantwortung in der Produktion und Projektpraxis mit Produktmanagement und Innovation.
                    Ich interessiere mich für physische und technische Produkte ebenso wie für digitale Lösungen und KI.
                  </>
                ) : currentLang === 'pl' ? (
                  <>
                    Łączę analizę naukową (mgr chemii), doświadczenie w prowadzeniu firmy produkcyjnej
                    i pracy projektowej z zarządzaniem produktami i innowacjami.
                    Interesują mnie produkty techniczne, fizyczne, cyfrowe i AI.
                  </>
                ) : (
                  <>
                    My background combines scientific analysis (M.Sc. Chemistry),
                    entrepreneurial responsibility in manufacturing and project work with product management.
                    I am interested in technical and physical products as well as digital solutions and AI.
                  </>
                )}
              </p>

              <p>
                {currentLang === 'de' ? (
                  <>
                    Ich strukturiere komplexe Herausforderungen, untersuche Kunden- und Nutzerbedürfnisse
                    und berücksichtige technische Machbarkeit und wirtschaftlichen Nutzen.
                    Diese Perspektiven verbinde ich mit Product Discovery und testbaren Produktkonzepten.
                  </>
                ) : currentLang === 'pl' ? (
                  <>
                    Analizuję złożone problemy, badam potrzeby klientów i użytkowników
                    oraz biorę pod uwagę wykonalność techniczną i wartość biznesową.
                    Łączę te perspektywy z Product Discovery i prototypami do testowania.
                  </>
                ) : (
                  <>
                    I structure complex challenges, explore customer and user needs, and consider
                    technical feasibility and commercial value. I bring these perspectives
                    to product discovery and testable product concepts.
                  </>
                )}
              </p>


              <p>
                {currentLang === 'de' ? 'Aus zwölf Jahren Unternehmensführung bei RoNa Art (2007–2019) und meiner Ingenieurstätigkeit bei den Stadtwerken Bad Oeynhausen (04/2023–09/2024) bringe ich eine operative Perspektive auf digitale Transformation und Prozessoptimierung mit. In meiner Weiterbildung vertiefe ich Geschäftsprozessmanagement mit SAP Signavio, ITSM-Grundlagen mit ServiceNow sowie Change Management und Wirtschaftlichkeitsbewertung anhand selbstständiger Fallübungen.' : currentLang === 'pl' ? 'Dwanaście lat prowadzenia RoNa Art (2007–2019) oraz praca inżynierska w Stadtwerke Bad Oeynhausen (04/2023–09/2024) dają mi praktyczną perspektywę na transformację cyfrową i optymalizację procesów. W ramach dalszej nauki rozwijam znajomość SAP Signavio, podstaw ITSM z ServiceNow, zarządzania zmianą i oceny ekonomicznej poprzez samodzielne ćwiczenia.' : 'Twelve years of managing RoNa Art (2007–2019) and engineering experience at Stadtwerke Bad Oeynhausen (04/2023–09/2024) inform my operational perspective on digital transformation and process optimization. My ongoing learning includes SAP Signavio, ServiceNow ITSM fundamentals, change management and economic evaluation through independent case exercises.'}
              </p>
              <p className="text-[#D6B15E]">
                {currentLang === 'de'
                  ? 'Methodisch ergänze ich diese Perspektive mit Agile Product Development, Scrum und iterativer Validierung. Meine Zertifizierungen PSPO I und PSM I (Scrum.org) dokumentieren dieses Fundament.'
                  : currentLang === 'pl'
                  ? 'Uzupełniam to podejście metodami Agile Product Development, Scrum i iteracyjną walidacją. Posiadam certyfikaty Scrum.org: PSPO I i PSM I.'
                  : 'I complement this perspective with Agile Product Development, Scrum and iterative validation. My Scrum.org certifications PSPO I and PSM I document this foundation.'}
              </p>
              <p className="text-[#A9AEA9]">
                {currentLang === 'de' ? (
                  <>
                    Mich interessiert nicht nur, was Technologie möglich macht,
                    sondern vor allem, welchen messbaren Mehrwert sie für Menschen und
                    Unternehmen schafft.
                  </>
                ) : currentLang === 'pl' ? (
                  <>
                    Interesuje mnie nie tylko to, co umożliwia technologia,
                    lecz przede wszystkim wymierna wartość, jaką wnosi dla ludzi i przedsiębiorstw.
                  </>
                ) : (
                  <>
                    I am not just driven by what technology makes possible,
                    but above all by the measurable value and genuine progress it delivers for people and businesses.
                  </>
                )}
              </p>
            </div>
                  <p>
                    {currentLang === 'de' ? (
                      'Als Produktpersönlichkeit schaue ich stets über den Tellerrand einzelner Disziplinen. Ich habe gelernt, komplexe Sachverhalte schnell zu strukturieren, Hypothesen faktenbasiert zu überprüfen und Teams mit Klarheit und Empathie auf ein gemeinsames Ziel auszurichten.'
                    ) : currentLang === 'pl' ? (
                      'Jako osoba produktowa patrzę szeroko poza ramy pojedynczej dyscypliny. Nauczyłam się szybko strukturyzować złożone zagadnienia, weryfikować hipotezy w oparciu o fakty oraz prowadzić zespoły z jasnością i empatią ku wspólnemu celowi.'
                    ) : (
                      'As a product thinker, I naturally look beyond the silos of single disciplines. I have learned to quickly structure complex domains, validate hypotheses with evidence, and align cross-functional teams around shared value with clarity and empathy.'
                    )}
                  </p>
                  <p>
                    {currentLang === 'de' ? (
                      'Gutes Produktmanagement bedeutet für mich: Nutzerbedürfnisse präzise erfassen, wirtschaftliche Machbarkeit wahren und moderne Technologien – von KI bis agile Software-Workflows – zielgerichtet einsetzen, um spürbare Erleichterung im Alltag zu schaffen.'
                    ) : currentLang === 'pl' ? (
                      'Dobre zarządzanie produktem oznacza dla mnie: precyzyjne zrozumienie potrzeb użytkownika, dbałość o realia biznesowe i celowe wykorzystanie nowoczesnych technologii (od AI po workflow zwinny), aby tworzyć realne ułatwienia w codziennym życiu.'
                    ) : (
                      'To me, great product management means deeply understanding user friction, safeguarding commercial viability, and applying modern technologies like AI with purpose to create genuine positive outcomes.'
                    )}
                  </p>
                </div>
              )}
            </div>

            {/* EXACTLY TWO CTAs AT BOTTOM */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Link
                to="/projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0F5C46] px-6 py-2.5 font-sans text-xs font-semibold tracking-wider text-[#F4F1EA] transition-all hover:bg-[#148B78] uppercase"
              >
                <span>{currentLang === 'de' ? 'MEINE PROJEKTE' : currentLang === 'pl' ? 'MOJE PROJEKTY' : 'MY PROJECTS'}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#C7A35A]" />
              </Link>

              <Link
                to="/journey"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#C7A35A]/50 bg-transparent px-6 py-2.5 font-sans text-xs font-semibold tracking-wider text-[#F4F1EA] hover:border-[#C7A35A] hover:bg-[#101412] uppercase transition-all"
              >
                <span>MY JOURNEY</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#C7A35A]" />
              </Link>
            </div>

          </div>
        </div>

        {personalStoryOpen && (
          <React.Suspense fallback={null}>
            <PersonalStoryDialog currentLang={currentLang} open={personalStoryOpen} onClose={() => setPersonalStoryOpen(false)} />
          </React.Suspense>
        )}
      </div>
    </PageTransition>
  );
};
