import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FlaskConical,
  Leaf,
  Users,
  Cpu,
  Box,
  Brain,
  Award,
  Download,
  ArrowRight,
  X,
  CheckCircle2,
  ArrowUpRight,
  Layers,
} from 'lucide-react';
import { Language } from '../types';
import { PageTransition } from '../components/PageTransition';
import { BackToPortfolio } from '../components/BackToPortfolio';
import { CV_FILE } from '../data/assetRegistry';
import { getAbsoluteAssetUrl } from '../utils/assetPath';
import { downloadCvDocument } from '../utils/cvHelper';
import './JourneyAtlas.css';

interface JourneyPageProps {
  currentLang: Language;
}

interface CareerStage {
  id: string;
  num: string;
  headline: string;
  actionVerb: string;
  title: string;
  shortDesc: string;
  keyStrengths: string[];
  allCompetencies: string[];
  extendedDetails: string;
  pmTransfer: string;
  focusBadge?: string;
}

export const JourneyPage: React.FC<JourneyPageProps> = ({ currentLang: initialLang }) => {
  // Synchronized language state with localStorage persistence
  const [activeLang, setActiveLang] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('natalia_portfolio_lang');
      if (saved === 'de' || saved === 'en' || saved === 'pl') {
        return saved as Language;
      }
    }
    return initialLang || 'de';
  });

  useEffect(() => {
    setActiveLang(initialLang);
  }, [initialLang]);

  // Modal deep-dive state
  const [detailModalStage, setDetailModalStage] = useState<CareerStage | null>(null);

  // Keyboard navigation for closing modal with Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && detailModalStage) {
        setDetailModalStage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [detailModalStage]);

  const handleLanguageSwitch = (newLang: Language) => {
    setActiveLang(newLang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('natalia_portfolio_lang', newLang);
      window.dispatchEvent(new Event('storage'));
    }
  };

  const contentByLang: Record<
    Language,
    {
      eyebrow: string;
      headlinePart1: string;
      headlinePart2: string;
      subheadline: string;
      certButton: string;
      downloadCvText: string;
      closeModal: string;
      viewCertificatesText: string;
      detailsButtonText: string;
      timelineTitle: string;
      modalSubtitle: string;
      modalCompetenciesHeader: string;
      modalTransferHeader: string;
      modalDetailsHeader: string;
      closingStatementPart1: string;
      closingStatementPart2: string;
      closingStatementPart3: string;
      stages: CareerStage[];
    }
  > = {
    de: {
      eyebrow: 'MY JOURNEY',
      headlinePart1: 'Unterschiedliche Disziplinen.',
      headlinePart2: 'Eine Richtung.',
      subheadline:
        'Von Wissenschaft und Unternehmertum über Prozessoptimierung zu digitalen Produkten und KI.',
      certButton: 'Zertifikate',
      downloadCvText: 'CV herunterladen',
      closeModal: 'Schließen',
      viewCertificatesText: 'Zugehörige Zertifikate ansehen',
      detailsButtonText: 'Details anzeigen',
      timelineTitle: 'KOMPETENZWEG',
      modalSubtitle: 'Wie diese Disziplin mein Profil im Produktmanagement und in der KI-Innovation prägt',
      modalCompetenciesHeader: 'KERNKOMPETENZEN & METHODEN',
      modalTransferHeader: 'BEITRAG ZUM PRODUKTMANAGEMENT',
      modalDetailsHeader: 'FACHLICHER HINTERGRUND & PRAXIS',
      closingStatementPart1: 'Wissenschaftlich fundiert.',
      closingStatementPart2: 'Für Menschen gedacht.',
      closingStatementPart3: 'Für Wirkung entwickelt.',
      stages: [
        {
          id: 'science',
          num: '01',
          headline: 'NATURWISSENSCHAFT',
          actionVerb: 'Analysieren',
          title: 'M.Sc. Chemie',
          shortDesc:
            'Wissenschaftliches Denken wurde zum Fundament meines methodischen Ansatzes für komplexe Herausforderungen.',
          keyStrengths: [
            'Analytisches & empirisches Denken',
            'Hypothesenformulierung & Testreihen',
            'Evidenzbasierte Entscheidungsfindung',
          ],
          allCompetencies: [
            'Analytisches & empirisches Denken',
            'Hypothesenformulierung & Versuchsreihen',
            'Quantitative Dateninterpretation',
            'Evidenzbasierte Entscheidungsfindung',
          ],
          extendedDetails:
            'M.Sc. Chemie (2003–2007), Adam-Mickiewicz-Universität Poznań. Promotionsstudium Qualitätsgestaltung und Qualitätsschutz (2007–2009), ohne abgeschlossene Promotion. Das Masterstudium der Chemie lehrte mich, hochkomplexe Phänomene in empirische Modelle zu zerlegen, Versuchsreihen rigoros zu testen und Entscheidungen stets auf verifizierte Daten statt auf Annahmen zu stützen.',
          pmTransfer:
            'Im Produktmanagement: Saubere Problemisolierung, Formulierung messbarer Hypothesen und zielgerichtete quantitative Analytics zur systematischen Validierung von Produktannahmen.',
        },
        {
          id: 'environment',
          num: '02',
          headline: 'UMWELT & NACHHALTIGKEIT',
          actionVerb: 'Verstehen',
          title: 'Umweltmanagement & Nachhaltigkeit',
          shortDesc:
            'Anwendung naturwissenschaftlicher und analytischer Methoden auf Umweltwirkungen, Compliance, Ressourceneffizienz und nachhaltige Prozesse.',
          keyStrengths: [
            'Life Cycle Assessment (LCA)',
            'Umweltverträglichkeitsprüfung (UVP)',
            'Compliance & ISO 14001',
          ],
          allCompetencies: [
            'Umweltverträglichkeitsprüfung (UVP)',
            'Life Cycle Assessment (LCA)',
            'Umweltmanagement & Stoffkreisläufe',
            'Compliance & ISO 14001',
            'Ressourceneffizienz & Kreislaufwirtschaft',
          ],
          extendedDetails:
            'Postgraduales Studium Umweltschutz (2011–2012). Inspektorin Umweltschutz, Stadtverwaltung Trzemeszno (2009–2015): Umweltprüfungen, Genehmigungen und fachliche Bewertungen. Ingenieurin für umwelttechnische Innovationen, Stadtwerke Bad Oeynhausen AöR (04/2023–09/2024): DigiWaVe, Wasserwiederverwendung und technische Analysen. Fachlicher Hintergrund: Stoffkreisläufe, Umweltverträglichkeitsprüfungen (UVP), Life Cycle Assessments (LCA), Genehmigungsverfahren, regulatorische Anforderungen und die systematische Abwägung technischer Machbarkeit gegen ökologische Verantwortung.',
          pmTransfer:
            'Systemisches Denken: Jede Funktion in einer Software ist Teil eines vernetzten Ökosystems mit Abhängigkeiten und Schnittstellen. Datenbasierte Ökobilanzierung und Compliance-Modelle lassen sich direkt auf digitale ESG- und Produkt-Passport-Architekturen übertragen.',
        },
        {
          id: 'business',
          num: '03',
          headline: 'UNTERNEHMERTUM',
          actionVerb: 'Entscheiden',
          title: 'Unternehmerische Ownership',
          shortDesc:
            'Verantwortung in fundierte Entscheidungen übersetzen und verstehen, wie Kundenwert und Business zusammenwirken.',
          keyStrengths: [
            'Customer Discovery & Feedback',
            'Wirtschaftlichkeit, Pricing & P&L',
            'Pragmatische Priorisierung & Trade-offs',
          ],
          allCompetencies: [
            'Customer Discovery & Kundeninterviews',
            'Wirtschaftlichkeit, Pricing & P&L',
            'Volle Ergebnis- & Budgetverantwortung',
            'Pragmatische Priorisierung & Trade-offs',
          ],
          extendedDetails:
            'Geschäftsführerin RoNa Art, Polen (2007–2019): Produktion, rund 20 Mitarbeitende, Kundenbeziehungen, Qualität, Liefertermine und Export. Teilweise parallel zur Tätigkeit in der Stadtverwaltung. Direkter Kundenkontakt und die tägliche Realität von Angebot, Nachfrage und Wirtschaftlichkeit.',
          pmTransfer:
            'Unternehmerisches Gespür: Ein Produkt ist erst dann erfolgreich, wenn es echten Kundenwert stiftet und gleichzeitig ökonomisch tragfähig ist. Konsequenter Fokus auf Business Value und messbaren ROI.',
        },
        {
          id: 'digital',
          num: '04',
          headline: 'DIGITALE TRANSFORMATION',
          actionVerb: 'Optimieren',
          title: 'Digital Transformation Managerin (IHK) – laufend',
          shortDesc:
            'Laufende Weiterbildung: Fachdomänen mit moderner Technologie, Cloud-Workflows und KI-Potenzialen verbinden.',
          keyStrengths: [
            'Digitale Strategie & Roadmaps',
            'Prozessoptimierung & KI-Automatisierung',
            'Cloud- & Schnittstellen-Workflows',
          ],
          allCompetencies: [
            'Digitale Strategie & Roadmap-Design',
            'KI-Prozessautomatisierung',
            'Cloud- & Schnittstellen-Workflows (APIs)',
            'Agiles Change Management & Enablement',
          ],
          extendedDetails:
            'Laufende Weiterbildung zur Digital Transformation Managerin (IHK) mit Praxisprojekten: Analyse und Digitalisierung von Geschäftsabläufen, Evaluierung von KI-Potenzialen und Anwendung agiler Arbeitsmethoden. Die IHK-Zertifizierung steht noch aus.',
          pmTransfer:
            'Die Brücke zwischen Fachbereich und IT: Technologie dort gezielt einsetzen, wo sie Reibungsverluste beseitigt, Silos aufbricht und Skalierbarkeit ermöglicht.',
        },
        {
          id: 'product',
          num: '05',
          headline: 'PRODUKTMANAGEMENT',
          actionVerb: 'Gestalten',
          title: 'Produktmanagement · Agile & Scrum',
          shortDesc:
            'Kundenbedürfnisse, technische Machbarkeit und Produktstrategie verbinden – für physische und digitale Produkte.',
          keyStrengths: [
            'Product Discovery & User Research',
            'Agile & Scrum · PSPO I / PSM I',
            'MVP-Prototyping & Validierung',
          ],
          allCompetencies: [
            'Product Discovery & Nutzertests',
            'User Journeys & Wireframing',
            'MVP-Prototyping & Hypothesenvalidierung',
            'Agile & Scrum (PSPO I / PSM I), Backlog & Roadmap',
          ],
          extendedDetails:
            'Produktmanagement-Methoden für physische und digitale Produkte: Customer Discovery, Priorisierung, Wirtschaftlichkeit und agile Entwicklung. Ergänzend PSPO I und PSM I (Scrum.org), User Stories, Backlog und Prototyping.',
          pmTransfer:
            'End-to-End Product Craft: Vom tiefen Nutzerverständnis über schnelle Prototypen-Validierung bis zur skalierbaren Produktarchitektur in agilen Teams.',
        },
        {
          id: 'ai',
          num: '06',
          headline: 'AI & INNOVATION',
          actionVerb: 'Wirkung schaffen',
          title: 'Konvergenz aller Disziplinen',
          shortDesc:
            'Wissenschaft, Umwelt, Business und Produkt bündeln, um intelligente digitale Lösungen zu entwickeln.',
          keyStrengths: [
            'KI-Produktstrategie & Discovery',
            'Schnittstelle Fachdomäne & KI-Engineering',
            'Wirkungsorientierte Produktkonzeption',
          ],
          allCompetencies: [
            'KI-gestützte Produktstrategie & Discovery',
            'Schnittstelle Fachdomäne & KI-Engineering',
            'Ethische & regulatorische KI-Standards (EU AI Act)',
            'Wirkungsorientierte Produktkonzeption',
            'Datenbasierte Erfolgsmessung (KPIs & OKRs)',
          ],
          extendedDetails:
            'Die Konvergenz aller Disziplinen: Die analytische Tiefe der Chemie, das vernetzte Systemdenken der Umweltwissenschaften, die pragmatische Umsetzungsstärke des Unternehmertums und moderne Product-Management-Frameworks verschmelzen zu einem einzigartigen Profil für die Gestaltung intelligenter KI- & Softwareprodukte.',
          pmTransfer:
            'Wettbewerbsvorteil: Komplexe Fachdomänen mühelos verstehen, mit Software-Ingenieuren und Data Scientists auf Augenhöhe sprechen und zukunftsfähige KI-Produkte auf die Straße bringen.',
          focusBadge: 'FOKUS',
        },
      ],
    },
    en: {
      eyebrow: 'MY JOURNEY',
      headlinePart1: 'Different disciplines.',
      headlinePart2: 'One direction.',
      subheadline:
        'From science and entrepreneurship through process optimization to digital products and AI.',
      certButton: 'Certificates',
      downloadCvText: 'Download CV',
      closeModal: 'Close',
      viewCertificatesText: 'View associated certificates',
      detailsButtonText: 'View details',
      timelineTitle: 'COMPETENCY JOURNEY',
      modalSubtitle: 'How this discipline supports my Product Management and AI Innovation profile',
      modalCompetenciesHeader: 'CORE COMPETENCIES & METHODS',
      modalTransferHeader: 'IMPACT ON PRODUCT MANAGEMENT',
      modalDetailsHeader: 'BACKGROUND & APPLIED PRACTICE',
      closingStatementPart1: 'Powered by science.',
      closingStatementPart2: 'Designed for people.',
      closingStatementPart3: 'Built for impact.',
      stages: [
        {
          id: 'science',
          num: '01',
          headline: 'NATURAL SCIENCES',
          actionVerb: 'Analyze',
          title: 'M.Sc. Chemistry',
          shortDesc:
            'Scientific thinking became the foundation of how I approach complex, multidimensional challenges.',
          keyStrengths: [
            'Analytical & empirical thinking',
            'Hypothesis testing & experiments',
            'Evidence-based decision-making',
          ],
          allCompetencies: [
            'Analytical & empirical thinking',
            'Hypothesis testing & iterative validation',
            'Quantitative data interpretation',
            'Evidence-based decision-making',
          ],
          extendedDetails:
            'M.Sc. Chemistry (2003–2007), Adam Mickiewicz University, Poznań. Doctoral studies in quality management (2007–2009), no doctorate awarded. My Master of Science in Chemistry trained me to deconstruct intricate physical phenomena into verifiable models, run iterative experiments, and ground all judgments in empirical proof rather than assumptions.',
          pmTransfer:
            'In Product Management: Rigorous root-cause isolation, testable hypothesis construction, and decisive quantitative product analytics to systematically validate product assumptions.',
        },
        {
          id: 'environment',
          num: '02',
          headline: 'ENVIRONMENT & SUSTAINABILITY',
          actionVerb: 'Understand',
          title: 'Environmental Management & Sustainability',
          shortDesc:
            'Applying scientific and analytical methods to environmental impacts, compliance, resource efficiency, and sustainable processes.',
          keyStrengths: [
            'Life Cycle Assessment (LCA)',
            'Environmental Impact Assessment (EIA)',
            'Compliance & ISO 14001',
          ],
          allCompetencies: [
            'Environmental Impact Assessment (EIA)',
            'Life Cycle Assessment (LCA)',
            'Environmental management & material loops',
            'Compliance & ISO 14001',
            'Resource efficiency & circular economy',
          ],
          extendedDetails:
            'Postgraduate environmental studies (2011–2012). Environmental inspector, Trzemeszno municipal administration (2009–2015): assessments and permitting. Environmental technology innovation engineer, Stadtwerke Bad Oeynhausen AöR (04/2023–09/2024): DigiWaVe, water reuse and technical analysis. Domain background: material cycles, Environmental Impact Assessments (EIA), Life Cycle Assessments (LCA), permitting procedures, regulatory compliance, and balancing technical feasibility with ecological responsibility.',
          pmTransfer:
            'Holistic Systems Thinking: Recognizing that every software feature ripples through an interconnected technical, operational, and organizational ecosystem. Translating environmental impact metrics directly into digital ESG and Product Passport architectures.',
        },
        {
          id: 'business',
          num: '03',
          headline: 'ENTREPRENEURSHIP',
          actionVerb: 'Decide',
          title: 'Entrepreneurial Ownership',
          shortDesc:
            'Translating responsibility into decisive action and understanding how customer value and commercial reality connect.',
          keyStrengths: [
            'Customer Discovery & Feedback',
            'Commercial viability & P&L',
            'Pragmatic prioritization & trade-offs',
          ],
          allCompetencies: [
            'Customer discovery & user interviews',
            'Commercial viability & P&L governance',
            'Full budget and outcome ownership',
            'Pragmatic prioritization & trade-offs',
          ],
          extendedDetails:
            'Managing director, RoNa Art, Poland (2007–2019): production, approximately 20 employees, customer relations, quality, delivery deadlines and exports. Partly concurrent with municipal employment. Translating personal initiative into sustainable business outcomes.',
          pmTransfer:
            'Commercial Pragmatism: A digital product succeeds only when genuine user utility converges with clear financial viability and unit economics. Relentless focus on customer value and measurable ROI.',
        },
        {
          id: 'digital',
          num: '04',
          headline: 'DIGITAL TRANSFORMATION',
          actionVerb: 'Optimize',
          title: 'Digital Transformation Manager (IHK) – in progress',
          shortDesc:
            'Ongoing training: connecting domain expertise with modern technology, cloud workflows, and applied AI potential.',
          keyStrengths: [
            'Digital strategy & roadmaps',
            'Process optimization & AI automation',
            'Cloud & API integrations',
          ],
          allCompetencies: [
            'Digital strategy & roadmap design',
            'AI process automation',
            'Cloud & interface workflows (APIs)',
            'Agile change management & enablement',
          ],
          extendedDetails:
            'Ongoing Digital Transformation Manager (IHK) training with practical projects: analysing and digitalising business workflows, evaluating AI opportunities and applying agile methods. IHK certification is pending.',
          pmTransfer:
            'The Human-Tech Bridge: Deploying emerging technologies specifically where they eliminate friction, streamline cross-functional handoffs, and unlock operational scale.',
        },
        {
          id: 'product',
          num: '05',
          headline: 'PRODUCT MANAGEMENT',
          actionVerb: 'Shape',
          title: 'Product Management · Agile & Scrum',
          shortDesc:
            'Connecting customer needs, technical feasibility and product strategy for physical and digital products.',
          keyStrengths: [
            'Product Discovery & User Research',
            'Agile & Scrum · PSPO I / PSM I',
            'MVP Prototyping & Validation',
          ],
          allCompetencies: [
            'Product discovery & user testing',
            'User journeys & wireframing',
            'MVP prototyping & hypothesis validation',
            'Agile & Scrum (PSPO I / PSM I), backlog and roadmaps',
          ],
          extendedDetails:
            'Product methods applicable to physical and digital products: customer discovery, prioritisation, commercial feasibility, agile delivery and prototyping. Scrum.org certifications: PSPO I and PSM I.',
          pmTransfer:
            'End-to-End Craftsmanship: From uncovering genuine customer pain points to rapid prototype iteration and roadmap governance in cross-functional teams.',
        },
        {
          id: 'ai',
          num: '06',
          headline: 'AI & INNOVATION',
          actionVerb: 'Create Impact',
          title: 'Convergence of All Disciplines',
          shortDesc:
            'Uniting science, environmental thinking, commercial acumen, and product craft to build intelligent solutions.',
          keyStrengths: [
            'AI-driven product strategy',
            'Domain & AI engineering bridge',
            'Impact-oriented product delivery',
          ],
          allCompetencies: [
            'AI-driven product strategy & discovery',
            'Domain & AI engineering bridge',
            'Ethical & regulatory AI standards (EU AI Act)',
            'Impact-driven product delivery',
            'Data-based success metrics (KPIs & OKRs)',
          ],
          extendedDetails:
            'The convergence of all prior paths: Scientific empirical discipline, complex ecosystem thinking, commercial customer ownership, and agile product design fuse into a high-leverage profile built to shape modern AI & software applications.',
          pmTransfer:
            'Unique Competitive Advantage: Navigating complex technical and regulatory domains effortlessly, collaborating with engineering peers as equals, and shipping intelligent software.',
          focusBadge: 'FOCUS',
        },
      ],
    },
    pl: {
      eyebrow: 'MY JOURNEY',
      headlinePart1: 'Różne dyscypliny.',
      headlinePart2: 'Jeden kierunek.',
      subheadline:
        'Od nauk ścisłych i ochrony środowiska po produkty cyfrowe i sztuczną inteligencję.',
      certButton: 'Certyfikaty',
      downloadCvText: 'Pobierz CV',
      closeModal: 'Zamknij',
      viewCertificatesText: 'Zobacz powiązane certyfikaty',
      detailsButtonText: 'Szczegóły',
      timelineTitle: 'ŚCIEŻKA ROZWOJU',
      modalSubtitle: 'Jak ta dziedzina wspiera zarządzanie produktami i innowacje AI',
      modalCompetenciesHeader: 'KLUCZOWE KOMPETENCJE I METODY',
      modalTransferHeader: 'WPŁYW NA ZARZĄDZANIE PRODUKTAMI',
      modalDetailsHeader: 'TŁO DZIEDZINOWE I PRAKTYKA',
      closingStatementPart1: 'Oparte na nauce.',
      closingStatementPart2: 'Tworzone dla ludzi.',
      closingStatementPart3: 'Rozwijane z myślą o realnym wpływie.',
      stages: [
        {
          id: 'science',
          num: '01',
          headline: 'NAUKI ŚCISŁE',
          actionVerb: 'Analizować',
          title: 'M.Sc. Chemia',
          shortDesc:
            'Myślenie naukowe stało się fundamentem mojego podejścia do rozwiązywania złożonych problemów.',
          keyStrengths: [
            'Myślenie analityczne i empiryczne',
            'Formułowanie hipotez i testowanie',
            'Decyzje oparte na faktach',
          ],
          allCompetencies: [
            'Myślenie analityczne i empiryczne',
            'Formułowanie hipotez i serie testów',
            'Interpretacja danych ilościowych',
            'Decyzje oparte na faktach',
          ],
          extendedDetails:
            'Magister chemii (2003–2007), UAM w Poznaniu. Studia doktoranckie (2007–2009), bez uzyskania stopnia doktora. Studia magisterskie z chemii nauczyły mnie dekomponować złożone zjawiska na modele empiryczne, przeprowadzać rygorystyczne testy i podejmować decyzje w oparciu o fakty.',
          pmTransfer:
            'W zarządzaniu produktem: precyzyjna diagnoza problemu, formułowanie mierzalnych hipotez oraz analityka ilościowa.',
        },
        {
          id: 'environment',
          num: '02',
          headline: 'ŚRODOWISKO I ZRÓWNOWAŻONY ROZWÓJ',
          actionVerb: 'Rozumieć',
          title: 'Zarządzanie środowiskowe i zrównoważony rozwój',
          shortDesc:
            'Wykorzystanie naukowego podejścia do oceny wpływu na środowisko, zgodności regulacyjnej i efektywności zasobów.',
          keyStrengths: [
            'Ocena cyklu życia (LCA)',
            'Ocena oddziaływania na środowisko (OOŚ)',
            'Zgodność i ISO 14001',
          ],
          allCompetencies: [
            'Ocena oddziaływania na środowisko (OOŚ)',
            'Ocena cyklu życia (LCA)',
            'Zarządzanie środowiskowe i obieg zamknięty',
            'Zgodność i ISO 14001',
            'Efektywność zasobów i gospodarka cyrkularna',
          ],
          extendedDetails:
            'Studia podyplomowe z ochrony środowiska (2011–2012). Inspektor ochrony środowiska, administracja miasta Trzemeszno (2009–2015): oceny i pozwolenia. Inżynier ds. innowacji środowiskowych, Stadtwerke Bad Oeynhausen AöR (04/2023–09/2024): DigiWaVe, ponowne wykorzystanie wody i analizy techniczne. Wiedza dziedzinowa: oceny oddziaływania na środowisko (OOŚ), oceny cyklu życia (LCA), obieg zamknięty, procedury zgodności regulacyjnej i normy ISO 14001.',
          pmTransfer:
            'Myślenie systemowe: każda funkcja oprogramowania jest elementem większego ekosystemu ze złożonymi współzależnościami. Doświadczenie w OOŚ i LCA przekłada się bezpośrednio na cyfrowe paszporty produktów i moduły compliance ESG.',
        },
        {
          id: 'business',
          num: '03',
          headline: 'PRZEDSIĘBIORCZOŚĆ',
          actionVerb: 'Decydować',
          title: 'Odpowiedzialność biznesowa',
          shortDesc:
            'Przekładanie odpowiedzialności na decyzje oraz zrozumienie wartości dla klienta i realiów rynkowych.',
          keyStrengths: [
            'Customer Discovery i feedback klientów',
            'Rentowność i P&L',
            'Priorytetyzacja i kompromisy',
          ],
          allCompetencies: [
            'Customer Discovery i wywiady z użytkownikami',
            'Rentowność i P&L',
            'Pełna odpowiedzialność za budżet i wyniki',
            'Priorytetyzacja i kompromisy',
          ],
          extendedDetails:
            'Prowadzenie RoNa Art, Polska (2007–2019): produkcja, około 20 pracowników, relacje z klientami, jakość, terminy i eksport. Częściowo równolegle z pracą w administracji miejskiej.',
          pmTransfer:
            'Pragmatyzm biznesowy: produkt cyfrowy ma sens tylko wtedy, gdy realnie rozwiązuje problem klienta i przynosi mierzalną wartość.',
        },
        {
          id: 'digital',
          num: '04',
          headline: 'TRANSFORMACJA CYFROWA',
          actionVerb: 'Przekształcać',
          title: 'Digital Transformation Manager (IHK) – w trakcie',
          shortDesc:
            'Szkolenie w toku: łączenie wiedzy dziedzinowej z nowoczesną technologią, procesami chmurowymi i potencjałem AI.',
          keyStrengths: [
            'Strategia cyfrowa i Roadmapy',
            'AI i automatyzacja procesów',
            'Integracje Cloud i API',
          ],
          allCompetencies: [
            'Strategia cyfrowa i projektowanie roadmap',
            'AI i automatyzacja procesów',
            'Integracje Cloud i API',
            'Zwinne zarządzanie zmianą',
          ],
          extendedDetails:
            'Szkolenie Digital Transformation Manager (IHK) w toku wraz z projektami praktycznymi: analiza i cyfryzacja procesów, ocena możliwości AI oraz stosowanie metod zwinnych. Certyfikacja IHK jeszcze przed ukończeniem.',
          pmTransfer:
            'Pomost człowiek–technologia: wdrażanie innowacji tam, gdzie faktycznie usuwają bariery operacyjne i budują skalę.',
        },
        {
          id: 'product',
          num: '05',
          headline: 'ZARZĄDZANIE PRODUKTEM',
          actionVerb: 'Tworzyć',
          title: 'Zarządzanie produktami · Agile & Scrum',
          shortDesc:
            'Łączenie potrzeb klientów, wykonalności technicznej i strategii dla produktów fizycznych i cyfrowych.',
          keyStrengths: [
            'Product Discovery i badania użytkowników',
            'Agile i Scrum · PSPO I / PSM I',
            'Prototypowanie MVP i walidacja',
          ],
          allCompetencies: [
            'Product Discovery i badania użytkowników',
            'Ścieżki użytkownika (User Journeys) i wireframing',
            'Prototypowanie MVP i walidacja hipotez',
            'Agile i Scrum (PSPO I / PSM I), backlog i roadmapy',
          ],
          extendedDetails:
            'Metody dla produktów fizycznych i cyfrowych: badania klientów, priorytetyzacja, wykonalność biznesowa, Agile i Scrum. Certyfikaty Scrum.org: PSPO I i PSM I.',
          pmTransfer:
            'End-to-End Product Craft: od odkrycia problemu przez szybkie prototypy po stabilne zarządzanie cyklem życia produktu.',
        },
        {
          id: 'ai',
          num: '06',
          headline: 'AI I INNOWACJE',
          actionVerb: 'Budować wpływ',
          title: 'Punkt zbieżny wszystkich dyscyplin',
          shortDesc:
            'Łączę naukę, środowisko, biznes i produkt, tworząc inteligentne rozwiązania cyfrowe o realnym wpływie.',
          keyStrengths: [
            'Strategia produktów AI i Discovery',
            'Most między wiedzą dziedzinową a inżynierią AI',
            'Koncepcja produktów zorientowana na wpływ',
          ],
          allCompetencies: [
            'Strategia produktów opartych na AI i Discovery',
            'Most między wiedzą dziedzinową a inżynierią AI',
            'Standardy etyczne i regulacyjne AI (EU AI Act)',
            'Koncepcja produktów zorientowana na wpływ',
            'Mierniki sukcesu oparte na danych (KPI i OKR)',
          ],
          extendedDetails:
            'Punkt zbieżny całej drogi: empiryczna dyscyplina chemii, myślenie systemowe, odpowiedzialność biznesowa i nowoczesne ramy produktowe.',
          pmTransfer:
            'Przewaga rynkowa: swoboda w poruszaniu się po złożonych domenach technicznych i skupienie na realnym wpływie.',
          focusBadge: 'CEL',
        },
      ],
    },
  };

  const t = contentByLang[activeLang] || contentByLang.de;

  const getStageIcon = (id: string) => {
    switch (id) {
      case 'science':
        return <FlaskConical className="h-4 w-4 text-[#10B981]" />;
      case 'environment':
        return <Leaf className="h-4 w-4 text-[#10B981]" />;
      case 'business':
        return <Users className="h-4 w-4 text-[#10B981]" />;
      case 'digital':
        return <Cpu className="h-4 w-4 text-[#10B981]" />;
      case 'product':
        return <Box className="h-4 w-4 text-[#10B981]" />;
      case 'ai':
        return <Brain className="h-4 w-4 text-[#D6B15E]" />;
      default:
        return <Layers className="h-4 w-4 text-[#10B981]" />;
    }
  };

  return (
    <PageTransition>
      <div className="relative  w-full overflow-x-hidden bg-[#080A09] text-[#F4F1EA] selection:bg-[#0F5C46] selection:text-[#D6B15E] flex flex-col justify-between">
        {/* Subtle, restrained ambient background elements — no harsh glow or neon bleed */}
        <div className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 h-72 w-[600px] rounded-full bg-[#0F5C46]/10 blur-[90px]" />
        <div className="pointer-events-none absolute bottom-10 right-10 h-64 w-64 rounded-full bg-[#D6B15E]/5 blur-[80px]" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex-grow flex flex-col justify-between space-y-3 sm:space-y-4">
          
          {/* ============================================================ */}
          {/* 1. TOP HEADER & UNIFIED UTILITY BAR (No duplicates)          */}
          {/* ============================================================ */}
          <header className="w-full space-y-3 sm:space-y-4">
            
            {/* Top Utility Bar: Back to Portfolio | Language Switcher | CV & Certificates */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#0F5C46]/25">
              
              {/* Left: Back to Portfolio */}
              <div className="flex items-center gap-2">
                <BackToPortfolio currentLang={activeLang} className="!py-0 text-[11px]" />
              </div>

              {/* Center: Language Switcher (DE / EN / PL) */}
              <nav aria-label="Language selector" className="inline-flex items-center rounded-md border border-[#0F5C46]/40 bg-[#0C120F] p-0.5">
                {(['de', 'en', 'pl'] as Language[]).map((lang) => {
                  const isActive = activeLang === lang;
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => handleLanguageSwitch(lang)}
                      className={`px-2.5 py-0.5 text-[11px] font-mono font-bold tracking-wider uppercase transition-all rounded ${
                        isActive
                          ? 'bg-[#0F5C46] text-[#D6B15E] shadow-sm'
                          : 'text-[#A9AEA9] hover:text-[#F4F1EA]'
                      }`}
                      aria-pressed={isActive}
                    >
                      {lang.toUpperCase()}
                    </button>
                  );
                })}
              </nav>

              {/* Right: CV Download & Certificates link */}
              <div className="flex items-center gap-4 text-xs font-mono tracking-wider uppercase">
                <a
                  href={getAbsoluteAssetUrl(CV_FILE)}
                  onClick={(e) => {
                    e.preventDefault();
                    downloadCvDocument();
                  }}
                  download="Natalia_Stachowiak_CV.pdf"
                  className="inline-flex items-center gap-1.5 text-[#D1D5DB] hover:text-[#D6B15E] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6B15E] cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5 text-[#D6B15E]" />
                  <span>{t.downloadCvText}</span>
                </a>
                <span className="text-[#0F5C46]/50">|</span>
                <Link
                  to="/certificates"
                  className="inline-flex items-center gap-1.5 text-[#D1D5DB] hover:text-[#10B981] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#10B981]"
                >
                  <Award className="h-3.5 w-3.5 text-[#10B981]" />
                  <span>{t.certButton}</span>
                </Link>
              </div>

            </div>

            {/* Headline and Narrative Subtitle */}
            <div className="max-w-4xl space-y-1.5 pt-1">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                <span className="font-mono text-[11px] font-bold tracking-[0.25em] text-[#D6B15E] uppercase">
                  {t.eyebrow}
                </span>
              </div>
              <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight text-[#F4F1EA] leading-tight">
                <span>{t.headlinePart1} </span>
                <span className="italic text-[#C7A35A]">{t.headlinePart2}</span>
              </h1>
              <p className="font-sans text-xs sm:text-sm text-[#A9AEA9] leading-relaxed max-w-3xl">
                {t.subheadline}
              </p>
            </div>

          </header>

          {/* Six chapters plotted along a winding career route.
              The existing comprehensive detail dialog remains unchanged. */}
          <main className="journey-atlas-main">
            <section className="journey-atlas" aria-label={t.timelineTitle}>
              <div className="journey-atlas-top">
                <div>
                  <p className="journey-atlas-eyebrow">{t.eyebrow} / 01—06</p>
                  <h2 className="journey-atlas-title">
                    {activeLang === 'de' ? 'Sechs Kapitel. Eine Vision.'
                      : activeLang === 'pl' ? 'Sześć rozdziałów. Jedna wizja.'
                      : 'Six chapters. One vision.'}
                  </h2>
                  <p className="journey-atlas-description">
                    {activeLang === 'de' ? 'Sechs Kapitel. Ein roter Faden. Wähle eine Station und entdecke die Geschichte dahinter.'
                      : activeLang === 'pl' ? 'Sześć rozdziałów. Jedna droga. Wybierz etap, by poznać jego historię.'
                      : 'Six chapters. One continuous story. Choose a stop to discover what shaped my path.'}
                  </p>
                </div>
                <span className="journey-atlas-stamp" aria-label="6 chapters">
                  <Layers className="h-4 w-4" /> 06
                </span>
              </div>
              <div className="journey-map-stage">
                <div className="journey-map-grid">
                  {/* Dedicated connecting lane between the two rows. The route
                      stays fully visible instead of being hidden behind cards. */}
                  <svg className="journey-map-route" viewBox="0 0 920 110" preserveAspectRatio="none" aria-hidden="true">
                    <path className="journey-route-underlay" d="M145 0 V28 C230 40 325 14 460 32 S675 41 770 30 Q892 55 770 82 C635 100 550 74 460 83 S242 100 145 83 V110" />
                    <path className="journey-route-glow" d="M145 0 V28 C230 40 325 14 460 32 S675 41 770 30 Q892 55 770 82 C635 100 550 74 460 83 S242 100 145 83 V110" />
                    <path className="journey-route-main" d="M145 0 V28 C230 40 325 14 460 32 S675 41 770 30 Q892 55 770 82 C635 100 550 74 460 83 S242 100 145 83 V110" />
                    <path className="journey-route-branches" d="M460 0 V32 M770 0 V30 M770 82 V110 M460 83 V110" />
                    {[[145,28],[460,32],[770,30],[770,82],[460,83],[145,83]].map(([cx,cy],index) => (
                      <g key={index}>
                        <circle cx={cx} cy={cy} r="10" className="journey-route-halo" />
                        <circle cx={cx} cy={cy} r="5" className="journey-route-pin" />
                      </g>
                    ))}
                  </svg>
                  {t.stages.map((stage) => (
                    <button
                      key={stage.id}
                      type="button"
                      className={`journey-waypoint journey-waypoint--${stage.id}`}
                      onClick={() => setDetailModalStage(stage)}
                      aria-label={`${stage.num}: ${stage.headline} – ${t.detailsButtonText}`}
                    >
                      <span className="journey-waypoint-top">
                        <span className="journey-waypoint-marker">{stage.num}</span>
                        <span className="journey-waypoint-icon" aria-hidden="true">{getStageIcon(stage.id)}</span>
                      </span>
                      <span className="journey-waypoint-action">{stage.actionVerb}</span>
                      <span className="journey-waypoint-heading">{stage.headline}</span>
                      <span className="journey-waypoint-subtitle">{stage.title}</span>
                      <span className="journey-waypoint-strength">{stage.keyStrengths[0]}</span>
                      <span className="journey-waypoint-bottom">
                        <span>{t.detailsButtonText}</span>
                        <ArrowRight aria-hidden="true" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="journey-atlas-footer">
                <span className="journey-atlas-legend">
                  {activeLang === 'de' ? 'Station auswählen, um das Kapitel zu öffnen'
                    : activeLang === 'pl' ? 'Wybierz etap, aby otworzyć rozdział'
                    : 'Select a stop to open its chapter'}
                </span>
                <strong>
                  {activeLang === 'de' ? 'SCIENCE → INNOVATION'
                    : activeLang === 'pl' ? 'NAUKA → INNOWACJA'
                    : 'SCIENCE → INNOVATION'}
                </strong>
              </div>
            </section>
          </main>

          {/* ============================================================ */}
          {/* 3. CLOSING STATEMENT (TIMELINE NOW ABOVE CARDS)                 */}
          {/* ============================================================ */}
          <footer className="w-full pt-4">
            

            {/* Preserved Closing Statement */}
            <div className="text-center pt-2">
              <p className="font-serif text-base sm:text-lg lg:text-xl text-[#F4F1EA] tracking-tight">
                <span className="text-[#148B78] font-medium">{t.closingStatementPart1} </span>
                <span className="text-[#F4F1EA] font-normal">{t.closingStatementPart2} </span>
                <span className="text-[#C7A35A] font-medium">{t.closingStatementPart3}</span>
              </p>
            </div>

          </footer>

        </div>

        {/* ============================================================ */}
        {/* 4. ACCESSIBLE INTERACTIVE STAGE DETAIL PANEL (Modal)         */}
        {/* Shows the complete authentic factual data with no cutoffs    */}
        {/* ============================================================ */}
        {detailModalStage && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#080A09]/80 backdrop-blur-md animate-in fade-in duration-150"
            onClick={() => setDetailModalStage(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-stage-title"
          >
            <div
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#C7A35A]/35 bg-[#101412] p-6 sm:p-8 shadow-2xl shadow-black/80 space-y-5"
              onClick={(e) => e.stopPropagation()}
            >
              
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setDetailModalStage(null)}
                className="absolute top-4 right-4 rounded-lg p-2 text-[#A9AEA9] hover:bg-[#080A09] hover:text-[#F4F1EA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7A35A]"
                aria-label={t.closeModal}
              >
                <X className="h-5 w-5" />
              </button>

              {/* Stage Identity */}
              <div className="space-y-2 pr-8">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-mono font-bold tracking-wider uppercase text-[#148B78]">
                  <span>{detailModalStage.num}</span>
                  <span className="text-[#0F5C46]">/</span>
                  <span className="text-[#C7A35A]">{detailModalStage.actionVerb}</span>
                  {detailModalStage.focusBadge && (
                    <span className="rounded bg-[#C7A35A]/20 text-[#C7A35A] border border-[#C7A35A]/40 px-2 py-0.5 text-[10px] font-bold">
                      {detailModalStage.focusBadge}
                    </span>
                  )}
                </div>
                <h2 id="modal-stage-title" className="font-serif text-2xl sm:text-3xl font-normal text-[#F4F1EA] tracking-wide">
                  {detailModalStage.headline}
                </h2>
                <p className="font-sans text-sm sm:text-base font-semibold text-[#C7A35A]">
                  {detailModalStage.title}
                </p>
                <p className="font-sans text-sm sm:text-base text-[#D1D5DB] leading-relaxed pt-1">
                  {detailModalStage.shortDesc}
                </p>
              </div>

              {/* Complete Competencies & Methods */}
              <div className="rounded-xl border border-[#0F5C46]/35 bg-[#080A09] p-5 space-y-3">
                <span className="font-mono text-xs font-bold text-[#C7A35A] uppercase tracking-wider block">
                  {t.modalCompetenciesHeader}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {detailModalStage.allCompetencies.map((skill) => (
                    <div key={skill} className="flex items-start gap-2.5 text-sm text-[#E5E7EB] leading-snug">
                      <CheckCircle2 className="h-4 w-4 text-[#148B78] shrink-0 mt-0.5" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Extended Details / Factual Background */}
              {detailModalStage.extendedDetails && (
                <div className="rounded-xl border border-[#0F5C46]/30 bg-[#080A09] p-5 text-sm text-[#D1D5DB] leading-relaxed space-y-2">
                  <span className="font-mono text-xs font-bold text-[#C7A35A] uppercase tracking-wider block">
                    {t.modalDetailsHeader}
                  </span>
                  <p className="leading-relaxed">{detailModalStage.extendedDetails}</p>
                </div>
              )}

              {/* Contribution to IT & AI Product Management */}
              {detailModalStage.pmTransfer && (
                <div className="rounded-xl border border-[#148B78]/40 bg-[#0F5C46]/20 p-5 text-sm text-[#F4F1EA] leading-relaxed space-y-2">
                  <span className="font-mono text-xs font-bold text-[#148B78] uppercase tracking-wider block">
                    {t.modalTransferHeader}
                  </span>
                  <p className="leading-relaxed">{detailModalStage.pmTransfer}</p>
                </div>
              )}

              <nav className="flex items-center justify-between gap-2 border-t border-[#C7A35A]/20 pt-3" aria-label={activeLang==='de'?'Karrierestationen':activeLang==='pl'?'Etapy kariery':'Career chapters'}>
                <button type="button" disabled={detailModalStage.num==='01'} onClick={()=>setDetailModalStage(t.stages[Number(detailModalStage.num)-2])} className="min-h-[44px] text-sm text-[#C7A35A] disabled:opacity-30">← {activeLang==='de'?'Zurück':activeLang==='pl'?'Wstecz':'Previous'}</button>
                <span className="text-xs font-mono text-[#B9C4BD]">{detailModalStage.num} / 06</span>
                <button type="button" disabled={detailModalStage.num==='06'} onClick={()=>setDetailModalStage(t.stages[Number(detailModalStage.num)])} className="min-h-[44px] text-sm text-[#C7A35A] disabled:opacity-30">{activeLang==='de'?'Weiter':activeLang==='pl'?'Dalej':'Next'} →</button>
              </nav>

              {/* Modal Footer: Link to Certificates and Close button */}
              <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#0F5C46]/30">
                <Link
                  to="/certificates"
                  onClick={() => setDetailModalStage(null)}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono font-semibold text-[#C7A35A] hover:text-[#F4F1EA] uppercase tracking-wider transition-colors"
                >
                  <Award className="h-4 w-4" />
                  <span>{t.viewCertificatesText}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => setDetailModalStage(null)}
                  className="rounded-lg bg-[#0F5C46] px-5 py-2 font-sans text-xs sm:text-sm font-semibold text-[#F4F1EA] hover:bg-[#148B78] transition-colors uppercase cursor-pointer"
                >
                  {t.closeModal}
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </PageTransition>
  );
};
