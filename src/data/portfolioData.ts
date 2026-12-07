import { ProjectData, CertificateItem } from '../types';
import { PUBLISHED_CERTIFICATE_PDFS } from './certificateAvailability';
// PDFs in the approved certificate-pdfs.zip are unpacked before each GitHub Pages build.
// The filename mapping below is the source of truth for public certificate links.

export const PROJECTS: ProjectData[] = [
{
  "id": "aspm-ai",
  "number": "09",
  "name": "ASPM AI",
  "title": "ASPM AI — Powered by NACE",
  "subtitle": "From Discovery to Impact · AI Product & Project Management",
  "description": {
    "de": "Eigenständig entwickeltes digitales Produkt für geführtes Projekt- und Produktmanagement: NACE analysiert den Projektstand und verbindet Research, Entscheidungen, Roadmaps und Ergebnisnachweise. Technisch geprüfter Release-Kandidat; Nutzerpilot und SaaS-Modell werden validiert.",
    "en": "An independently developed digital product for guided project and product management: NACE analyses project status and connects research, decisions, roadmaps and documented outcomes. Technically tested release candidate; user pilot and SaaS model await validation.",
    "pl": "Samodzielnie rozwijany produkt cyfrowy do zarządzania projektami i produktami: NACE analizuje stan projektu i łączy badania, decyzje, roadmapy oraz dokumentację wyników. Technicznie przetestowany kandydat do wydania; pilotaż i model SaaS czekają na walidację."
  },
  "tags": [
    "AI Product Management",
    "Full-Stack",
    "Product Discovery",
    "SaaS Strategy"
  ],
  "mediaKey": "aspmAiCover",
  "projectTypeBadge": {
    "de": "Eigenständiges Produkt · Technischer Release-Kandidat",
    "en": "Independent product · Technical release candidate",
    "pl": "Niezależny produkt · techniczny kandydat do wydania"
  },
  "caseStudy": {
    "problem": {
      "de": "Problemhypothese: Produkt- und Projektteams arbeiten häufig mit getrennten Dokumenten, Tabellen und Roadmap-Tools. Methodische Orientierung, Datenübertragung und die Nachvollziehbarkeit von Entscheidungen können dadurch zusätzlichen Aufwand erzeugen. Das Ausmaß des Problems ist noch zu validieren.",
      "en": "Problem hypothesis: product and project teams work across separate documents, spreadsheets and roadmap tools. Method guidance, data transfer and decision traceability may create extra effort. The extent of this problem still needs validation.",
      "pl": "Hipoteza problemu: zespoły pracują w rozproszonych dokumentach, arkuszach i narzędziach roadmap. Wybór metod, przenoszenie danych i uzasadnianie decyzji mogą zwiększać nakład pracy. Skala problemu wymaga walidacji."
    },
    "userNeeds": {
      "de": "Zielgruppen-Hypothese: Product Manager, Project Manager, kleinere Teams und Teilnehmende beruflicher Weiterbildungen benötigen einen geführten Arbeitsprozess, verlässliche Quellen und exportierbare Ergebnisse.",
      "en": "Target audience hypothesis: product managers, project managers, smaller teams and professional learners need guided workflows, reliable sources and exportable outputs.",
      "pl": "Hipoteza grupy docelowej: menedżerowie produktów i projektów, małe zespoły oraz uczestnicy szkoleń potrzebują uporządkowanego procesu, wiarygodnych źródeł i eksportu wyników."
    },
    "hypothesesAndDecisions": {
      "de": "Produktentscheidung: eine Plattform mit gemeinsamem Funktionskern und getrennten Projektdaten. NACE unterstützt die nächsten Schritte auf Basis des gespeicherten Projektstands. ResourceLoop AI bleibt ein eigenständiges Industrieprodukt und dient als Referenzfall in ASPM AI. InnoSoft Solutions ist eine fiktive Fallstudie. Synthetische Tests bleiben von realen Erkenntnissen getrennt.",
      "en": "Product decision: one platform with a shared functional core and isolated project data. NACE recommends next steps based on saved project status. ResourceLoop AI remains an independent industrial product and serves as a reference case in ASPM AI. InnoSoft Solutions is a fictional case study. Synthetic tests are separated from real evidence.",
      "pl": "Decyzja produktowa: jedna platforma ze wspólnym rdzeniem funkcjonalnym i odrębnymi danymi projektów. NACE proponuje kolejne kroki na podstawie zapisanego stanu projektu. ResourceLoop AI pozostaje niezależnym produktem przemysłowym i jest przypadkiem referencyjnym w ASPM AI. InnoSoft Solutions to fikcyjne studium przypadku. Dane syntetyczne są oddzielone od rzeczywistych badań."
    },
    "solution": {
      "de": "React/Vite und TypeScript im Frontend, Express REST API und SQLite im Backend. Ein gemeinsamer Workflow verbindet Projektplanung, Discovery, Priorisierung, Umsetzung, Validierung und Präsentation. NACE liefert regelbasierte Empfehlungen; optionale generative Entwürfe sind als Vorschläge gekennzeichnet und benötigen menschliche Prüfung. Datenimport und Export verbinden die Arbeitsumgebung mit bestehenden Tools, ohne unbestätigte Live-Integrationen zu behaupten.",
      "en": "React/Vite and TypeScript frontend, Express REST API and SQLite backend. A shared workflow connects planning, discovery, prioritisation, delivery, validation and presentation. NACE provides rule-based recommendations; optional generative drafts require human review. Imports and exports connect workflows with existing tools without claiming unverified live integrations.",
      "pl": "Frontend React/Vite i TypeScript, backend Express REST API i SQLite. Wspólny proces łączy planowanie, discovery, priorytetyzację, realizację, walidację i prezentację. NACE oferuje rekomendacje oparte na regułach; opcjonalne propozycje generatywne wymagają oceny człowieka. Import i eksport wspierają współpracę z istniejącymi narzędziami, bez deklarowania niepotwierdzonych integracji."
    },
    "customerJourney": [
      {
        "step": "01 Project",
        "desc": {
          "de": "Ziel, Projektart, Meilensteine und Arbeitsplan festlegen.",
          "en": "Define goals, project type, milestones and work plan.",
          "pl": "Ustalenie celu, rodzaju projektu, kamieni milowych i planu."
        }
      },
      {
        "step": "02 Discover",
        "desc": {
          "de": "Research, Formulare und geprüfte Evidenz erfassen.",
          "en": "Capture research, forms and reviewed evidence.",
          "pl": "Zbieranie badań, formularzy i sprawdzonych dowodów."
        }
      },
      {
        "step": "03 Decide",
        "desc": {
          "de": "Opportunities, P/O-Statements und Prioritäten strukturieren.",
          "en": "Structure opportunities, problem statements and priorities.",
          "pl": "Strukturyzowanie szans, problemów i priorytetów."
        }
      },
      {
        "step": "04 Deliver",
        "desc": {
          "de": "Roadmap, Aufgaben und Projektfortschritt steuern.",
          "en": "Manage roadmaps, tasks and project progress.",
          "pl": "Zarządzanie roadmapą, zadaniami i postępem."
        }
      },
      {
        "step": "05 Validate",
        "desc": {
          "de": "Hypothesen und Ergebnisse prüfen; fehlende Daten sichtbar machen.",
          "en": "Review hypotheses and results; flag missing data.",
          "pl": "Weryfikacja hipotez i wyników, wskazywanie braków danych."
        }
      },
      {
        "step": "06 Present",
        "desc": {
          "de": "Entscheidungen und Ergebnisse nachvollziehbar exportieren.",
          "en": "Export decisions and outputs with traceability.",
          "pl": "Eksport decyzji i wyników z zachowaniem identyfikowalności."
        }
      }
    ],
    "coreFeatures": [
      {
        "title": "01 · NACE Project Intelligence",
        "desc": {
          "de": "Projektstatus, offene Nachweise und priorisierte nächste Schritte; keine automatische Freigabe.",
          "en": "Project status, missing evidence and prioritised next actions; no automatic approvals.",
          "pl": "Stan projektu, brakujące dowody i priorytety kolejnych działań; bez automatycznych zatwierdzeń."
        }
      },
      {
        "title": "02 · Form & Evidence Studio",
        "desc": {
          "de": "Formularentwurf, Freigabe, freiwillige Teilnahme, Ergebnissammlung und quellengebundene Research-Synthese.",
          "en": "Form drafting, approval, voluntary participation, result collection and source-bound research synthesis.",
          "pl": "Tworzenie i zatwierdzanie formularzy, dobrowolny udział, zbieranie odpowiedzi oraz synteza powiązana ze źródłami."
        }
      },
      {
        "title": "03 · Strategy & Delivery",
        "desc": {
          "de": "Projektkompass, Discovery, Priorisierung, Roadmap, Aufgaben, KPIs und Exporte in Excel, JSON und PDF.",
          "en": "Project compass, discovery, prioritisation, roadmap, tasks, KPIs and Excel, JSON and PDF exports.",
          "pl": "Kompas projektu, discovery, priorytetyzacja, roadmapa, zadania, KPI oraz eksport Excel, JSON i PDF."
        }
      }
    ],
    "prototype": {
      "de": "Technischer Release-Kandidat vom 04.12.2026 (Commit 2cf4fdc): 81/81 automatisierte Tests und 12/12 Browserprüfungen erfolgreich; Lint und Build bestanden. Die Tests umfassen u. a. IHK Journey, Formularprozess, Evidence Studio und ResourceLoop-Navigation. Der Quellcode ist privat. Ein separat gehosteter Release-Kandidat ist verlinkt; die öffentliche Pilotfreigabe ist noch nicht bestätigt.",
      "en": "Technical release candidate dated 4 December 2026 (commit 2cf4fdc): 81/81 automated tests and 12/12 browser checks passed, including lint and build. Tested flows include IHK Journey, forms, Evidence Studio and ResourceLoop navigation. Source code is private. A separately hosted release candidate is linked; public pilot approval is not yet confirmed.",
      "pl": "Techniczny kandydat do wydania z 4.12.2026 (commit 2cf4fdc): 81/81 testów automatycznych i 12/12 testów przeglądarkowych zaliczonych, lint i build poprawne. Testy obejmują m.in. IHK Journey, formularze, Evidence Studio oraz nawigację ResourceLoop. Kod jest prywatny. Udostępniono link do hostowanej wersji testowej; zgoda na publiczny pilotaż nie jest jeszcze potwierdzona."
    },
    "usabilityTesting": {
      "de": "EXP-01 ist vorbereitet: 5–7 freiwillige Teilnehmende als Ziel; Vergleich gleicher Aufgaben in Excel/Miro und ASPM AI. Messgrößen: Zeit, Aufgabenerfolg, Fehler, Toolwechsel und Nutzenbewertung. Reale Pilotmesswerte und Marktvalidierung liegen noch nicht vor.",
      "en": "EXP-01 is prepared: target of 5–7 volunteers; matched tasks in Excel/Miro and ASPM AI. Metrics include time, task success, errors, tool switches and perceived value. Real pilot measurements and market validation are not yet available.",
      "pl": "EXP-01 przygotowano dla 5–7 chętnych uczestników: porównanie tych samych zadań w Excel/Miro i ASPM AI. Metryki: czas, sukces zadania, błędy, zmiany narzędzi i ocena użyteczności. Brak rzeczywistych wyników pilotażu i walidacji rynkowej."
    },
    "mvp": {
      "de": "Business Validation Roadmap 2027: Q1 Nutzerpilot, Q2 Nutzen und Wiederverwendung messen, Q3 Zahlungsbereitschaft und mögliche Team-/Bildungslizenzen prüfen, Q4 Go/No-Go zur weiteren Investition. Potenzielles SaaS-Abonnement ist eine Geschäftsmodell-Hypothese, kein bestehendes Umsatzmodell.",
      "en": "Business Validation Roadmap 2027: Q1 user pilot, Q2 measure value and repeat use, Q3 test willingness to pay and possible team/education licences, Q4 go/no-go for investment. A SaaS subscription is a business model hypothesis, not existing revenue.",
      "pl": "Business Validation Roadmap 2027: Q1 pilotaż, Q2 pomiar wartości i ponownego użycia, Q3 badanie gotowości do płacenia i licencji zespołowych/edukacyjnych, Q4 decyzja go/no-go. Abonament SaaS to hipoteza modelu biznesowego, nie istniejący przychód."
    },
    "successMetrics": {
      "de": "Zielhypothesen: ≥30 % kürzere Bearbeitungszeit, ≥90 % korrekte Pflichtartefakte, ≥80 % Aufgabenerfolg ohne Hilfe und ≥4/5 Nutzenbewertung. Keine Ist-Werte, keine bestätigte Zahlungsbereitschaft, kein nachgewiesener Product-Market Fit.",
      "en": "Target hypotheses: ≥30% less task time, ≥90% correct required artefacts, ≥80% unaided task success and ≥4/5 value rating. No measured outcomes, confirmed willingness to pay or demonstrated product-market fit.",
      "pl": "Hipotezy celów: ≥30% krótszy czas pracy, ≥90% poprawnych artefaktów, ≥80% sukcesu bez pomocy i ≥4/5 oceny wartości. Brak wyników rzeczywistych, potwierdzonej gotowości do płacenia i product-market fit."
    },
    "learnings": {
      "de": "Technische Qualität ist nicht gleich Nutzerwert. Deshalb wird der geprüfte Funktionskern stabil gehalten, bevor neue Funktionen oder Hostingkosten hinzukommen. Entscheidungen über Pilot, Preise und Skalierung folgen tatsächlicher Evidenz.",
      "en": "Technical quality does not equal user value. The tested core is kept stable before adding features or hosting costs. Pilot, pricing and scaling decisions follow actual evidence.",
      "pl": "Jakość techniczna nie oznacza wartości dla użytkownika. Przetestowany rdzeń pozostaje stabilny przed dodaniem funkcji i kosztów hostingu. Decyzje o pilotażu, cenie i skalowaniu opierają się na rzeczywistych dowodach."
    },
    "transparencyNote": {
      "de": "Eigenständige Produktentwicklung 2026. Technische Abnahme des genannten Integrationsstands bestätigt; produktiver Zugang und organisatorischer Datenschutz nicht unabhängig verifiziert. Kein öffentlicher Pilot, keine nachgewiesenen Markterfolge und keine DSGVO-Zertifizierung behauptet. ResourceLoop AI ist ein separates IHK-Projekt.",
      "en": "Independent product development, 2026. Technical checks confirmed for the specified integration snapshot; production access and organisational privacy approval are not independently verified. No public pilot, proven market success or GDPR certification claimed. ResourceLoop AI is a separate IHK project.",
      "pl": "Niezależny projekt produktowy 2026. Potwierdzone testy techniczne wskazanej wersji integracyjnej; dostęp produkcyjny i organizacyjna ochrona danych nie zostały niezależnie zweryfikowane. Bez deklaracji publicznego pilotażu, sukcesu rynkowego lub certyfikacji RODO. ResourceLoop AI to osobny projekt IHK."
    }
  }
},
  {
    id: 'environix',
    number: '01',
    name: 'eNvironix AI',
    title: 'eNvironix AI — Environmental Intelligence',
    subtitle: 'AI-powered environmental and resource management concept.',
    description: {
      de: 'Eine KI-gestützte B2B-Plattform zur Digitalisierung des Umweltmanagements für produzierende KMU: Ressourcen erfassen, Einsparpotenziale aufdecken und Maßnahmen wirksam steuern.',
      en: 'An AI-powered B2B platform digitalizing environmental intelligence for manufacturing SMEs: tracking resources, identifying ROI-driven savings, and verifying impact.',
      pl: 'Oparta na AI platforma B2B do cyfryzacji zarządzania środowiskowego w MŚP: monitorowanie zasobów, identyfikacja oszczędności i weryfikacja działań.',
    },
    tags: ['AI', 'Data Analytics', 'Environmental Management', 'Product Management'],
    mediaKey: 'environixImage',
    externalAppUrl: 'https://ai.studio/apps/044b2856-5805-4816-81ca-30e7e20fa3dd?fullscreenApplet=true',
    prototypeUrl: 'https://ai.studio/apps/044b2856-5805-4816-81ca-30e7e20fa3dd?fullscreenApplet=true',
    projectTypeBadge: {
      de: 'Live Web-App & B2B-Plattform',
      en: 'Live Web App & B2B Platform',
      pl: 'Aplikacja internetowa i platforma B2B',
    },
    caseStudy: {
      problem: {
        de: 'Produzierende KMU stehen vor strengen gesetzlichen Auflagen und steigenden Ressourcenkosten. Umweltdaten zu Energie, Wasser und Abwasser liegen fragmentiert in isolierten Tabellen, was die Identifikation von Einsparpotenzialen und die Berichterstattung extrem zeitaufwendig macht.',
        en: 'Manufacturing SMEs face strict compliance mandates and surging resource costs. Environmental metrics across energy, water, and wastewater remain fragmented across silos, making root-cause analysis and reporting excessively labor-intensive.',
        pl: 'Przedsiębiorstwa produkcyjne z sektora MŚP mierzą się z rosnącymi kosztami zasobów i wymogami prawnymi. Dane o zużyciu energii, wody i ścieków są rozproszone, co utrudnia identyfikację realnych oszczędności.',
      },
      userNeeds: {
        de: 'Zentrales Dashboard ohne Medienbrüche, transparente KI-Hinweise auf Verbrauchsauffälligkeiten mit nachvollziehbaren Ursachenhypothesen und ein betriebswirtschaftlicher Nachweis von Einsparmaßnahmen.',
        en: 'A unified single-pane dashboard, explainable AI anomaly detection separating facts from hypotheses, and a clear ROI calculator for environmental investments.',
        pl: 'Spójny pulpit danych, przejrzyste alerty anomalii AI oddzielające fakty od hipotez oraz kalkulator zwrotu z inwestycji proekologicznych.',
      },
      hypothesesAndDecisions: {
        de: 'Hypothese: Eine KI-gestützte Analyse verbrauchsbezogener Kennzahlen (z.B. Wasserintensität je Produktionseinheit) wandelt Umweltmanagement von einer lästigen Dokumentationspflicht in einen aktiven Steuerungsprozess. Produktentscheidung: MVP-Fokus auf Energie, Wasser und Abwasser mit integriertem Einsparungsrechner und PDF-Auditbericht.',
        en: 'Hypothesis: AI-driven correlation of resource intensity per unit of output transforms environmental reporting into an active operational driver. Product decision: MVP scope tightly bounded to energy, water, and effluent with built-in savings calculator and audit-ready PDF reporting.',
        pl: 'Hipoteza: Korelacja zużycia zasobów na jednostkę produkcji przekształca uciążliwą dokumentację w aktywny proces zarządczy. Decyzja produktowa: Skupienie MVP na energii, wodzie i ściekach z kalkulatorem ROI.',
      },
      solution: {
        de: 'eNvironix AI vereint automatisierten Datenimport, KI-Anomalieerkennung (z.B. CSB-Spitzenwerte), strukturierte Maßnahmenverfolgung und nachvollziehbare Vorher-Nachher-Wirkungskontrolle in einer schlanken B2B-Architektur.',
        en: 'eNvironix AI unifies automated data capture, explainable AI anomaly detection (e.g. COD spikes), systematic task tracking, and pre/post validation in a lean B2B SaaS architecture.',
        pl: 'eNvironix AI łączy automatyczny import danych, wykrywanie anomalii przez AI (np. skoki ChZT), śledzenie zadań i weryfikację efektów w przejrzystej architekturze B2B.',
      },
      coreFeatures: [
        {
          title: '01 ZENTRALES UMWELTDASHBOARD',
          desc: {
            de: 'Bündelt Kennzahlen zu Energie (kWh), Frischwasser (m³), Abwasser und CSB-Messwerten sowie spezifische Verbräuche je Stück.',
            en: 'Consolidates energy (kWh), fresh water (m³), wastewater metrics, and COD laboratory values with unit-level intensity ratios.',
            pl: 'Gromadzi wskaźniki zużycia energii, wody, ścieków oraz parametry laboratoryjne w relacji do wielkości produkcji.',
          },
        },
        {
          title: '02 KI-UMWELTASSISTENT & ANOMALIEERKENNUNG',
          desc: {
            de: 'Analysiert Verbrauchsabweichungen (z.B. CSB-Wert 890 mg/l bei Grenzwert 800 mg/l) und liefert überprüfbare Ursachenhypothesen statt Scheingenauigkeit.',
            en: 'Detects consumption spikes and provides transparent root-cause hypotheses while clearly separating measurement from interpretation.',
            pl: 'Wykrywa przekroczenia norm i formułuje transparentne hipotezy przyczyn bez udawania bezwzględnej pewności.',
          },
        },
        {
          title: '03 EINSPARRECHNER & WIRKUNGSKONTROLLE',
          desc: {
            de: 'Berechnet Netto-Einsparpotenziale und Amortisationszeiten bei Maßnahmen wie Kreislaufführung oder Spüloptimierung mit echtem Vorher-Nachher-Vergleich.',
            en: 'Calculates net savings and payback periods for resource initiatives with strict separation of projected models vs. measured outcomes.',
            pl: 'Wylicza oszczędności netto i okres zwrotu z inwestycji oraz weryfikuje faktyczne rezultaty po wdrożeniu.',
          },
        },
      ],
      learnings: {
        de: 'Im B2B-Umweltbereich ist Vertrauen alles: KI-Vorschläge dürfen niemals als unumstößliche Tatsachen ausgegeben werden. Erst die Verknüpfung von Verbrauchsdaten mit realen Produktionsmengen verhindert Fehlinterpretationen.',
        en: 'In industrial environmental tech, trust is paramount: AI recommendations must never pose as absolute truth. Correlating consumption directly with production batches is essential to prevent false alarms.',
        pl: 'W przemysłowym zarządzaniu środowiskiem kluczowe jest zaufanie: rekomendacje AI nie mogą uchodzić za nieomylne. Dopiero odniesienie zużycia do wielkości produkcji daje rzetelny obraz.',
      },
      successMetrics: {
        de: 'Vollständig ausgearbeitete Customer Journey (7 Phasen), 67 Story Points Product Backlog, verifizierte Funktionstestmatrix (T-01 bis T-11) und funktionale interaktive B2B-Web-App.',
        en: 'Comprehensive 7-stage customer journey, 67 story points product backlog, verified test matrix (T-01 to T-11), and functional interactive B2B web app.',
        pl: 'Kompleksowa ścieżka klienta (7 faz), backlog na 67 story points, zweryfikowana matryca testów (T-01 do T-11) oraz funkcjonalna aplikacja internetowa B2B.',
      },
      transparencyNote: {
        de: 'Geprüftes B2B-Plattformkonzept und interaktive Live-Anwendung (Digital Transformation Manager IHK, Autorin: Natalia Stachowiak, 2026). Die Web-App ist direkt als Live-Anwendung verknüpft.',
        en: 'Certified B2B platform concept and interactive live application (Digital Transformation Manager IHK, Author: Natalia Stachowiak, 2026). Linked directly as an interactive live app.',
        pl: 'Certyfikowana koncepcja platformy B2B oraz interaktywna aplikacja na żywo (Digital Transformation Manager IHK, Natalia Stachowiak, 2026).',
      },
    },
  },
  {
    id: 'ai-building-concept',
    number: '02',
    name: 'Building AI Concept',
    title: 'Building AI Concept',
    subtitle: 'Conversational AI concept for digital building design and planning.',
    description: {
      de: 'Ein unabhängiges Produktkonzept, das untersucht, wie Generative KI komplexe frühe Gebäudeanforderungen in strukturierte Parameter, vergleichbare Szenarien und transparente Entscheidungsunterstützung transformiert.',
      en: 'An independent product concept exploring how Generative AI transforms complex early-stage building requirements into structured parameters, comparable concept scenarios, and transparent decision support.',
      pl: 'Niezależna koncepcja produktu badająca, jak generatywne AI przekształca wczesne wymagania budowlane w ustrukturyzowane parametry, porównywalne scenariusze i przejrzyste wsparcie decyzji.',
    },
    tags: ['Generative AI', 'Innovation', 'Product Concept', 'UX'],
    mediaKey: 'aiBuildingCover',
    externalAppUrl: 'https://buldingaiconcept.lovable.app',
    prototypeUrl: 'https://buldingaiconcept.lovable.app',
    projectTypeBadge: {
      de: 'Unabhängige Produkt-Case-Study · 2026',
      en: 'Independent Product Case Study · 2026',
      pl: 'Niezależne case study produktu · 2026',
    },
    caseStudy: {
      problem: {
        de: 'Frühe Gebäudeanforderungen sind komplex, diffus und fragmentiert zwischen Bauherren, Planern und Fachplanern. Es fehlt ein intuitives Interface, um aus Sprache fundierte, vergleichbare Gebäudekonzepte abzuleiten.',
        en: 'Early-stage building requirements are complex, ambiguous, and fragmented across stakeholders. An intuitive layer is missing to turn natural language into structured, comparable concepts.',
        pl: 'Wczesne wymagania dotyczące budynków są złożone i rozproszone. Brakuje intuicyjnego interfejsu przekładającego język naturalny na rzetelne scenariusze.',
      },
      userNeeds: {
        de: 'Schnelle Übersetzung von Sprach-Briefings in handfeste Planungsparameter, transparente Gegenüberstellung von Kosten, Energie und CO₂ sowie offene Anbindung an BIM- und Building-Twin-Systeme.',
        en: 'Rapid translation of conversational briefs into planning parameters, transparent trade-offs across cost, energy, and carbon, and open connectivity to BIM / Building Twins.',
        pl: 'Szybkie tłumaczenie briefów na parametry projektowe, przejrzyste porównanie kosztów, energii i CO₂ oraz integracja z BIM.',
      },
      hypothesesAndDecisions: {
        de: 'Hypothese: KI sollte nicht Architekten ersetzen, sondern als Decision-Support-System Zielkonflikte frühzeitig auflösen. Produktentscheidung: Kombination aus Chat-Copilot, strukturiertem Building Brief und multi-kriteriellem Decision Compass.',
        en: 'Hypothesis: AI should not replace engineers, but act as decision support to resolve early trade-offs. Product decision: Pair conversational copilot with structured briefs and multi-criteria comparison.',
        pl: 'Hipoteza: AI powinno wspierać decyzje, a nie zastępować inżynierów. Decyzja: Połączenie asystenta konwersacyjnego, ustrukturyzowanego briefu i kompasu decyzyjnego.',
      },
      solution: {
        de: 'Ein 6-stufiger Produkt-Workflow: Chat Input → AI Processing → Concept Generation (Cost Efficient, Balanced, Low Carbon) → Comparison → Decision Support → BIM / Building Twin Connection.',
        en: 'A 6-stage product workflow: Chat Input → AI Processing → Concept Generation (Cost Efficient, Balanced, Low Carbon) → Comparison → Decision Support → BIM / Building Twin Connection.',
        pl: '6-etapowy proces: Chat Input → AI Processing → Concept Generation → Comparison → Decision Support → BIM / Building Twin Connection.',
      },
      learnings: {
        de: 'KI unterstützt Entscheidungen. Experten bleiben verantwortlich für ingenieurtechnische Beschlüsse. Der größte Hebel liegt in der transparenten Abwägung alternativer Szenarien vor der Detailplanung.',
        en: 'AI supports decisions. Experts remain responsible for engineering decisions. The highest leverage lies in transparently comparing scenarios before committing to detailed design.',
        pl: 'AI wspiera decyzje. Eksperci pozostają odpowiedzialni za wybory inżynieryjne. Największa wartość to przejrzyste porównanie scenariuszy przed fazą wykonawczą.',
      },
      transparencyNote: {
        de: 'Unabhängiges Produktkonzept & interaktiver Prototyp. Die Daten im Prototyp sind fiktive Demonstrationsdaten und stellen keine realen Berechnungen dar.',
        en: 'Independent product concept & interactive prototype. Prototype data is fictional demonstration data and does not represent verified engineering calculations.',
        pl: 'Niezależna koncepcja produktu i interaktywny prototyp. Dane są fikcyjnymi danymi demonstracyjnymi.',
      },
    },
  },
  {
    id: 'street-life',
    number: '03',
    name: 'Street.life',
    title: 'street.life / FanPulse',
    subtitle: 'Digital product concept for improving event discovery, ticketing and the live-event experience.',
    description: {
      de: 'Ein Product-Management-Konzept zur Weiterentwicklung einer Eventplattform von einer transaktionsorientierten Nutzung hin zu einer kontinuierlichen Event Experience.',
      en: 'A product management concept evolving an event platform from transactional ticket sales into an ongoing community event experience.',
      pl: 'Koncepcja Product Managementu przekształcająca platformę biletową z narzędzia transakcyjnego w ciągłe doświadczenie społecznościowe.',
    },
    tags: ['Product Discovery', 'User Research', 'Customer Journey', 'MVP'],
    mediaKey: 'streetLifeImage',
    projectTypeBadge: {
      de: 'Strategisches Produktkonzept · MVP-Design',
      en: 'Strategic Product Concept · MVP Design',
      pl: 'Strategiczna koncepcja produktu · Projekt MVP',
    },
    caseStudy: {
      problem: {
        de: 'Klassische Ticketing-Portale enden nach dem Bezahlvorgang. Fans fühlen sich vor und nach dem Event allein gelassen; Veranstalter verlieren den direkten Draht zu ihren treuesten Besuchern.',
        en: 'Traditional ticketing portals conclude user interaction at checkout. Fans are left disconnected before and after the event; organizers lose direct relationships with their core audience.',
        pl: 'Tradycyjne platformy biletowe kończą kontakt po zapłacie. Fani pozostają bez wsparcia przed i po wydarzeniu, a organizatorzy tracą cenny kontakt ze społecznością.',
      },
      userNeeds: {
        de: 'Reibungslose Vorbereitung (Anreise, Offline-Ticket, Barrierefreiheit, Sicherheit) und echter Austausch mit Gleichgesinnten vor und nach dem Konzert.',
        en: 'Seamless preparation (transit, offline ticket pass, safety, accessibility) and peer connection before and after the concert.',
        pl: 'Sprawna organizacja (dojazd, bilet offline, bezpieczeństwo) oraz kontakt ze społecznością przed i po wydarzeniu.',
      },
      hypothesesAndDecisions: {
        de: 'Hypothese: Relevante Kundenbindung entsteht nicht im Checkout, sondern im emotionalen Vorfeld des Events. Produktentscheidung: Erweiterung um eine Begleit-App mit Offline-Ticket, Community-Spaces und KI-Serviceassistenten.',
        en: 'Hypothesis: Lasting retention forms in the anticipation phase, not at checkout. Product decision: Expand platform into an event companion with offline passes and community hubs.',
        pl: 'Hipoteza: Lojalność buduje się przed wydarzeniem, nie przy płatności. Decyzja: Rozbudowa platformy o cyfrowego towarzysza z biletem offline.',
      },
      customerJourney: [
        { step: '01 Discover', desc: { de: 'Events nach Musikgeschmack & Freundeskreis entdecken', en: 'Discover events tailored to music tastes and friend circles', pl: 'Odkrywanie wydarzeń dopasowanych do gustu muzycznego' } },
        { step: '02 Inform', desc: { de: 'Klarer Überblick über Line-up, Location & Barrierefreiheit', en: 'Clear line-up details, venue accessibility, and schedules', pl: 'Przejrzysty harmonogram, lokalizacja i dostępność' } },
        { step: '03 Decide', desc: { de: 'Gemeinsame Abstimmung mit Freunden direkt in der App', en: 'Group consensus and friend voting directly within the app', pl: 'Grupowe głosowanie ze znajomymi bezpośrednio w aplikacji' } },
        { step: '04 Ticket', desc: { de: 'Transparenter 2-Klick-Kauf ohne versteckte Gebühren', en: 'Transparent two-click checkout with zero hidden fees', pl: 'Przejrzysty zakup bez ukrytych opłat w 2 kliknięciach' } },
        { step: '05 Prepare', desc: { de: 'Packlisten, Anreise-Buddies & Community-Vorfreude', en: 'Packing guides, carpool coordination & anticipation chat', pl: 'Wskazówki dojazdu, koordynacja wspólnej trasy i czat' } },
        { step: '06 Experience', desc: { de: 'Live-Updates, Timetable-Alarm und Offline-Ticket', en: 'Live stage alerts, timetable reminders & offline wallet', pl: 'Powiadomienia na żywo, harmonogramy i bilet offline' } },
        { step: '07 Engage', desc: { de: 'Community-Galerie, Setlist-Voting und Feedback', en: 'Community gallery, setlist polling, and direct feedback', pl: 'Galeria społeczności, głosowanie na setlistę i opinie' } },
        { step: '08 Return', desc: { de: 'Treuebelohnungen, Vorkaufsrechte und nächste Events', en: 'Loyalty rewards, pre-sale perks, and curated next events', pl: 'Program lojalnościowy i pierwszeństwo zakupu na kolejne eventy' } },
      ],
      solution: {
        de: 'FanPulse erweitert die Plattform durch: Reibungsloses Ticketing, KI-gestützte Vorbereitung, personalisierte Event-Entdeckung, Festival-Community-Spaces und automatisierte Return-Loops.',
        en: 'FanPulse evolves the ecosystem via frictionless ticketing, AI-assisted logistics, tailored discovery, dedicated fan spaces, and automated re-engagement cycles.',
        pl: 'FanPulse wzbogaca platformę o: płynny zakup biletów, wsparcie AI, spersonalizowane rekomendacje, przestrzeń społecznościową i pętle powracających fanów.',
      },
      mvp: {
        de: 'MVP-Fokus: 1) Universelles Offline-Ticket, 2) Event-Chatroom für Ticketinhaber, 3) Intelligenter Push-Assistent bei Fahrplan- oder Wetteränderungen.',
        en: 'MVP Focus: 1) Universal offline pass, 2) Verified attendee group chat, 3) Smart push concierge notifying of timetable or weather shifts.',
        pl: 'Zakres MVP: 1) Portfel biletów offline, 2) Czat dla posiadaczy biletów, 3) Asystent powiadomień o zmianach godzin lub pogody.',
      },
      learnings: {
        de: 'Das eigentliche Produkt ist nicht das Ticket, sondern das Gemeinschaftserlebnis. Ein digitaler Begleiter vor und während des Events steigert die Wiederbuchungsrate signifikant.',
        en: 'The genuine product is not the ticket stub, but the shared human moment. Elevating the pre- and post-event touchpoints drives sustainable retention.',
        pl: 'Prawdziwym produktem nie jest sam bilet, lecz wspólne przeżycie. Cyfrowy towarzysz przed i w trakcie wydarzenia znacząco zwiększa powracalność fanów.',
      },
      successMetrics: {
        de: 'Konzeptionelle Ziel-KPIs (geplanter Pilot-Rahmen): Angestrebte Steigerung der Wiederbuchungsrate um +25 %, Entlastung des Vor-Ort-Info-Desks um bis zu 40 %, Erhöhung des NPS im Event-Lifecycle.',
        en: 'Conceptual Target KPIs (Pilot Framework): Targeted +25% repeat booking rate, up to 40% relief for on-site info desks, and elevated lifecycle NPS.',
        pl: 'Koncepcyjne docelowe KPI (ramy pilotażu): Planowany wzrost powracalności o +25%, odciążenie punktów informacyjnych o 40% i wyższy NPS.',
      },
      transparencyNote: {
        de: 'Strategisches Produktkonzept & UX-Architektur. Kennzahlen stellen modellierte Ziel-KPIs für einen zukünftigen MVP-Pilotbetrieb dar.',
        en: 'Strategic product concept & UX architecture. Metrics are modeled target KPIs for upcoming pilot validation.',
        pl: 'Strategiczna koncepcja produktu i architektura UX. Wskaźniki są celami modelowymi dla przyszłego pilotażu.',
      },
    },
  },
  {
    id: 'circulartwin-ai',
    number: '04',
    name: 'CircularTwin AI',
    title: 'CircularTwin AI — Product Intelligence',
    subtitle: 'From Product Passport to Product Intelligence.',
    description: {
      de: 'Eine konzeptionelle, KI-gestützte Product-Intelligence-Plattform, die Produkt-, Material-, Umwelt- und Compliance-Daten in transparente zirkuläre Entscheidungen transformiert.',
      en: 'A conceptual AI-powered Product Intelligence platform that transforms product, material, environmental and compliance data into transparent circular decisions.',
      pl: 'Koncepcyjna platforma Product Intelligence wspierana przez AI, przekształcająca dane produktowe, materiałowe, środowiskowe i regulacyjne w przejrzyste decyzje cyrkularne.',
    },
    tags: ['AI', 'Circular Economy', 'Sustainability', 'Decision Support'],
    mediaKey: 'circularTwinCover',
    projectTypeBadge: {
      de: 'Konzeptstudie · Digital Transformation Manager (IHK)',
      en: 'Concept Study · Digital Transformation Manager (IHK)',
      pl: 'Studium koncepcyjne · Digital Transformation Manager (IHK)',
    },
    caseStudy: {
      problem: {
        de: 'Produktdaten, Materialzusammensetzungen, Umweltwerte und Compliance-Belege existieren oft fragmentiert über verschiedene Systeme und Dokumente hinweg. Digitale Daten allein schaffen jedoch noch keine zirkuläre Entscheidung (Repair, Refurbish, Reuse, Recycle, Replace).',
        en: 'Product, material, environmental and compliance information can exist across different systems, documents and responsibilities. But digital data alone does not automatically create a transparent circular decision.',
        pl: 'Informacje o produkcie, materiałach, środowisku i zgodności istnieją w rozproszonych systemach. Same dane cyfrowe nie tworzą jednak automatycznie przejrzystej decyzji cyrkularnej.',
      },
      userNeeds: {
        de: 'Ganzheitliche Entscheidungsgrundlage: Technische Machbarkeit, CO₂-Bilanz, wirtschaftliche Kosten und Materialerhalt müssen in einem gemeinsamen Entscheidungskontext bewertet werden.',
        en: 'Holistic decision context: Technical feasibility, environmental footprint, cost, and material retention must be evaluated simultaneously.',
        pl: 'Spójny kontekst decyzyjny: wykonalność techniczna, bilans CO₂, koszty i retencja materiałów muszą być oceniane łącznie.',
      },
      hypothesesAndDecisions: {
        de: 'Wenn Produkt-, Material-, Umwelt- und Compliance-Daten in einer Product-Intelligence-Schicht gebündelt und durch regelbasierte Validierung und KI-Analyse gestützt werden, lassen sich zirkuläre Entscheidungen effizienter, transparenter und datenbasierter treffen.',
        en: 'If product, material, environmental and compliance data are combined in one Product Intelligence layer and supported by rule-based validation and AI analysis, circular decisions can be prepared more efficiently, transparently and data-driven.',
        pl: 'Gdy dane produktowe, materiałowe, środowiskowe i regulacyjne zostaną połączone w jednej warstwie Product Intelligence, decyzje cyrkularne stają się bardziej przejrzyste i oparte na faktach.',
      },
      solution: {
        de: 'CircularTwin AI verbindet einen digitalen Produkt-Zwilling mit regelbasierter Datenvalidierung, einem zirkulären Entscheidungskompass und einem erklärenden KI-Copiloten für menschliche Experten.',
        en: 'CircularTwin AI unites a digital Product Twin with rule-based data trust verification, a Circular Decision Compass, and an explainable AI Copilot for expert human decisions.',
        pl: 'CircularTwin AI łączy cyfrowego bliźniaka produktu z weryfikacją jakości danych, kompasem decyzji cyrkularnych i asystentem AI dla ekspertów.',
      },
      learnings: {
        de: 'Die eigentliche Chance liegt nicht in einem weiteren statischen Produktpass, sondern in der intelligenten Entscheidungsschicht (Decision Intelligence), die Menschen hilft zu entscheiden, was als Nächstes geschehen soll.',
        en: 'The real opportunity is not another static product passport; it is the intelligence layer that helps people decide what should happen next.',
        pl: 'Prawdziwą szansą nie jest kolejny paszport produktu, lecz warstwa inteligencji decyzyjnej wspierająca człowieka w wyborze najlepszego kolejnego cyklu życia.',
      },
      transparencyNote: {
        de: 'Konzeptstudie im Rahmen des Projekts Digital Transformation Manager (IHK). Schüco International KG dient als konzeptioneller Referenzfall auf Basis öffentlich zugänglicher Informationen. Alle Werte sind fiktive Demonstrationsdaten.',
        en: 'Concept study developed as part of Digital Transformation Manager (IHK) project. Schüco International KG is used as a conceptual reference case based on public information. All values are fictional demonstration data.',
        pl: 'Studium koncepcyjne w ramach projektu Digital Transformation Manager (IHK). Wszystkie wartości są fikcyjnymi danymi demonstracyjnymi.',
      },
    },
  },
  {
    id: 'gain',
    number: '05',
    name: 'GAIN',
    title: 'GAIN V2.0 — Streaming Discovery & Movie Matching',
    subtitle: 'Less scrolling. More watching.',
    category: 'Consumer Product · Entertainment Tech',
    description: {
        de: "Eigenständige Live-Web-App zur Filmauswahl: Würfeln, Swipe und gemeinsames Matching mit echten Netflix-Katalogdaten und Streaming-Links.",
        en: "Independent live web app for movie discovery: dice, swipe and group matching powered by real Netflix catalogue data and streaming links.",
        pl: "Niezależna aplikacja webowa online: losowanie, swipe i grupowe dopasowanie filmów na podstawie rzeczywistych danych katalogu Netflix i linków do odtwarzania.",
    },
    tags: ['Product Management', 'API Integration', 'UX', 'Base44', 'Data Quality'],
    mediaKey: 'gainImage',
    externalAppUrl: 'https://natflixgain.base44.app',
    projectTypeBadge: {
        de: "LIVE · V2.0 · Streaming-Katalog",
        en: "LIVE · V2.0 · Streaming catalogue",
        pl: "LIVE · V2.0 · Katalog streamingowy",
    },
    caseStudy: {
      problem: {
        de: 'Choice Overload auf Streaming-Plattformen: Nutzer können viel Zeit mit dem Scrollen durch umfangreiche Kataloge verbringen („Netflix Paralysis“), brechen frustriert ab oder wählen resigniert Wiederholungen alter Inhalte.',
        en: 'Choice overload on video streaming platforms: Viewers may spend considerable time scrolling through extensive catalogues ("Netflix Paralysis"), often giving up frustrated or defaulting to old re-runs.',
        pl: 'Problem przeciążenia wyborem na platformach streamingowych: Użytkownicy mogą długo przewijać katalog, często rezygnując z seansu z powodu frustracji.',
      },
      userNeeds: {
        de: 'Schnelle Entscheidungsfindung (< 2 Minuten), Filterung nach aktuellem Gemütszustand und verfügbarer Zeit, Entlastung von kognitiver Ermüdung.',
        en: 'Decision in under 2 minutes, filtering by current emotional state and available watch window, relief from choice fatigue.',
        pl: 'Szybka decyzja (< 2 minuty), filtrowanie według nastroju i dostępnego czasu, redukcja zmęczenia decyzyjnego.',
      },
      hypothesesAndDecisions: {
        de: 'Hypothese: Eine strikte Begrenzung auf maximal 3 kuratierte Empfehlungen senkt die Abbruchquote signifikant. Produktentscheidung: Implementierung eines geführten Mood-Sliders mit transparenten Match-Signalen statt endloser Textlisten.',
        en: 'Hypothesis: Capping options to 3 curated recommendations significantly reduces drop-off. Product decision: Guided mood sliders with clear match reasoning instead of endless carousels.',
        pl: 'Hipoteza: Ograniczenie wyboru do maks. 3 rekomendacji znacząco redukuje porzucenia. Decyzja: Suwak nastroju z jasnym uzasadnieniem dopasowania.',
      },
      successMetrics: {
        de: 'Geplante Testmetriken: Zeit bis zur Filmentscheidung, Abbruchrate, Vetos pro Gruppensitzung und Klicks auf Streaming-Links (kein Nachweis tatsächlicher Wiedergabe). Ergebnisse eines durchgeführten randomisierten Nutzertests sind hier noch nicht belegt.',
        en: 'Proposed experiment KPIs: time-to-decision, drop-off rate, veto count per group session and outbound streaming-link clicks (not verified playback). Results of a randomized user study are not yet documented here.',
        pl: 'Planowane wskaźniki: czas wyboru filmu, odsetek porzuceń, liczba wet w sesji grupowej i kliknięcia linków do streamingu (nie potwierdzają odtwarzania). Wyniki randomizowanego testu nie zostały jeszcze udokumentowane.',
      },
      transparencyNote: {
        de: "Eigenständiges Produkt, keine offizielle Netflix-Partnerschaft. Katalogdaten: Streaming Availability API (Movie of the Night). Release am 07.12.2026 laut Projektstand; unabhängige technische Abnahme und Nutzerstudie stehen aus. Demo-Fallback ist gekennzeichnet.",
        en: "Independent product, not an official Netflix partnership. Catalogue data: Streaming Availability API (Movie of the Night). Release reported on 7 Dec 2026; independent technical acceptance and user research remain pending. Demo fallback is labelled.",
        pl: "Niezależny produkt, bez oficjalnego partnerstwa z Netflix. Dane: Streaming Availability API (Movie of the Night). Wydanie zgłoszone 7.12.2026; niezależna weryfikacja techniczna i badania użytkowników są jeszcze przed nami. Dane demonstracyjne są oznaczone.",
      },
      research: {
        de: 'Discovery-Hypothese: Kognitive Belastung durch zu viele Auswahlmöglichkeiten sowie fehlender Stimmungskontext erschweren die Entscheidung. Dies soll in Nutzertests geprüft werden.',
        en: 'Discovery hypothesis: choice overload and a lack of mood context may delay decisions. This still requires user research.',
        pl: 'Hipoteza badawcza: nadmiar opcji i brak kontekstu nastroju mogą opóźniać decyzję. Wymaga to badań użytkowników.',
      },
      jtbd: {
        de: '„Wenn ich nach einem anstrengenden Tag auf der Couch entspannen will, möchte ich in unter 2 Minuten einen Film finden, der zu meiner aktuellen Stimmung passt, damit ich meine freie Zeit mit echtem Entertainment verbringe statt mit Suchen.“',
        en: '"When I want to unwind on the couch after an exhausting workday, I want to find a matching film in under 2 minutes, so that I spend my limited leisure time enjoying content rather than endlessly searching."',
        pl: '„Kiedy chcę odpocząć po ciężkim dniu, chcę znaleźć film w mniej niż 2 minuty dopasowany do mojego nastroju, aby cieszyć się seansem, a nie marnować czas na szukanie.”',
      },
      painPoints: [
        {
          de: 'Endlose, repetitive horizontale Carousels ohne situativen Bezug',
          en: 'Endless repetitive horizontal carousels detached from current context',
          pl: 'Nieskończone, powtarzające się listy bez uwzględnienia nastroju',
        },
        {
          de: 'Kognitive Ermüdung durch zu viele gleichwertige Vorschläge',
          en: 'Cognitive fatigue resulting from too many undifferentiated suggestions',
          pl: 'Zmęczenie decyzyjne spowodowane nadmiarem identycznie prezentowanych opcji',
        },
        {
          de: 'Enttäuschung über Trailervorschauen, die falsche Erwartungen wecken',
          en: 'Frustration with autoplay trailers setting inaccurate expectations',
          pl: 'Rozczarowanie zwiastunami budującymi mylne oczekiwania',
        },
      ],
      howMightWe: {
        de: 'Wie können wir den Entscheidungsprozess von passivem Browsing in eine intuitive, stimmungsgesteuerte 30-Sekunden-Entdeckung verwandeln?',
        en: 'How might we transform the decision loop from passive scrolling into an intuitive, mood-driven 30-second discovery flow?',
        pl: 'Jak moglibyśmy przekształcić pasywne przeglądanie w intuicyjne, 30-sekundowe odkrywanie oparte na nastroju?',
      },
      solution: {
        de: "GAIN verbindet spielerische Filmauswahl (Würfel, Swipe, Solo- und Gruppen-Modus) mit einem länderspezifischen Streaming-Katalog. Deutschland ist Standard; Polen, Österreich und die Schweiz sind unter anderem wählbar. Nutzer werden über den bereitgestellten Link zum Streaming-Anbieter weitergeleitet.",
        en: "GAIN combines playful movie discovery (dice, swipe, solo and group modes) with a country-specific streaming catalogue. Germany is the default; Poland, Austria and Switzerland are among the selectable markets. The supplied link opens the streaming provider.",
        pl: "GAIN łączy losowanie, swipe oraz tryby solo i grupowy z katalogiem streamingowym dla wybranego kraju. Domyślne są Niemcy; dostępne są m.in. Polska, Austria i Szwajcaria. Link prowadzi do dostawcy streamingu.",
      },
      coreFeatures: [
        {
          "title": "Real Streaming Catalogue",
          "desc": {
            "de": "Länderspezifische Netflix-Verfügbarkeit und direkte Anbieterlinks.",
            "en": "Country-specific Netflix availability and direct provider links.",
            "pl": "Dostępność Netflix według kraju i bezpośrednie linki."
          }
        },
        {
          "title": "Playful Discovery",
          "desc": {
            "de": "Filmwürfel, Swipe, Solo- und Gruppen-Matching.",
            "en": "Movie dice, swipe, solo and group matching.",
            "pl": "Losowanie, swipe i dopasowanie solo oraz grupowe."
          }
        },
        {
          "title": "Data Trust & Resilience",
          "desc": {
            "de": "Serverseitiger API-Schlüssel, sechs Stunden Cache, Aktualisierungszeit und gekennzeichneter Demo-Fallback.",
            "en": "Server-side API key, six-hour cache, refresh timestamp and labelled demo fallback.",
            "pl": "Klucz API po stronie serwera, sześciogodzinny cache, czas aktualizacji i oznaczony tryb demo."
          }
        }
      ],
      prototype: {
        de: "V1: interaktiver High-Fidelity-Prototyp. V2.0: veröffentlichte Base44-Web-App mit Streaming Availability API, serverseitigem Secret, sechs Stunden Cache, Pagination und Live-/Demo-Kennzeichnung. DE und PL wurden laut Implementierungsbericht geprüft. Filmcover, Beschreibung, Genre, Jahr, Bewertung und Streaming-Link stammen aus der API, soweit verfügbar.",
        en: "V1: interactive high-fidelity prototype. V2.0: published Base44 web app with Streaming Availability API, server-side secret, six-hour cache, pagination and live/demo labelling. DE and PL were checked according to the implementation report. Posters, descriptions, genres, years, ratings and streaming links come from the API where available.",
        pl: "V1: interaktywny prototyp. V2.0: opublikowana aplikacja Base44 z API Streaming Availability, kluczem po stronie serwera, sześciogodzinną pamięcią podręczną, paginacją i oznaczeniem danych live/demo. Według raportu wdrożenia sprawdzono DE i PL. API dostarcza plakaty, opisy, gatunki, lata, oceny i linki, jeśli są dostępne.",
      },
      usabilityTesting: {
        de: "Nächster Validierungsschritt: unabhängige Live-Abnahme und moderierte Nutzertests für Solo- und Gruppenentscheidungen. Die Zielgröße unter zwei Minuten ist eine Hypothese; belastbare Messwerte liegen hier noch nicht vor.",
        en: "Next validation step: independent live acceptance and moderated usability tests for solo and group decisions. The under-two-minute target is a hypothesis; verified measurements are not yet documented.",
        pl: "Kolejny krok: niezależna weryfikacja wersji live i moderowane testy wyboru solo oraz w grupie. Cel poniżej dwóch minut jest hipotezą; brak udokumentowanych pomiarów.",
      },
      learnings: {
        de: "Produktentscheidung: Weniger Auswahl, mehr Orientierung. Der Schritt von Demo-Daten zu einem echten Katalog macht die Verfügbarkeit zu einem zentralen Qualitätskriterium. Der tatsächliche Einfluss auf Entscheidungszeit und Zufriedenheit wird noch gemessen.",
        en: "Product decision: fewer choices, more guidance. Moving from demo data to a real catalogue makes availability a core quality criterion. Impact on decision time and satisfaction remains to be measured.",
        pl: "Decyzja produktowa: mniej opcji, więcej wskazówek. Przejście z danych demonstracyjnych na rzeczywisty katalog sprawia, że dostępność staje się kluczowym kryterium jakości. Wpływ na czas decyzji i satysfakcję wymaga pomiaru.",
      },
    },
  },
  {
    id: 'vinyl',
    number: '06',
    name: 'Vinyl',
    title: 'Vinyl — AI Event Support',
    subtitle: 'Your event. Your ticket. Your AI.',
    description: {
      de: 'Ein eigenständiges KI-Produktkonzept, das Eventinformationen, Offline-Tickets und intelligenten Kundenservice in einer Anwendung verbindet.',
      en: 'An independent AI product concept combining event logistics, offline digital passes, and intelligent attendee support in a single experience.',
      pl: 'Autorska koncepcja produktu AI łącząca informacje o wydarzeniach, bilety offline i inteligentną obsługę uczestników w jednej aplikacji.',
    },
    tags: ['AI Product', 'AI Agent', 'Customer Support', 'UX'],
    mediaKey: 'vinylImage',
    projectTypeBadge: {
      de: 'Eigenständiges KI-Produktkonzept · Spezifikation',
      en: 'Independent AI Product Concept · Specification',
      pl: 'Autorska koncepcja produktu AI · Specyfikacja',
    },
    caseStudy: {
      problem: {
        de: 'Auf Großveranstaltungen bricht häufig das Mobilfunknetz zusammen. Fans können ihre Online-Tickets nicht abrufen und finden keine verlässlichen Antworten auf dringende Fragen (z. B. Einlasszeiten, Schließfächer, Fundsachen).',
        en: 'Mobile networks frequently saturate at massive festivals. Attendees cannot load web tickets and find no immediate answers to critical queries (entry gates, lockers, lost items).',
        pl: 'Podczas dużych festiwali sieci komórkowe często zawodzą. Uczestnicy nie mogą załadować biletów ani uzyskać szybkich informacji o bramkach, depozytach czy harmonogramie.',
      },
      userNeeds: {
        de: 'Garantierter Einlass ohne Netzverbindung, sofortige Auskunft zu Sicherheits- und Orientierungsfragen ohne langes Warten in Warteschlangen.',
        en: 'Guaranteed venue access without cell signal, instant responses to safety and logistical FAQs without waiting in long queues.',
        pl: 'Pewny wstęp na teren imprezy bez zasięgu sieci, błyskawiczne odpowiedzi na pytania organizacyjne bez stania w kolejkach.',
      },
      hypothesesAndDecisions: {
        de: 'Hypothese: Ein lokaler On-Device-KI-Assistent mit gecachten Event-Daten kann 80 % der Standardfragen ohne Serververbindung beantworten. Produktentscheidung: Offline-First-Architektur mit lokaler Datenhaltung und Ein-Klick-Mensch-Eskalation.',
        en: 'Hypothesis: An edge-capable on-device AI assistant with cached festival data can resolve 80% of standard questions offline. Product decision: Offline-first architecture with local cache and one-tap human escalation.',
        pl: 'Hipoteza: Lokalny asystent AI z zapisanymi danymi rozwiąże 80% pytań bez połączenia z serwerem. Decyzja: Architektura offline-first z szybką eskalacją do człowieka.',
      },
      coreFeatures: [
        {
          title: '01 OFFLINE TICKET',
          desc: {
            de: 'Kryptografisch gesichertes Ticket-Wallet, das ohne jegliche Internetverbindung am Einlass fehlerfrei funktioniert.',
            en: 'Cryptographically cached digital pass that scans reliably at gates with zero internet connectivity.',
            pl: 'Zabezpieczony portfel biletowy działający w 100% offline bez konieczności połączenia z siecią.',
          },
        },
        {
          title: '02 AI EVENT ASSISTANT',
          desc: {
            de: 'Kontextbewusster KI-Concierge, der FAQs, Geländepläne, Timetables und Line-up-Empfehlungen in natürlicher Sprache beantwortet.',
            en: 'Context-aware AI concierge answering venue maps, safety FAQs, and timetable inquiries in natural conversational language.',
            pl: 'Inteligentny asystent odpowiadający na pytania o plan terenu, line-up i bezpieczeństwo w naturalnym języku.',
          },
        },
        {
          title: '03 CUSTOMER SERVICE & ESCALATION',
          desc: {
            de: 'Automatisierte Sofortlösung für 80 % der Standardanfragen mit nahtloser Eskalation an menschliche Helfer vor Ort bei Notfällen.',
            en: 'Instant automated resolution for 80% of routine inquiries with one-tap human escalation for on-site emergencies.',
            pl: 'Automatyczne rozwiązywanie 80% typowych zgłoszeń oraz natychmiastowe przekazanie do personelu na miejscu.',
          },
        },
      ],
      solution: {
        de: 'VINYL vereint ein Offline-First Wallet mit einem smarten lokalen KI-Agenten, der auch bei schwachem Signal agil und verlässlich unterstützt.',
        en: 'VINYL pairs an offline-first pass wallet with an edge-capable AI assistant delivering reassurance when infrastructure fails.',
        pl: 'VINYL łączy portfel biletowy działający w trybie offline ze sprytnym agentem AI, który pomaga nawet przy braku sygnału.',
      },
      learnings: {
        de: 'Für Event-Apps ist Ausfallsicherheit kein technisches Detail, sondern das Vertrauensfundament schlechthin. KI muss in kritischen Momenten Reibung nehmen, nicht hinzufügen.',
        en: 'For live experiences, resilience is not an implementation detail; it is the bedrock of attendee trust. AI must reduce stress in high-friction environments.',
        pl: 'W aplikacjach eventowych niezawodność offline to fundament zaufania. Sztuczna inteligencja musi redukować stres, a nie dodawać barier.',
      },
      successMetrics: {
        de: 'Hypothesenbasierte Zielmetriken: 0 % Einlass-Abbrüche durch Netzausfall (100 % Offline-Readiness), Beantwortung von 80 % der Standardanfragen in unter 15 Sekunden.',
        en: 'Hypothetical Target Metrics: 0% gate failures due to network blackout (100% offline readiness), 80% automated resolution in under 15 seconds.',
        pl: 'Docelowe wskaźniki walidacyjne: 0% problemów z wejściem przy braku sieci (100% gotowości offline), rozwiązanie 80% pytań w mniej niż 15 sekund.',
      },
      transparencyNote: {
        de: 'Konzeptionelle Produktspezifikation. Zielmetriken dienen als Validierungskriterien für Tests unter realitätsnahen Festivalbedingungen.',
        en: 'Conceptual product specification. Target metrics serve as validation criteria for field testing.',
        pl: 'Koncepcyjna specyfikacja produktu. Wskaźniki służą jako kryteria walidacji w testach terenowych.',
      },
      nextSteps: {
        de: 'Die VINYL-App wird als eigenständige Anwendung weiterentwickelt und evaluiert.',
        en: 'The VINYL application is developed independently and validated in live venue conditions.',
        pl: 'Aplikacja VINYL jest rozwijana jako niezależny produkt i przygotowywana do testów.',
      },
    },
  },
  {
    id: 'dine-ease',
    number: '07',
    name: 'Dine-Ease',
    title: 'Dine-Ease',
    subtitle: 'From manual shift planning to intelligent workforce management.',
    description: {
      de: 'Ein digitales Produktkonzept zur Vereinfachung der Personaleinsatzplanung durch strukturierte Verfügbarkeiten, automatisierte Planung und KI-Unterstützung.',
      en: 'A digital product concept streamlining staff shift scheduling via structured availability capture, automated roster building, and AI support.',
      pl: 'Koncepcja produktu cyfrowego usprawniająca planowanie grafików pracowniczych poprzez ustrukturyzowaną dostępność i wsparcie AI.',
    },
    tags: ['Automation', 'AI', 'UX', 'System Thinking'],
    mediaKey: 'dineEaseImage',
    projectTypeBadge: {
      de: 'B2B-Produktkonzept · Workflow-Automatisierung',
      en: 'B2B Product Concept · Workflow Automation',
      pl: 'Koncepcja produktu B2B · Automatyzacja procesów',
    },
    caseStudy: {
      problem: {
        de: 'Gastronomie-Schichtplanung erfolgt oft auf WhatsApp-Gruppen, Zetteln oder chaotischen Excel-Listen. Schichtleiter verlieren jede Woche Stunden mit Tauschanfragen und kurzfristigen Ausfällen.',
        en: 'Hospitality scheduling frequently relies on fragmented WhatsApp threads, paper notes, or brittle spreadsheets. Shift leads spend hours reconciling swaps and last-minute no-shows.',
        pl: 'Planowanie grafików w gastronomii wciąż opiera się na chaotycznych grupach WhatsApp i notatkach. Managerowie marnują godziny na ustalanie zamian.',
      },
      userNeeds: {
        de: 'Mitarbeiter wünschen transparente, faire Dienstpläne und unkomplizierten Schichttausch. Schichtleiter benötigen schnelle, rechtskonforme Pläne ohne Kommunikationschaos.',
        en: 'Staff need transparent, fair schedules and easy peer swaps. Shift leads require fast, compliant roster generation free from message clutter.',
        pl: 'Pracownicy oczekują przejrzystych grafików i łatwej wymiany zmian. Managerowie potrzebują szybkiego planowania zgodnego z przepisami.',
      },
      hypothesesAndDecisions: {
        de: 'Hypothese: Hohe Akzeptanz im Team erfordert Consumer-Grade Usability. Produktentscheidung: Mobile Verfügbarkeitseingabe mit 3 Taps, automatisierter KI-Planungsassistent („Mokka“) und transparente Tauschregeln.',
        en: 'Hypothesis: High team adoption demands consumer-grade usability. Product decision: 3-tap mobile availability inputs, automated AI scheduling ("Mokka"), and transparent peer swap rules.',
        pl: 'Hipoteza: Sukces wdrożenia wymaga prostoty aplikacji konsumenckiej. Decyzja: Zgłaszanie dyspozycyjności w 3 kliknięciach, asystent AI „Mokka” i przejrzyste zasady wymiany.',
      },
      solution: {
        de: 'Dine-Ease strukturiert Mitarbeiterverfügbarkeiten, Schichtwünsche und gesetzliche Ruhezeiten in einer intuitiven Plattform mit dem intelligenten Assistenten „Mokka“.',
        en: 'Dine-Ease structures staff availability, shift preferences, and mandatory rest periods within an intuitive dashboard assisted by "Mokka".',
        pl: 'Dine-Ease porządkuje dyspozycyjność pracowników i przepisy prawa pracy w intuicyjnej platformie wspieranej przez asystenta AI „Mokka”.',
      },
      coreFeatures: [
        {
          title: '01 EMPLOYEE AVAILABILITY',
          desc: {
            de: 'Mitarbeiter tragen ihre Wunschzeiten und Sperrtage mit wenigen Fingertipps im mobilen Dashboard ein.',
            en: 'Team members log their preferred shifts and blackout dates with simple mobile taps.',
            pl: 'Pracownicy szybko zgłaszają swoją dyspozycyjność i preferencje w aplikacji mobilnej.',
          },
        },
        {
          title: '02 AI ASSISTANT "MOKKA"',
          desc: {
            de: 'Schlägt optimale Dienstpläne unter Berücksichtigung von Qualifikationen, Verträgen und fairen Wochenendverteilungen vor.',
            en: 'Generates optimal shift rosters balancing skill distribution, contracts, and equitable weekend shifts.',
            pl: 'Generuje zoptymalizowane grafiki z uwzględnieniem kwalifikacji, limitów godzin i sprawiedliwego podziału.',
          },
        },
        {
          title: '03 SMART SHIFT SWAPS',
          desc: {
            de: 'Selbstorganisierter Schichttausch unter Kollegen mit automatischer Genehmigungsprüfung nach Qualifikation.',
            en: 'Peer-to-peer shift swaps with automated qualification checks before manager sign-off.',
            pl: 'Wymiana zmian między pracownikami z automatyczną weryfikacją kwalifikacji przed zatwierdzeniem.',
          },
        },
      ],
      learnings: {
        de: 'Erfolgreiche B2B-Tools für Dienstleister müssen so einfach bedienbar sein wie Consumer-Apps. Hohe Akzeptanz im Team ist der Schlüssel für verlässliche Planungsdaten.',
        en: 'Workforce tools in shift environments must feel as seamless as consumer social apps. Rapid team adoption is essential for planning data integrity.',
        pl: 'Narzędzia B2B dla gastronomii muszą być tak proste jak aplikacje konsumenckie. Zaangażowanie zespołu decyduje o sukcesie wdrożenia.',
      },
      successMetrics: {
        de: 'Modellierte Ziel-KPIs: Reduktion des wöchentlichen Planungsaufwands von 4 Stunden auf unter 30 Minuten, 90 % pünktlich eingereichte Verfügbarkeiten, 40 % weniger unbesetzte Schichten.',
        en: 'Modeled Target KPIs: Reduction in weekly scheduling overhead from 4 hours to <30 minutes, 90% on-time availability input, 40% fewer uncovered shifts.',
        pl: 'Modelowe wskaźniki docelowe: Skrócenie czasu planowania z 4 godzin do <30 minut, 90% terminowości zgłoszeń, 40% mniej braków kadrowych.',
      },
      transparencyNote: {
        de: 'B2B-Produktkonzept & Systemdesign. Kennzahlen repräsentieren quantifizierte Zielkriterien für den bevorstehenden Pilotbetrieb.',
        en: 'B2B product concept & system design. Metrics represent quantified target criteria for upcoming pilot deployment.',
        pl: 'Koncepcja produktu B2B i projekt systemowy. Wskaźniki są skwantyfikowanymi celami dla wdrożenia pilotażowego.',
      },
    },
  },
  {
    id: 'du-bist-nicht-zu-viel',
    number: 'BUCH',
    name: 'Du bist nicht zu viel',
    title: 'Du bist nicht zu viel',
    subtitle: 'From idea to an independent book project.',
    description: {
      de: 'Ein persönliches Buchprojekt, das Schreiben, Produktentwicklung, Markenaufbau, Content Creation und Community verbindet.',
      en: 'A personal book project combining writing, product development, brand identity, content creation, and community building.',
      pl: 'Autorski projekt książkowy łączący pisarstwo, rozwój produktu, budowę marki, tworzenie treści i społeczność.',
    },
    tags: ['Creation', 'Branding', 'Content', 'Community'],
    mediaKey: 'bookCover',
    instagramUrl: 'https://www.instagram.com/frau_en_power2026/',
    projectTypeBadge: {
      de: 'Eigenständiges Buchprojekt · Cover & Community',
      en: 'Independent Book Project · Cover & Community',
      pl: 'Autorski projekt książkowy · Okładka i społeczność',
    },
    caseStudy: {
      problem: {
        de: 'Frauen im modernen Dating-Alltag kämpfen häufig mit Verunsicherung, Ghosting und dem Gefühl, „zu anspruchsvoll“ oder „zu viel“ zu sein. Es fehlte ein humorvoller, ehrlicher und psychologisch fundierter Begleiter ohne erhobenen Zeigefinger.',
        en: 'Women navigating modern dating frequently face self-doubt, ghosting, and the exhausting sentiment of being "too much" or demanding. There was a lack of honest, humorous, and psychologically grounded guidance free of condescension.',
        pl: 'Kobiety we współczesnym randkowaniu często mierzą się z niepewnością i poczuciem, że „wymagają zbyt wiele”. Brakowało szczerej, humorystycznej i psychologicznie mądrej książki.',
      },
      userNeeds: {
        de: 'Ehrliche, psychologisch fundierte Reflexion über Beziehungsdynamiken und Selbstwert, nahbares Storytelling und das Gefühl von Bestätigung und Gemeinschaft.',
        en: 'Honest, psychologically sound reflection on relational dynamics and self-worth, relatable storytelling, and community validation.',
        pl: 'Szczera, psychologicznie oparta refleksja o relacjach i poczuciu własnej wartości oraz poczucie zrozumienia i wspólnoty.',
      },
      hypothesesAndDecisions: {
        de: 'Hypothese: Ein Buch entfaltet die stärkste Wirkung, wenn es mit einem kontinuierlichen digitalen Community-Dialog verschmilzt. Produktentscheidung: Begleitung des Buchprojekts durch thematische Beiträge auf Instagram (@frau_en_power2026).',
        en: 'Hypothesis: A book exerts maximum resonance when coupled with an ongoing social dialogue. Product decision: Connect the book project with related content on Instagram (@frau_en_power2026).',
        pl: 'Hipoteza: Książka osiąga największą siłę, gdy łączy się z ciągłym dialogiem w mediach społecznościowych. Decyzja: Powiązanie projektu książkowego z profilem na Instagramie (@frau_en_power2026).',
      },
      solution: {
        de: 'Eigenständiges Buchkonzept über Dating, Red Flags, Selbstwert und persönliche Grenzen, ergänzt durch eine thematische Instagram-Präsenz (@frau_en_power2026).',
        en: 'An independent book project exploring dating patterns, red flags, self-worth and personal boundaries, with related Instagram content (@frau_en_power2026).',
        pl: 'Autorski projekt książkowy o randkowaniu, czerwonych flagach, samoocenie i granicach osobistych, z towarzyszącą obecnością na Instagramie (@frau_en_power2026).',
      },
      coreFeatures: [
        {
          title: '01 BOOK PRODUCT LIFECYCLE',
          desc: {
            de: 'Von der Konzeptidee über Manuskriptentwicklung bis zur Covergestaltung; die Veröffentlichung steht noch aus.',
            en: 'From initial concept and manuscript development to cover design; publication has not yet taken place.',
            pl: 'Od koncepcji i opracowania manuskryptu do projektu okładki; publikacja jeszcze nie nastąpiła.',
          },
        },
        {
          title: '02 BRAND & VISUAL IDENTITY',
          desc: {
            de: 'Wiedererkennbares Design, nahbare Typografie und visuelles Storytelling für eine moderne weibliche Zielgruppe.',
            en: 'Distinctive brand aesthetic, refined typography, and engaging storytelling tailored to modern women.',
            pl: 'Rozpoznawalny styl graficzny, elegancka typografia i autentyczny storytelling.',
          },
        },
        {
          title: '03 COMMUNITY & DIALOGUE',
          desc: {
            de: 'Thematisch passende Instagram-Präsenz (@frau_en_power2026) als Begleitung des Buchprojekts.',
            en: 'Related Instagram presence (@frau_en_power2026) accompanying the book project.',
            pl: 'Obecność na Instagramie (@frau_en_power2026) towarzysząca projektowi książkowemu.',
          },
        },
      ],
      learnings: {
        de: 'Ein Buch ist ein physisches Produkt mit Customer Journey, Zielgruppenbedürfnissen und Feedback-Zyklen. Authentisches Storytelling schafft die stärkste Bindung.',
        en: 'A book is a tangible product complete with audience discovery, customer journeys, and iteration loops. Vulnerable storytelling builds unmatched retention.',
        pl: 'Książka to pełnoprawny produkt z własną ścieżką użytkownika. Autentyczny storytelling buduje najtrwalszą relację.',
      },
      successMetrics: {
        de: 'Projektstand: Buchkonzept, Manuskriptentwicklung, Covergestaltung und ergänzender Instagram-Auftritt. Veröffentlichung, Verkaufszahlen und unabhängige Wirkungsmessung stehen noch aus.',
        en: 'Project progress: book concept, manuscript development, cover design and related Instagram presence. Publication, sales figures and independent impact measurements are still pending.',
        pl: 'Postęp projektu: koncepcja książki, opracowanie manuskryptu, projekt okładki i profil na Instagramie. Publikacja i dane o sprzedaży nie są jeszcze dostępne.',
      },
      transparencyNote: {
        de: 'Eigenständiges, noch unveröffentlichtes Buchprojekt. Keine Verkaufs-, Reichweiten- oder Leserinnenzahlen als nachgewiesene Ergebnisse ausgewiesen.',
        en: 'Independent book project, not yet published. No unverified sales, audience size or reader engagement figures are presented as established results.',
        pl: 'Autorski projekt książkowy, jeszcze niewydany. Nie podajemy niezweryfikowanych wyników sprzedaży ani liczby obserwujących.',
      },
    },
  },
  {
    id: 'ecomargin-ai',
    number: '08',
    name: 'EcoMargin AI',
    title: 'EcoMargin AI',
    subtitle: 'Restaurant Decision Intelligence',
    category: 'AI · Data · Product Management · Resource Efficiency',
    description: {
      de: 'EcoMargin AI untersucht, wie kleine Gastronomiebetriebe mithilfe von KI vermeidbare Kosten- und Ressourcenverluste erkennen, mögliche Ursachen verstehen und daraus konkrete, messbare Maßnahmen ableiten können.',
      en: 'EcoMargin AI explores how AI can help small hospitality businesses identify avoidable cost and resource losses, understand possible causes and turn insights into measurable operational actions.',
      pl: 'EcoMargin AI bada, jak sztuczna inteligencja może pomóc małym przedsiębiorstwom gastronomicznym identyfikować straty kosztowe i zasobowe, rozumieć przyczyny i przekładać wnioski na wymierne działania operacyjne.',
    },
    tags: ['AI', 'Data Analytics', 'Product Discovery', 'Decision Intelligence', 'Resource Efficiency'],
    mediaKey: 'ecomarginCover',
    projectTypeBadge: {
      de: 'Produkt-Case-Study · Decision Intelligence',
      en: 'Product Case Study · Decision Intelligence',
      pl: 'Studium Przypadku · Decision Intelligence',
    },
    caseStudy: {
      problem: {
        de: 'Kleine Gastronomiebetriebe arbeiten unter starkem Kosten- und Zeitdruck. Relevante Betriebsdaten liegen verstreut über Kasse, Einkauf, Wareneinsatz, Abfall, Personal und Energie. Die Herausforderung ist nicht das bloße Sammeln von Daten, sondern die Übersetzung vorhandener Daten in nützliche Entscheidungen (DATA ≠ DECISION).',
        en: 'Small hospitality businesses operate under intense margin and time pressure. Relevant operational data is scattered across POS, invoices, food cost, prep waste, staffing, and utilities. The core challenge is not collecting more data, but turning existing data into useful operational decisions (DATA ≠ DECISION).',
        pl: 'Małe firmy gastronomiczne działają pod silną presją kosztów i czasu. Dane operacyjne są rozproszone między kasą, zakupami, food costem, stratami, personelem i mediami. Wyzwaniem nie jest gromadzenie kolejnych danych, lecz przekształcanie ich w konkretne decyzje (DATA ≠ DECISION).',
      },
      userNeeds: {
        de: 'Frühzeitiges Erkennen verdeckter Leckstellen, nachvollziehbare Ursachenerklärungen statt undurchschaubarer KI-Vorschläge, risikofreie What-If-Simulationen vor der Umsetzung und eine einfache Vorher/Nachher-Erfolgsmessung.',
        en: 'Early detection of hidden leaks, transparent root-cause explanations instead of black-box prompts, risk-free what-if simulations before implementation, and straightforward before/after measurement.',
        pl: 'Wczesne wykrywanie ukrytych strat, przejrzyste wyjaśnienia przyczyn zamiast czarnej skrzynki, bezpieczne symulacje what-if oraz proste porównanie przed/po.',
      },
      hypothesesAndDecisions: {
        de: 'Produkthypothese: Ein aktiver Entscheidungs- und Experimentier-Workflow (Detect → Understand → Simulate → Experiment → Measure → Learn) stiftet messbar mehr Nutzen als rein passive BI-Dashboards. Produktentscheidung: Aufbau eines fokussierten Entscheidungssystems mit integriertem Experiment-Manager.',
        en: 'Product Hypothesis: An active decision-and-experimentation flow (Detect → Understand → Simulate → Experiment → Measure → Learn) creates measurably higher operational value than passive dashboards. Product Decision: Build a focused decision system centered on actionable what-if experiments.',
        pl: 'Hipoteza: Aktywny przepływ decyzyjny (Detect → Understand → Simulate → Experiment → Measure → Learn) przynosi znacznie większą wartość niż pasywne dashboardy. Decyzja: Stworzenie systemu decyzji opartego na mierzalnych eksperymentach.',
      },
      solution: {
        de: 'EcoMargin AI schließt die Lücke zwischen Daten und Handlung: Von der Anomalie-Erkennung über hypothesengestützte Ursachenanalyse und What-If-Simulation bis zum geführten Testlauf mit Vorher/Nachher-Vergleich und lernendem Entscheidungsgedächtnis.',
        en: 'EcoMargin AI bridges the gap between data and action: from leak detection and hypothesis-based root-cause analysis to what-if simulations, guided testing, before/after evidence, and compounding decision memory.',
        pl: 'EcoMargin AI wypełnia lukę między danymi a działaniem: od wykrywania anomalii i analizy przyczyn, przez symulacje what-if, po testy operacyjne i pamięć decyzji.',
      },
      coreFeatures: [
        {
          title: '01 PROFIT & RESOURCE LEAK DETECTION',
          desc: {
            de: 'Erkennt ungewöhnliche Abweichungen und schleichende Margen- sowie Ressourcenverluste über Waren- und Abfalldaten.',
            en: 'Identifies unusual anomalies and gradual margin or resource losses across purchasing and prep scrap data.',
            pl: 'Wykrywa nietypowe anomalie i stopniowe straty marży oraz surowców w danych magazynowych i sprzedażowych.',
          },
        },
        {
          title: '02 AI ROOT-CAUSE HYPOTHESES',
          desc: {
            de: 'Schlägt plausible Ursachenerklärungen vor — transparent als testbare Hypothesen gekennzeichnet, nicht als Tatsachen.',
            en: 'Suggests plausible operational explanations — clearly labeled as testable hypotheses, never as undisputed facts.',
            pl: 'Proponuje prawdopodobne przyczyny — wyraźnie oznaczone jako hipotezy do weryfikacji, a nie bezwzględne fakty.',
          },
        },
        {
          title: '03 WHAT-IF DECISION LAB',
          desc: {
            de: 'Ermöglicht das risikofreie Durchspielen alternativer Handlungsoptionen und Trade-offs vor der betrieblichen Umsetzung.',
            en: 'Allows operators to explore alternative actions and cost/waste trade-offs virtually before changing kitchen routines.',
            pl: 'Umożliwia wirtualne testowanie alternatywnych działań i kompromisów przed wprowadzeniem zmian w lokalu.',
          },
        },
        {
          title: '04 AI EXPERIMENT MANAGER',
          desc: {
            de: 'Verwandelt eine Handlungsidee in einen zeitlich befristeten, klar definierten und messbaren Testlauf im Betrieb.',
            en: 'Transforms a recommended action into a time-boxed, well-defined, and measurable operational field experiment.',
            pl: 'Przekształca pomysł w ograniczony czasowo, precyzyjnie zdefiniowany i mierzalny eksperyment operacyjny.',
          },
        },
        {
          title: '05 BEFORE / AFTER MEASUREMENT',
          desc: {
            de: 'Vergleicht Kosten, Ausschuss und Kennzahlen vor und nach der Maßnahme auf Basis realer betrieblicher Evidenz.',
            en: 'Directly compares cost, organic waste, and KPIs before and after the action based on concrete operational evidence.',
            pl: 'Porównuje koszty, odpady i wskaźniki przed i po wdrożeniu na podstawie twardych danych operacyjnych.',
          },
        },
        {
          title: '06 DECISION MEMORY',
          desc: {
            de: 'Dokumentiert, was ausprobiert wurde, welche Ergebnisse eintraten und welche Standards dauerhaft beibehalten werden.',
            en: 'Retains institutional knowledge: what was tried, what resulted, and which operational practices should become standard.',
            pl: 'Zachowuje wiedzę organizacji: co przetestowano, jakie były wyniki i które praktyki warto wdrożyć na stałe.',
          },
        },
      ],
      learnings: {
        de: 'Mehr Daten führen nicht automatisch zu besseren Entscheidungen. Erst ein verständliches System, das Unsicherheiten offenlegt und kleine, messbare Experimente anleitet, überbrückt die Lücke im stressigen Gastronomiealltag.',
        en: 'Better data does not automatically create better decisions. Only an explainable system that embraces uncertainty and guides small, measurable experiments bridges the gap in fast-paced hospitality environments.',
        pl: 'Więcej danych nie oznacza automatycznie lepszych decyzji. Dopiero przejrzysty system, który nie udaje pewności i prowadzi przez mierzalne testy, realnie pomaga w codziennej pracy.',
      },
      successMetrics: {
        de: 'Modellierte Validierungsziele: Zeitersparnis bei der wöchentlichen Verlustanalyse, hohe Akzeptanzrate der vorgeschlagenen Testläufe, messbare Reduktion vermeidbarer Lebensmittelabfälle und Stärkung der Deckungsbeiträge.',
        en: 'Modeled Validation Targets: Time savings in weekly anomaly auditing, high adoption rate for operational experiment prompts, reduction in avoidable prep waste, and measurable contribution margin protection.',
        pl: 'Modelowe cele walidacji: Skrócenie czasu analizy strat, wysoka akceptacja proponowanych testów, redukcja odpadów i ochrona marży.',
      },
      transparencyNote: {
        de: 'Produktmanagement-Fallstudie & Systemkonzept. Alle Kennzahlen und Beispielszenarien sind als Hypothesen zur methodischen Validierung ausgewiesen.',
        en: 'Product management case study & systems design. All metrics and example workflows represent structured hypotheses for empirical validation.',
        pl: 'Studium przypadku product managementu i projekt systemu. Wszelkie wskaźniki i scenariusze stanowią hipotezy do walidacji.',
      },
    },
  },
];

// Only expose an original PDF when the document is actually present in the
// GitHub Pages build. Metadata alone does not count as a published credential.
const BUNDLED_CERTIFICATE_PDFS: Record<string, string> = {
  "cert-ibm-agile-scrum": "edx-IBM-Agile-Scrum-CD0116EN.pdf",
  "cert-pm-program": "Franklin-Weiterbildung-Teilnahmebescheinigung.pdf",
  "cert-dt": "Forward-Design-Thinking.pdf",
  "cert-product-design": "edx-Product-Design-ENES608-3.pdf",
  "cert-product-owner-intensive": "Franklin-Product-Owner-Intensive.pdf",
  "cert-applied-scrum": "edx-Applied-Scrum-ENCE607-1x.pdf",
  "cert-agile-inn": "edx-Agile-Innovation-ENCE607-3x.pdf",
  "cert-agile-foundation": "edx-Agile-Methodology-PL405.pdf",
  "cert-scrum-master": "Franklin-Scrum-Master-Intensive.pdf",
  "cert-agile-foundation-fias": "Franklin-Agile-Foundation.pdf",
  "cert-eu-ai-act-2026": "AI-Champions-EU-AI-Act.pdf",
  "cert-ki-kompetenz": "SkillSprinters-KI-Kompetenz.pdf",
  "cert-ai-grundlagen": "SkillSprinters-KI-Grundlagen.pdf",
  "cert-ai-kompakt": "IHK-KI-Kompakt.pdf",
  "cert-ai-for-leaders": "edx-Babson-AI-for-Leaders.pdf",
  "cert-sustainable-ai": "edx-HP-Sustainable-AI.pdf",
  "cert-hp-ai-strategy": "edx-HP-AI-Strategy.pdf",
  "cert-microsoft-ai-foundations": "edx-Microsoft-AI-Foundations.pdf"
};

function applyPublishedCertificatePdf(cert: CertificateItem): CertificateItem {
  const fileName = BUNDLED_CERTIFICATE_PDFS[cert.id];
  if (!fileName) return cert;
  // An entry in the mapping alone is not evidence: require an actual deployed PDF.
  const published = PUBLISHED_CERTIFICATE_PDFS.includes(fileName);
  return {
    ...cert,
    pdfUrl: published ? `/assets/certificates/${fileName}` : undefined,
    isAuthentic: published,
  };
}

const CERTIFICATES_SOURCE: CertificateItem[] = [

  {
    id: 'cert-platform-product-development',
    title: 'Platform Product Development (PLAT02)',
    issuer: 'University of Maryland / USMx / edX',
    courseCode: 'PLAT02',
    year: '2026',
    issueDate: '29.11.2026',
    category: 'PRODUCT_MANAGEMENT',
    status: 'COMPLETED',
    documentType: 'CERTIFICATE',
    isAuthentic: false,
    docTypeLabel: { de: 'Verifiziertes edX-Zertifikat', en: 'Verified edX certificate', pl: 'Zweryfikowany certyfikat edX' },
    credentialId: '5d552cd571e24d54adfe49d0512bb06b',
    verificationUrl: 'https://courses.edx.org/certificates/5d552cd571e24d54adfe49d0512bb06b',
    signatory: 'John Johnson / Jake Artz',
    focusI18n: { de: 'Erfolgreich abgeschlossener Kurs zur Entwicklung digitaler Plattformprodukte.', en: 'Successfully completed course in platform product development.', pl: 'Ukończony z wynikiem pozytywnym kurs rozwoju produktów platformowych.' },
  },
  {
    id: 'learning-sap-signavio',
    title: 'Managing Business Processes with SAP Signavio Solutions',
    issuer: 'SAP Learning',
    year: '2026',
    category: 'PRODUCT_MANAGEMENT',
    status: 'COMPLETED',
    isAuthentic: false,
    docTypeLabel: { de: 'Lernkurs abgeschlossen – ohne Zertifikat', en: 'Course completed – no certificate', pl: 'Kurs ukończony – bez certyfikatu' },
    focusI18n: { de: 'Geschäftsprozessmanagement mit SAP Signavio Solutions; Lernkurs abgeschlossen, keine SAP-Zertifizierung.', en: 'Business process management with SAP Signavio Solutions; learning course completed, not an SAP certification.', pl: 'Zarządzanie procesami biznesowymi z SAP Signavio Solutions; ukończony kurs, bez certyfikacji SAP.' },
  },
  {
    id: 'learning-servicenow-itsm',
    title: 'Introduction to IT Service Management using ServiceNow',
    issuer: 'Doane University / DoaneX / edX',
    courseCode: 'SNW-101',
    year: '2026',
    category: 'PRODUCT_MANAGEMENT',
    status: 'IN_PROGRESS',
    isAuthentic: false,
    docTypeLabel: { de: 'Laufender Lernkurs · aktuelle Bewertung 100 %', en: 'Course in progress · current grade 100%', pl: 'Kurs w toku · aktualna ocena 100%' },
    focusI18n: { de: 'Grundlagen des IT Service Management (ITSM) mit ServiceNow. Stand 29.11.2026: 94 % Kursfortschritt, 100 % aktuelle Bewertung (Bestehensgrenze 70 %). Abschlussnote und ggf. Zertifikat laut edX nach dem 23.06.2027 verfügbar.', en: 'IT Service Management (ITSM) fundamentals using ServiceNow. As of 29 Nov 2026: 94% course completion, 100% current grade (70% passing grade). Final grade and any earned certificate scheduled after 23 June 2027.', pl: 'Podstawy IT Service Management (ITSM) z ServiceNow. Stan na 29.11.2026: 94% realizacji kursu, aktualna ocena 100% (próg zaliczenia 70%). Ocena końcowa i ewentualny certyfikat dostępne według edX po 23.06.2027.' },
  },

  {
    id: 'cert-google-cloud-sap',
    isAuthentic: true,
    courseCode: 'DEPSAPGC1x',
    title: 'Deploying SAP on Google Cloud (DEPSAPGC1x)',
    titleI18n: {
      de: 'Deploying SAP on Google Cloud (DEPSAPGC1x)',
      en: 'Deploying SAP on Google Cloud (DEPSAPGC1x)',
      pl: 'Deploying SAP on Google Cloud (DEPSAPGC1x)',
    },
    issuer: 'Google Cloud / edX',
    issuerI18n: {
      de: 'Google Cloud / edX',
      en: 'Google Cloud / edX',
      pl: 'Google Cloud / edX',
    },
    year: '2026',
    issueDate: '18.10.2026',
    category: 'PRODUCT_MANAGEMENT',
    status: 'COMPLETED',
    documentType: 'CERTIFICATE',
    docTypeLabel: {
      de: 'Verifiziertes edX-Zertifikat',
      en: 'Verified Certificate',
      pl: 'Zweryfikowany certyfikat',
    },
    credentialId: '08f14734662649d9a91e00c10c2cb682',
    verificationUrl: 'https://courses.edx.org/certificates/08f14734662649d9a91e00c10c2cb682',
    pdfUrl: '/assets/certificates/google-cloud-depsapgc1x-edx.pdf',
    signatory: 'Google Cloud Training Course Team',
    focus: 'Verifiziertes edX-Zertifikat der Google Cloud: Architekturen, Bereitstellung, Hochverfügbarkeit und Betrieb von SAP NetWeaver und SAP HANA auf der Google Cloud Platform.',
    focusI18n: {
      de: 'Verifiziertes edX-Zertifikat der Google Cloud: Architekturen, Bereitstellung, Hochverfügbarkeit und Betrieb von SAP NetWeaver und SAP HANA auf der Google Cloud Platform.',
      en: 'Verified edX Google Cloud Certificate: Architectures, deployment, high availability, and operational management of SAP NetWeaver and SAP HANA on Google Cloud.',
      pl: 'Zweryfikowany certyfikat Google Cloud na edX: Architektura, wdrażanie, wysoka dostępność i zarządzanie SAP NetWeaver oraz SAP HANA w chmurze Google Cloud.',
    },
    skillsAcquired: [
      'SAP NetWeaver & SAP HANA Architektur auf Google Cloud Platform',
      'High-Availability (HA) und Disaster-Recovery (DR) Konzepte',
      'Compute Engine, VPC-Networking und Cloud Storage Konfiguration',
      'Enterprise Cloud Infrastructure & Deployment Governance',
    ],
  },

  // 1. Digital Product Management
  {
    id: 'cert-pm-program',
    isAuthentic: false,
    title: 'IT- & Software Berater für digitales Produktmanagement',
    titleI18n: {
      de: 'IT- & Software Berater für digitales Produktmanagement',
      en: 'IT & Software Consultant for Digital Product Management',
      pl: 'Konsultant IT i oprogramowania ds. cyfrowego zarządzania produktem',
    },
    issuer: 'Franklin Institute of Applied Sciences (FIAS) / Pioneer People GmbH',
    issuerI18n: {
      de: 'Franklin Institute of Applied Sciences (FIAS) / Pioneer People GmbH',
      en: 'Franklin Institute of Applied Sciences (FIAS) / Pioneer People GmbH',
      pl: 'Franklin Institute of Applied Sciences (FIAS) / Pioneer People GmbH',
    },
    year: '2026–2027',
    issueDate: '07.05.2026 – 23.02.2027 (Vollzeit)',
    category: 'PRODUCT_MANAGEMENT',
    status: 'IN_PROGRESS',
    documentType: 'PARTICIPATION',
    docTypeLabel: {
      de: 'Teilnahmebestätigung (Vollzeit-Weiterbildung)',
      en: 'Confirmation of Participation (Full-Time)',
      pl: 'Potwierdzenie uczestnictwa (Pełny etat)',
    },
    signatory: 'Selina Heubisch (CS & Operations Manager)',
    focus: 'Berufliche Weiterbildungsmaßnahme in Vollzeit: IT-Produktmanagement, Softwareberatung, agile Transformation, Problem Discovery, User Research, Roadmaps und moderne IT-Produktentwicklung.',
    skillsAcquired: [
      'Digital Product Management & Softwareberatung',
      'Problem Discovery, JTBD und User Research',
      'Agile Frameworks, Scrum und Product Backlog Governance',
      'Product Strategy, Roadmap-Planung und Metriken',
    ],
  },

  // 2. Product Design & Innovation
  {
    id: 'cert-dt',
    isAuthentic: false,
    title: 'Professional Certificate Program in Design Thinking',
    titleI18n: {
      de: 'Professional Certificate Program in Design Thinking',
      en: 'Professional Certificate Program in Design Thinking',
      pl: 'Professional Certificate Program in Design Thinking',
    },
    issuer: 'Forward Education / Pioneer People GmbH',
    issuerI18n: {
      de: 'Forward Education / Pioneer People GmbH',
      en: 'Forward Education / Pioneer People GmbH',
      pl: 'Forward Education / Pioneer People GmbH',
    },
    year: '2026',
    issueDate: '12.06.2026',
    category: 'DESIGN_THINKING',
    status: 'COMPLETED',
    documentType: 'CERTIFICATE',
    docTypeLabel: {
      de: 'Offizielles Zertifikat',
      en: 'Official Certificate',
      pl: 'Oficjalny certyfikat',
    },
    credentialId: 'Forward Education Pioneer People GmbH',
    signatory: 'Johannes Burzin (Geschäftsführung)',
    focus: 'Strukturierter Innovationsprozess (Empathize, Define, Ideate, Prototype, Test), Nutzerforschung, Ideenentwicklung, Prototyping mit Figma und Usability-Tests.',
    skillsAcquired: [
      'Design Thinking: Strukturierter Innovationsprozess (Empathize, Define, Ideate, Prototype, Test)',
      'Nutzerforschung: Interviews, Personas, KI-gestützte Analyse',
      'Ideenentwicklung: Kreativitätstechniken, HMW-Fragen, Feature-Priorisierung',
      'Prototyping & Testing: MVP-Entwicklung, Tools wie Figma, Usability-Tests',
      'Iteratives Arbeiten: Feedback-Integration, agile Methoden, Reflexion',
      'Team & Business: Stakeholder-Kommunikation, Verbindung von Nutzer- und Unternehmenszielen',
    ],
  },
  {
    id: 'cert-product-design',
    isAuthentic: false,
    courseCode: 'ENES608.3',
    title: 'Product Design, Prototyping, and Testing (ENES608.3)',
    titleI18n: {
      de: 'Product Design, Prototyping, and Testing (ENES608.3)',
      en: 'Product Design, Prototyping, and Testing (ENES608.3)',
      pl: 'Product Design, Prototyping, and Testing (ENES608.3)',
    },
    issuer: 'University System of Maryland / edX (USMx)',
    issuerI18n: {
      de: 'University System of Maryland / edX (USMx)',
      en: 'University System of Maryland / edX (USMx)',
      pl: 'University System of Maryland / edX (USMx)',
    },
    year: '2026',
    issueDate: '28. August 2026',
    category: 'PRODUCT_MANAGEMENT',
    status: 'COMPLETED',
    documentType: 'CERTIFICATE',
    docTypeLabel: {
      de: 'Verifiziertes edX-Zertifikat',
      en: 'Verified Certificate',
      pl: 'Zweryfikowany certyfikat',
    },
    credentialId: '35d42d2907fa4677aadf3820f4baf23c',
    verificationUrl: 'https://courses.edx.org/certificates/35d42d2907fa4677aadf3820f4baf23c',
    signatory: 'Cait von Schnetlage (Lecturer, University of Maryland)',
    focus: 'User Experience Design, Wireframing, interaktives Prototyping, qualitative Nutzertests und empirische Feedback-Zyklen zur Produktoptimierung.',
    skillsAcquired: [
      'Wireframing & interaktive Prototypenentwicklung',
      'Qualitative und quantitative Usability-Testmethoden',
      'UX-Heuristiken & Feedback-Schleifen',
      'Iterative Feature-Validierung und Interface-Optimierung',
    ],
  },

  // 3. Agile & Scrum
  {
    id: 'cert-ibm-agile-scrum',
    title: 'Agile and Scrum Fundamentals (CD0116EN)',
    issuer: 'IBM / edX',
    courseCode: 'CD0116EN',
    year: '2026',
    issueDate: '29.11.2026',
    category: 'AGILE_SCRUM',
    status: 'COMPLETED',
    documentType: 'CERTIFICATE',
    isAuthentic: false,
    docTypeLabel: { de: 'Verifiziertes edX-Zertifikat', en: 'Verified edX certificate', pl: 'Zweryfikowany certyfikat edX' },
    credentialId: '5f1912c87837402eb9ecfb894b43363e',
    verificationUrl: 'https://courses.edx.org/certificates/5f1912c87837402eb9ecfb894b43363e',
    signatory: 'John Rofrano (Senior Technical Staff Member, IBM)',
    focusI18n: { de: 'Erfolgreich abgeschlossener IBM-Kurs zu den Grundlagen agiler Methoden und Scrum.', en: 'Successfully completed IBM course on agile and Scrum fundamentals.', pl: 'Ukończony z wynikiem pozytywnym kurs IBM z podstaw metod zwinnych i Scrum.' },
  },
  {
    id: 'cert-pspo-1',
    isAuthentic: true,
    title: 'Professional Scrum Product Owner I (PSPO I)',
    titleI18n: {
      de: 'Professional Scrum Product Owner I (PSPO I)',
      en: 'Professional Scrum Product Owner I (PSPO I)',
      pl: 'Professional Scrum Product Owner I (PSPO I)',
    },
    issuer: 'Scrum.org',
    issuerI18n: {
      de: 'Scrum.org',
      en: 'Scrum.org',
      pl: 'Scrum.org',
    },
    year: '2026',
    issueDate: '20.10.2026',
    category: 'AGILE_SCRUM',
    status: 'COMPLETED',
    documentType: 'CERTIFICATE',
    docTypeLabel: {
      de: 'Offizielle Zertifizierung',
      en: 'Official Certification',
      pl: 'Oficjalny certyfikat',
    },
    credentialId: '1357678',
    verificationUrl: 'https://scrum.org/certificates/1357678',
    pdfUrl: '/assets/certificates/Professional-Scrum-Product-Owner-I.pdf',
    signatory: 'Ken Schwaber, founder Scrum.org',
    focus: 'Fundamentales Verständnis von Professional Scrum Product Ownership: Maximierung des durch ein Produkt gelieferten Werts, ROI-Optimierung und Gesamtbetriebskosten (TCO).',
    focusI18n: {
      de: 'Fundamentales Verständnis von Professional Scrum Product Ownership: Maximierung des durch ein Produkt gelieferten Werts, ROI-Optimierung und Gesamtbetriebskosten (TCO).',
      en: 'Fundamental understanding of Professional Scrum Product Ownership: maximizing product value delivery, optimizing ROI, and total cost of ownership (TCO).',
      pl: 'Fundamentalny poziom wiedzy Professional Scrum Product Ownership: maksymalizacja wartości dostarczanej przez produkt, optymalizacja ROI oraz całkowity koszt posiadania (TCO).',
    },
    skillsAcquired: [
      'Scrum Framework & Definition of Done',
      'Product Value Maximization & Return on Investment (ROI)',
      'Total Cost of Ownership (TCO) & Value Metrics',
      'Product Backlog Management, Ordering & Prioritization',
      'Effektive Zusammenarbeit mit Scrum Master, Entwicklern & Stakeholdern',
      'Empirische Produktplanung & Release Management',
    ],
  },
  {
    id: 'cert-psm-1',
    isAuthentic: true,
    title: 'Professional Scrum Master I (PSM I)',
    titleI18n: {
      de: 'Professional Scrum Master I (PSM I)',
      en: 'Professional Scrum Master I (PSM I)',
      pl: 'Professional Scrum Master I (PSM I)',
    },
    issuer: 'Scrum.org',
    issuerI18n: {
      de: 'Scrum.org',
      en: 'Scrum.org',
      pl: 'Scrum.org',
    },
    year: '2026',
    issueDate: '18.10.2026',
    category: 'AGILE_SCRUM',
    status: 'COMPLETED',
    documentType: 'CERTIFICATE',
    docTypeLabel: {
      de: 'Offizielle Zertifizierung',
      en: 'Official Certification',
      pl: 'Oficjalny certyfikat',
    },
    credentialId: '1357253',
    verificationUrl: 'https://scrum.org/certificates/1357253',
    pdfUrl: '/assets/certificates/Professional-Scrum-Master-I.pdf',
    signatory: 'Ken Schwaber, founder Scrum.org',
    focus: 'Zertifizierung zu Scrum, agilen Prinzipien, empirischer Prozesssteuerung und der Zusammenarbeit in Scrum Teams.',
    focusI18n: {
      de: 'Zertifizierung zu Scrum, agilen Prinzipien, empirischer Prozesssteuerung und der Zusammenarbeit in Scrum Teams.',
      en: 'Certification covering the Scrum framework, agile principles, empirical process control and effective collaboration within Scrum Teams.',
      pl: 'Certyfikacja obejmująca framework Scrum, zwinne zasady, empiryczną kontrolę procesu oraz efektywną współpracę w zespołach Scrum.',
    },
    skillsAcquired: [
      'Scrum Framework, agile Werte & empirische Prozesssteuerung',
      'Rolle & Haltung des Scrum Masters als Servant Leader',
      'Scrum Events: Sprint Planning, Daily Scrum, Sprint Review & Retrospektive',
      'Scrum Artefakte: Product Backlog, Sprint Backlog, Inkrement & Definition of Done',
      'Beseitigung von Impediments & Team-Coaching',
      'Effektive Zusammenarbeit mit Product Ownern & Stakeholdern',
    ],
  },
  {
    id: 'cert-product-owner-intensive',
    isAuthentic: false,
    title: 'Product Owner Intensive',
    titleI18n: {
      de: 'Product Owner Intensive',
      en: 'Product Owner Intensive',
      pl: 'Product Owner Intensive',
    },
    issuer: 'Franklin Institute',
    issuerI18n: {
      de: 'Franklin Institute',
      en: 'Franklin Institute',
      pl: 'Franklin Institute',
    },
    year: '2026',
    issueDate: '05.10.2026',
    category: 'AGILE_SCRUM',
    status: 'COMPLETED',
    documentType: 'CERTIFICATE',
    docTypeLabel: {
      de: 'Offizielles Zertifikat',
      en: 'Official Certificate',
      pl: 'Oficjalny certyfikat',
    },
    credentialId: 'FI-POI-2026-1005',
    signatory: 'Johannes Burzin (Geschäftsführung)',
    focus: 'Wertorientiertes Product Ownership, Stakeholder-Management und Zielkonflikte, Scrum Events aus Product-Owner-Perspektive, Product Goal und Product Backlog sowie agile Produktentwicklung.',
    skillsAcquired: [
      'Wertorientiertes Product Ownership',
      'Stakeholder-Management und Zielkonflikte',
      'Scrum Events aus Product-Owner-Perspektive',
      'Product Goal und Product Backlog',
      'Agile Produktentwicklung',
    ],
  },
  {
    id: 'cert-applied-scrum',
    isAuthentic: false,
    courseCode: 'ENCE607.1x',
    title: 'Applied Scrum for Agile Project Management (ENCE607.1x)',
    titleI18n: {
      de: 'Applied Scrum for Agile Project Management (ENCE607.1x)',
      en: 'Applied Scrum for Agile Project Management (ENCE607.1x)',
      pl: 'Applied Scrum for Agile Project Management (ENCE607.1x)',
    },
    issuer: 'University System of Maryland / edX (USMx)',
    issuerI18n: {
      de: 'University System of Maryland / edX (USMx)',
      en: 'University System of Maryland / edX (USMx)',
      pl: 'University System of Maryland / edX (USMx)',
    },
    year: '2026',
    issueDate: '01. September 2026',
    category: 'AGILE_SCRUM',
    status: 'COMPLETED',
    documentType: 'CERTIFICATE',
    docTypeLabel: {
      de: 'Verifiziertes edX-Zertifikat',
      en: 'Verified Certificate',
      pl: 'Zweryfikowany certyfikat',
    },
    credentialId: '2f0aa1073872458dbd6f746fe7daaf96',
    verificationUrl: 'https://courses.edx.org/certificates/2f0aa1073872458dbd6f746fe7daaf96',
    signatory: 'John H. Cable, R.A., PMP & John Johnson, PMP CSM SPC (University of Maryland)',
    focus: 'Praxisnahe Anwendung von Scrum im Projektmanagement, Sprint Planning, Backlog Refinement, Servant Leadership und Team-Retrospektiven.',
    skillsAcquired: [
      'Scrum Framework & Artefakte in der agilen Praxis',
      'Sprint Execution, Backlog Management & Story Point Schätzung',
      'Cross-funktionale Zusammenarbeit und Team-Velocity',
      'Kontinuierliche Verbesserung durch Retrospektiven',
    ],
  },
  {
    id: 'cert-agile-inn',
    isAuthentic: false,
    courseCode: 'ENCE607.3x',
    title: 'Agile Innovation and Problem Solving Skills (ENCE607.3x)',
    titleI18n: {
      de: 'Agile Innovation and Problem Solving Skills (ENCE607.3x)',
      en: 'Agile Innovation and Problem Solving Skills (ENCE607.3x)',
      pl: 'Agile Innovation and Problem Solving Skills (ENCE607.3x)',
    },
    issuer: 'University System of Maryland / edX (USMx)',
    issuerI18n: {
      de: 'University System of Maryland / edX (USMx)',
      en: 'University System of Maryland / edX (USMx)',
      pl: 'University System of Maryland / edX (USMx)',
    },
    year: '2026',
    issueDate: '24. August 2026',
    category: 'AGILE_SCRUM',
    status: 'COMPLETED',
    documentType: 'CERTIFICATE',
    docTypeLabel: {
      de: 'Verifiziertes edX-Zertifikat',
      en: 'Verified Certificate',
      pl: 'Zweryfikowany certyfikat',
    },
    credentialId: '07a73974a7994ac3bc4d67b3ee9abb91',
    verificationUrl: 'https://courses.edx.org/certificates/07a73974a7994ac3bc4d67b3ee9abb91',
    signatory: 'John H. Cable, R.A., PMP & John Johnson, PMP CSM SPC (University of Maryland)',
    focus: 'Agile Innovationsprozesse, Problem Framing, strukturierte Problemlösung in hochdynamischen Märkten und Value Proposition Design.',
    skillsAcquired: [
      'Agile Innovation Sprints & Problem Framing',
      'Strukturierte Hypothesenformulierung und Validierung',
      'Value Proposition Design & Kundenwertschöpfung',
      'Agile Metriken und iterative Zielausrichtung (OKRs)',
    ],
  },
  {
    id: 'cert-agile-foundation',
    isAuthentic: false,
    courseCode: 'PL405',
    title: 'Agile Methodology Foundation (PL405)',
    titleI18n: {
      de: 'Agile Methodology Foundation (PL405)',
      en: 'Agile Methodology Foundation (PL405)',
      pl: 'Agile Methodology Foundation (PL405)',
    },
    issuer: 'Institute of Product Leadership (IPL) / edX',
    issuerI18n: {
      de: 'Institute of Product Leadership (IPL) / edX',
      en: 'Institute of Product Leadership (IPL) / edX',
      pl: 'Institute of Product Leadership (IPL) / edX',
    },
    year: '2026',
    issueDate: '26. August 2026',
    category: 'AGILE_SCRUM',
    status: 'COMPLETED',
    documentType: 'CERTIFICATE',
    docTypeLabel: {
      de: 'Verifiziertes edX-Zertifikat',
      en: 'Verified Certificate',
      pl: 'Zweryfikowany certyfikat',
    },
    credentialId: '90f7ac65567247d9ab2f813b3bdf6c58',
    verificationUrl: 'https://courses.edx.org/certificates/90f7ac65567247d9ab2f813b3bdf6c58',
    signatory: 'SaiSatish Vedam (Director of Programs, Institute of Product Leadership)',
    focus: 'Fundamente agiler Methodik, iterative Produktentwicklung, Team-Kollaborationsmodelle und kundenorientierte Wertoptimierung.',
    skillsAcquired: [
      'Agile Manifesto Prinzipien & Kultur',
      'Iterative Inkremente und Release-Planung',
      'Cross-funktionale Kommunikation im Produktlebenszyklus',
      'Wertorientierte Priorisierung',
    ],
  },
  {
    id: 'cert-scrum-master',
    isAuthentic: false,
    title: 'FI Scrum Master Intensive',
    titleI18n: {
      de: 'FI Scrum Master Intensive',
      en: 'FI Scrum Master Intensive',
      pl: 'FI Scrum Master Intensive',
    },
    issuer: 'Franklin Institute of Applied Sciences (FIAS)',
    issuerI18n: {
      de: 'Franklin Institute of Applied Sciences (FIAS)',
      en: 'Franklin Institute of Applied Sciences (FIAS)',
      pl: 'Franklin Institute of Applied Sciences (FIAS)',
    },
    year: '2026',
    issueDate: '03. September 2026',
    category: 'AGILE_SCRUM',
    status: 'COMPLETED',
    documentType: 'CERTIFICATE',
    docTypeLabel: {
      de: 'Offizielles Zertifikat',
      en: 'Official Certificate',
      pl: 'Oficjalny certyfikat',
    },
    credentialId: '9224617055593518',
    verificationUrl: 'https://learning.franklin-partners.de/redirect/api/certification/9224617055593518',
    signatory: 'Johannes Burzin (Geschäftsführung)',
    focus: 'Scrum (inklusive Events, Artefakte und Rollen) situationsgerecht anwenden, Kanban-Praktiken einbinden, Design-Thinking-Ansätze nutzen und Lean-Prinzipien reflektiert weiterentwickeln.',
    skillsAcquired: [
      'Scrum Master Praxis & Servant Leadership',
      'Scrum Events: Sprint Planning, Daily, Sprint Review & Retrospektive',
      'Kanban-Methodik & Work-in-Progress (WIP) Begrenzung',
      'Integration von Design Thinking und Lean-Prinzipien in Scrum',
    ],
  },
  {
    id: 'cert-agile-foundation-fias',
    isAuthentic: false,
    title: 'FIAS Agile Foundation',
    titleI18n: {
      de: 'FIAS Agile Foundation',
      en: 'FIAS Agile Foundation',
      pl: 'FIAS Agile Foundation',
    },
    issuer: 'Franklin Institute of Applied Sciences (FIAS)',
    issuerI18n: {
      de: 'Franklin Institute of Applied Sciences (FIAS)',
      en: 'Franklin Institute of Applied Sciences (FIAS)',
      pl: 'Franklin Institute of Applied Sciences (FIAS)',
    },
    year: '2026',
    issueDate: '02. September 2026',
    category: 'AGILE_SCRUM',
    status: 'COMPLETED',
    documentType: 'CERTIFICATE',
    docTypeLabel: {
      de: 'Offizielles Zertifikat',
      en: 'Official Certificate',
      pl: 'Oficjalny certyfikat',
    },
    credentialId: '2837029020248735',
    verificationUrl: 'https://learning.franklin-partners.de/redirect/api/certification/2837029020248735',
    signatory: 'Johannes Burzin (Geschäftsführung)',
    focus: 'Sichere Anwendung agiler Prinzipien im Arbeitsalltag: Methoden wie Scrum, Kanban, Design Thinking und Lean situationsgerecht einsetzen und weiterentwickeln.',
    skillsAcquired: [
      'Sichere Anwendung agiler Prinzipien im Arbeitsalltag',
      'Praxisorientierter Einsatz von Scrum, Kanban und Lean',
      'Nutzerzentriertes Vorgehen mit Design Thinking Ansätzen',
    ],
  },

  // 4. Artificial Intelligence

  {
    id: 'cert-hp-ai-strategy',
    isAuthentic: true,
    courseCode: 'HPAIFPL.5x.en',
    title: 'AI Strategy: Leading the AI-enabled enterprise',
    titleI18n: {
      de: 'AI Strategy: Leading the AI-enabled Enterprise',
      en: 'AI Strategy: Leading the AI-enabled Enterprise',
      pl: 'Strategia AI: zarządzanie organizacją wykorzystującą sztuczną inteligencję',
    },
    issuer: 'HP / edX',
    year: '2026',
    issueDate: '06.11.2026',
    category: 'AI',
    status: 'COMPLETED',
    documentType: 'CERTIFICATE',
    docTypeLabel: {
      de: 'Verifiziertes edX-Zertifikat',
      en: 'Verified Certificate',
      pl: 'Zweryfikowany certyfikat',
    },
    credentialId: '28e1b495409c418bbaa03d65555a5e95',
    verificationUrl: 'https://courses.edx.org/certificates/28e1b495409c418bbaa03d65555a5e95',
    signatory: 'Mayank Dhingra & David McQuarrie (HP)',
    focusI18n: {
      de: 'KI-Strategie und Führung in einem KI-gestützten Unternehmensumfeld.',
      en: 'AI strategy and leadership in an AI-enabled enterprise.',
      pl: 'Strategia AI i przywództwo w organizacji wykorzystującej sztuczną inteligencję.',
    },
  },
  {
    id: 'cert-microsoft-ai-foundations',
    isAuthentic: true,
    courseCode: 'ITAIFBU',
    title: 'AI Foundations for Business Leaders',
    titleI18n: {
      de: 'AI Foundations for Business Leaders',
      en: 'AI Foundations for Business Leaders',
      pl: 'Podstawy AI dla liderów biznesu',
    },
    issuer: 'Microsoft / edX',
    year: '2026',
    issueDate: '06.11.2026',
    category: 'AI',
    status: 'COMPLETED',
    documentType: 'CERTIFICATE',
    docTypeLabel: {
      de: 'Verifiziertes edX-Zertifikat',
      en: 'Verified Certificate',
      pl: 'Zweryfikowany certyfikat',
    },
    credentialId: '5f07886f34e64b33bf325a9a49fd16d4',
    verificationUrl: 'https://courses.edx.org/certificates/5f07886f34e64b33bf325a9a49fd16d4',
    focusI18n: {
      de: 'Grundlagen künstlicher Intelligenz für Führungskräfte und Unternehmensentscheidungen.',
      en: 'Foundations of artificial intelligence for business leaders and decision-making.',
      pl: 'Podstawy sztucznej inteligencji dla liderów biznesu i podejmowania decyzji.',
    },
  },
  {
    id: 'cert-eu-ai-act-2026',
    isAuthentic: false,
    title: 'EU AI Act – Grundlagen und Anforderungen der KI-Verordnung',
    titleI18n: {
      de: 'EU AI Act – Grundlagen und Anforderungen der KI-Verordnung',
      en: 'EU AI Act – Fundamentals and Requirements of the AI Regulation',
      pl: 'Akt o sztucznej inteligencji (EU AI Act) – Podstawy i wymogi rozporządzenia o AI',
    },
    issuer: 'AI CHAMPIONS GmbH',
    issuerI18n: {
      de: 'AI CHAMPIONS GmbH',
      en: 'AI CHAMPIONS GmbH',
      pl: 'AI CHAMPIONS GmbH',
    },
    year: '2026',
    issueDate: '16.10.2026',
    category: 'AI',
    status: 'COMPLETED',
    documentType: 'PARTICIPATION',
    docTypeLabel: {
      de: 'Teilnahmezertifikat',
      en: 'Certificate of Attendance',
      pl: 'Certyfikat uczestnictwa',
    },
    credentialId: 'AIC-AIACT-2026-1016',
    signatory: 'Eike Jan Diestelkamp (CEO) & Tim Lochmüller (Head of AI & CTO)',
    focus: 'Teilnahmezertifikat Online-Schulung: Risikobasierter Ansatz der EU-KI-Verordnung (EU 2024/1689), Einstufung von KI-Systemen in Risikoklassen, Pflichten von Anbietern und Betreibern sowie KI-Kompetenz gemäß Artikel 4 der KI-Verordnung.',
    focusI18n: {
      de: 'Teilnahmezertifikat Online-Schulung: Risikobasierter Ansatz der EU-KI-Verordnung (EU 2024/1689), Einstufung von KI-Systemen in Risikoklassen, Pflichten von Anbietern und Betreibern sowie KI-Kompetenz gemäß Artikel 4 der KI-Verordnung.',
      en: 'Certificate of Completion Online Training: Risk-based approach of the EU AI Regulation (EU 2024/1689), classification of AI systems into risk categories, obligations for providers and deployers, and AI literacy requirements under Article 4.',
      pl: 'Certyfikat ukończenia szkolenia online: Podejście oparte na ryzyku w unijnym Akcie o AI (UE 2024/1689), klasyfikacja systemów AI pod kątem ryzyka, obowiązki dostawców i podmiotów wdrażających oraz kompetencje w zakresie AI zgodnie z art. 4.',
    },
    skillsAcquired: [
      'Risikobasierter Ansatz der EU-KI-Verordnung (EU 2024/1689)',
      'Einstufung von KI-Systemen in Risikoklassen',
      'Pflichten von Anbietern und Betreibern',
      'Anforderungen an KI-Kompetenz gemäß Artikel 4 der KI-Verordnung',
      'Compliance & Governance für betriebliche KI-Anwendungen',
    ],
  },
  {
    id: 'cert-ki-kompetenz',
    isAuthentic: false,
    title: 'KI-Kompetenznachweis – KI im Berufsalltag',
    titleI18n: {
      de: 'KI-Kompetenznachweis – KI im Berufsalltag',
      en: 'AI Competence Certificate – AI in Professional Life',
      pl: 'Zaświadczenie o kompetencjach – AI w pracy zawodowej',
    },
    issuer: 'SkillSprinters by Dr. Aichinger',
    issuerI18n: {
      de: 'SkillSprinters by Dr. Aichinger',
      en: 'SkillSprinters by Dr. Aichinger',
      pl: 'SkillSprinters by Dr. Aichinger',
    },
    year: '2026',
    issueDate: '04. September 2026',
    category: 'AI',
    status: 'COMPLETED',
    documentType: 'CERTIFICATE',
    docTypeLabel: {
      de: 'Kompetenznachweis',
      en: 'Certificate of Competence',
      pl: 'Zaświadczenie o kompetencjach',
    },
    credentialId: 'SK-KI-2026-6806CF',
    verificationUrl: 'https://moodle.skill-sprinters.de',
    signatory: 'Dr. Jens Aichinger (DEKRA-zertifizierter Bildungsträger AZAV 31T0922097)',
    focus: 'Grundlegende KI-Kompetenz im Sinne von Artikel 4 der EU-KI-Verordnung (EU 2024/1689), Prompting-Methoden, Datenschutz und verantwortungsvoller Einsatz im Berufsalltag.',
    skillsAcquired: [
      'Grundlagen der Künstlichen Intelligenz (EU-KI-VO Art. 4)',
      'Chancen und Grenzen moderner KI-Systeme',
      'Datenschutz und verantwortungsvoller Einsatz im Unternehmen',
      'Grundlagen des Promptings und Generative AI Workflows',
      'Praktische Nutzung von KI-Tools im beruflichen Alltag',
    ],
  },
  {
    id: 'cert-ai-grundlagen',
    isAuthentic: false,
    title: 'KI-Grundlagen-Zertifikat – Online-Grundlagenkurs Künstliche Intelligenz',
    titleI18n: {
      de: 'KI-Grundlagen-Zertifikat – Online-Grundlagenkurs Künstliche Intelligenz',
      en: 'AI Fundamentals Certificate – Online Foundation Course in AI',
      pl: 'Certyfikat podstaw AI – Internetowy kurs podstawowy sztucznej inteligencji',
    },
    issuer: 'SkillSprinters by Dr. Aichinger',
    issuerI18n: {
      de: 'SkillSprinters by Dr. Aichinger',
      en: 'SkillSprinters by Dr. Aichinger',
      pl: 'SkillSprinters by Dr. Aichinger',
    },
    year: '2026',
    issueDate: '01. September 2026',
    category: 'AI',
    status: 'COMPLETED',
    documentType: 'CERTIFICATE',
    docTypeLabel: {
      de: 'Offizielles Zertifikat',
      en: 'Official Certificate',
      pl: 'Oficjalny certyfikat',
    },
    credentialId: 'haRfyWH3DZ',
    verificationUrl: 'https://moodle.skill-sprinters.de',
    signatory: 'Dr. Jens Aichinger',
    focus: 'Online-Grundlagenkurs Künstliche Intelligenz: 5 Lektionen mit je einem bestandenen Wissenstest (mindestens 60 Prozent). Baustein zum Aufbau von KI-Kompetenz gemäß Art. 4 EU-KI-VO.',
    skillsAcquired: [
      '5 Lektionen zu den Kernkonzepten der Künstlichen Intelligenz',
      'Erfolgreich absolvierte Wissenstests je Modul (≥ 60 %)',
      'Methodisches Verständnis moderner KI-Architekturen',
      'Rechtlicher Rahmen nach EU-KI-Verordnung',
    ],
  },
  {
    id: 'cert-ai-kompakt',
    isAuthentic: false,
    title: 'KI Kompakt – Grundlagen und Anwendungen',
    titleI18n: {
      de: 'KI Kompakt – Grundlagen und Anwendungen',
      en: 'AI Compact – Fundamentals and Applications',
      pl: 'AI Kompakt – Podstawy i zastosowania',
    },
    issuer: 'IHK Akademie Digital',
    issuerI18n: {
      de: 'IHK Akademie Digital',
      en: 'IHK Akademie Digital',
      pl: 'IHK Akademie Digital',
    },
    year: '2026',
    issueDate: '02. Juni 2026',
    category: 'AI',
    status: 'COMPLETED',
    documentType: 'PARTICIPATION',
    docTypeLabel: {
      de: 'Teilnahmebescheinigung',
      en: 'Certificate of Attendance',
      pl: 'Zaświadczenie o uczestnictwie',
    },
    verificationUrl: 'https://lernwelt.ihk-akademie-digital.de/#',
    signatory: 'IHK Akademie Digital gGmbH',
    focus: 'Teilnahmebescheinigung: Einführung in die Künstliche Intelligenz, Anwendungsbereiche der KI, KI-Tools und rechtliche Rahmenbedingungen (KI und Recht).',
    skillsAcquired: [
      'Einführung in die Künstliche Intelligenz',
      'Anwendungsbereiche der KI in Wirtschaft und Prozessen',
      'KI-Tools zur Effizienzsteigerung',
      'KI und Recht: Grundlagen zu Datenschutz und Urheberrecht',
    ],
  },

  {
    id: 'cert-ai-for-leaders',
    isAuthentic: false,
    courseCode: 'MIS01x',
    title: 'AI for Leaders (MIS01x)',
    titleI18n: {
      de: 'AI for Leaders – KI für Führungskräfte',
      en: 'AI for Leaders',
      pl: 'AI dla liderów',
    },
    issuer: 'Babson College / edX (BabsonX)',
    year: '2026',
    issueDate: '05.11.2026',
    category: 'AI',
    status: 'COMPLETED',
    documentType: 'CERTIFICATE',
    credentialId: '8638352e571649ad807c7163d4e368bd',
    verificationUrl: 'https://courses.edx.org/certificates/8638352e571649ad807c7163d4e368bd',
    docTypeLabel: { de: 'Verifiziertes edX-Zertifikat', en: 'Verified Certificate', pl: 'Zweryfikowany certyfikat' },
    focus: 'KI-basierte Führungs- und Managemententscheidungen.',
  },
  {
    id: 'cert-sustainable-ai',
    isAuthentic: false,
    courseCode: 'HPAIFPL.6x.en',
    title: 'Sustainable AI: Intelligence in Service of the Planet',
    titleI18n: {
      de: 'Sustainable AI: Intelligence in Service of the Planet',
      en: 'Sustainable AI: Intelligence in Service of the Planet',
      pl: 'Zrównoważona sztuczna inteligencja',
    },
    issuer: 'HP / edX',
    year: '2026',
    issueDate: '05.11.2026',
    category: 'AI',
    status: 'COMPLETED',
    documentType: 'CERTIFICATE',
    credentialId: 'b17f60bb40554d428d88124d65a3dc2e',
    verificationUrl: 'https://courses.edx.org/certificates/b17f60bb40554d428d88124d65a3dc2e',
    docTypeLabel: { de: 'Verifiziertes edX-Zertifikat', en: 'Verified Certificate', pl: 'Zweryfikowany certyfikat' },
    focus: 'Nachhaltige künstliche Intelligenz und ihr Beitrag zu ökologischen Zielen.',
  },
];

export const CERTIFICATES: CertificateItem[] = CERTIFICATES_SOURCE.map(applyPublishedCertificatePdf);

// ============================================================================
// OFFIZIELLE ZERTIFIKATE & QUALIFIKATIONEN (6 DOKUMENTE)
// ============================================================================
const ACADEMIC_PDF_FILES: Record<string,string> = {
  'cert-diplom-chemie-2007': 'Diplom-Chemie.pdf',
  'cert-postgraduales-umweltschutz-2012': 'Postgraduales-Umweltschutz.pdf',
  'cert-interner-auditor-iso14001-2012': 'ISO14001-Interner-Auditor.pdf',
  'cert-expertin-umweltkompensation-2012': 'Umweltkompensation.pdf',
  'cert-geoinformationssysteme-gis-2012': 'GIS.pdf',
  'cert-chemische-messtechnik-trainmic-2007': 'Chemische-Messtechnik.pdf',
};
function applyPublishedAcademicPdf(cert: CertificateItem): CertificateItem {
  const fileName = ACADEMIC_PDF_FILES[cert.id];
  if (!fileName) return cert;
  // An entry in the mapping alone is not evidence: require an actual deployed PDF.
  const published = PUBLISHED_CERTIFICATE_PDFS.includes(fileName);
  return {
    ...cert,
    pdfUrl: published ? `/assets/certificates/${fileName}` : undefined,
    isAuthentic: published,
  };
}

const ACADEMIC_CERTIFICATES_SOURCE: CertificateItem[] = [
  {
    id: 'cert-diplom-chemie-2007',
    isAuthentic: false,
    title: 'Diplom – Chemie',
    issuer: 'Adam-Mickiewicz-Universität Poznań',
    year: '2007',
    issueDate: '11.06.2007',
    category: 'ACADEMIC_ENVIRONMENT',
    status: 'COMPLETED',
    documentType: 'DIPLOMA',
    docTypeLabel: {
      de: 'Akademischer Abschluss (Magister M.Sc.)',
      en: 'University Degree (Master of Science)',
      pl: 'Dyplom ukończenia studiów (Magister)',
    },
    credentialId: 'Diplom-Nr.: 42065',
    signatory: 'Prof. dr. hab. Hanna Gulińska & Rektor UAM',
    focus: 'Abschluss des einheitlichen 5-jährigen Magisterstudiums der Chemie mit der Note „gut plus“. Fachbereich Chemie der Adam-Mickiewicz-Universität Posen.',
    skillsAcquired: [
      'Analytische und physikalische Chemie',
      'Wissenschaftliche Forschungsmethodik & mathematische Modellierung',
      'Strukturierte Labor- und Prozessanalytik',
      'Beglaubigte deutsche Fachübersetzung (OLG Hamm)',
    ],
    titleI18n: {
      de: 'Diplom – Chemie',
      en: 'Diploma – Chemistry',
      pl: 'Dyplom – Chemia',
    },
    issuerI18n: {
      de: 'Adam-Mickiewicz-Universität Poznań',
      en: 'Adam Mickiewicz University Poznań',
      pl: 'Uniwersytet im. Adama Mickiewicza w Poznaniu',
    },
    focusI18n: {
      de: 'Einheitliches Magisterstudium am Fachbereich Chemie. Abschlussnote: Gut plus.',
      en: 'Five-year university Master of Science curriculum at the Faculty of Chemistry. Degree: Magister (M.Sc.).',
      pl: 'Jednolite studia magisterskie na Wydziale Chemii. Wynik ukończenia: dobry plus.',
    },
  },
  {
    id: 'cert-postgraduales-umweltschutz-2012',
    isAuthentic: false,
    title: 'Postgraduales Studium – Umweltschutz',
    issuer: 'Adam-Mickiewicz-Universität Poznań',
    year: '2012',
    issueDate: '01.06.2012',
    category: 'ACADEMIC_ENVIRONMENT',
    status: 'COMPLETED',
    documentType: 'DIPLOMA',
    docTypeLabel: {
      de: 'Postgradualer Abschluss',
      en: 'Postgraduate Diploma',
      pl: 'Świadectwo studiów podyplomowych',
    },
    credentialId: 'Abschlusszeugnis Postgraduales Studium',
    signatory: 'Leitung Fakultät für Biologie & Rektorat UAM',
    focus: '2-semestriges postgraduales Aufbaustudium der Fakultät für Biologie im Studiengang Umweltschutz. Abschlussnote: Sehr gut.',
    skillsAcquired: [
      'Umfassendes Umweltrecht & europäische Standards',
      'Ökologische Systemanalyse & Umweltverträglichkeitsprüfungen',
      'Ressourcen- und Nachhaltigkeitsmanagement',
      'Beglaubigte deutsche Fachübersetzung (OLG Hamm)',
    ],
    titleI18n: {
      de: 'Postgraduales Studium – Umweltschutz',
      en: 'Postgraduate Studies – Environmental Protection',
      pl: 'Postgraduales Studium – Ochrona Środowiska',
    },
    issuerI18n: {
      de: 'Adam-Mickiewicz-Universität Poznań',
      en: 'Adam Mickiewicz University Poznań',
      pl: 'Uniwersytet im. Adama Mickiewicza w Poznaniu',
    },
    focusI18n: {
      de: '2-semestriger postgradualer Studiengang an der Fakultät für Biologie. Abschlussnote: Sehr gut.',
      en: 'Postgraduate postgraduate program at the Faculty of Biology. Graduation grade: Very Good.',
      pl: '2-semestralne studia podyplomowe na Wydziale Biologii. Ocena końcowa: bardzo dobra.',
    },
  },
  {
    id: 'cert-interner-auditor-iso14001-2012',
    isAuthentic: false,
    title: 'Interner Auditor – Umweltmanagementsystem ISO 14001',
    issuer: 'Adam-Mickiewicz-Universität Poznań',
    year: '2012',
    issueDate: '19.05.2012',
    category: 'ACADEMIC_ENVIRONMENT',
    status: 'COMPLETED',
    documentType: 'CERTIFICATE',
    docTypeLabel: {
      de: 'Auditor-Zertifikat',
      en: 'Auditor Certificate',
      pl: 'Certyfikat audytora',
    },
    credentialId: 'Zertifikat Nr.: 020/AW/2012',
    signatory: 'prof. dr hab. Jerzy Błoszyk & dr Daria Bajerlein',
    focus: '30 Stunden theoretische und praktische Qualifizierung für Audits von Qualitäts- und Umweltmanagementsystemen nach ISO 19011:2002 und Norm ISO 14001:2004.',
    skillsAcquired: [
      'Auditierung nach DIN EN ISO 14001:2004 & ISO 19011:2002',
      'Audit-Programmplanung, Audit-Durchführung & Audit-Berichte',
      'Korrekturmaßnahmen und kontinuierliche Prozessverbesserung (KVP)',
      'Gefördert durch den Europäischen Sozialfonds (EFS)',
    ],
    titleI18n: {
      de: 'Interner Auditor – Umweltmanagementsystem ISO 14001',
      en: 'Internal Auditor – Environmental Management Systems ISO 14001',
      pl: 'Audytor Wewnętrzny – System Zarządzania Środowiskowego ISO 14001',
    },
    issuerI18n: {
      de: 'Adam-Mickiewicz-Universität Poznań / Wiedza dla Eksperta',
      en: 'Adam Mickiewicz University Poznań / Knowledge for the Expert',
      pl: 'Uniwersytet im. Adama Mickiewicza w Poznaniu / Wiedza dla Eksperta',
    },
    focusI18n: {
      de: '30 Std. Qualifizierung nach ISO 19011:2002 zur Planung, Durchführung und Nachbereitung von Systemaudits nach ISO 14001:2004.',
      en: '30-hour audit qualification according to ISO 19011:2002 and ISO 14001:2004.',
      pl: '30-godzinny kurs audytorski wg normy ISO 19011:2002 i ISO 14001:2004.',
    },
  },
  {
    id: 'cert-expertin-umweltkompensation-2012',
    isAuthentic: false,
    title: 'Expertin im Bereich Umweltkompensation',
    issuer: 'Adam-Mickiewicz-Universität Poznań',
    year: '2012',
    issueDate: '19.05.2012',
    category: 'ACADEMIC_ENVIRONMENT',
    status: 'COMPLETED',
    documentType: 'CERTIFICATE',
    docTypeLabel: {
      de: 'Fachzertifikat',
      en: 'Specialist Certificate',
      pl: 'Certyfikat eksperta',
    },
    credentialId: 'Zertifikat Nr.: 020/KP/2012',
    signatory: 'prof. dr hab. Jerzy Błoszyk, prof. dr hab. Maria Wojterska, dr Daria Bajerlein',
    focus: 'Spezialisierte Fachqualifikation im Bereich Umweltkompensation und Eingriffsregelung im postgradualen Studiengang Umweltschutz.',
    skillsAcquired: [
      'Ökologische Ausgleichs- und Ersatzmaßnahmen (Eingriffsregelung)',
      'Bewertung von Eingriffen in Natur und Landschaft',
      'Fachliche Begutachtung und behördliche Planfeststellungsverfahren',
      'Projekt Wiedza dla Eksperta (Europäischer Sozialfonds)',
    ],
    titleI18n: {
      de: 'Expertin im Bereich Umweltkompensation',
      en: 'Expert in Environmental Compensation',
      pl: 'Ekspert w dziedzinie kompensacji przyrodniczej',
    },
    issuerI18n: {
      de: 'Adam-Mickiewicz-Universität Poznań',
      en: 'Adam Mickiewicz University Poznań',
      pl: 'Uniwersytet im. Adama Mickiewicza w Poznaniu',
    },
    focusI18n: {
      de: 'Fachqualifizierung für ökologische Ausgleichsmaßnahmen und Umweltkompensation an der Biologischen Fakultät.',
      en: 'Professional qualification in ecological mitigation and compensation assessments.',
      pl: 'Kwalifikacja w dziedzinie kompensacji przyrodniczej na Wydziale Biologii UAM.',
    },
  },
  {
    id: 'cert-geoinformationssysteme-gis-2012',
    isAuthentic: false,
    title: 'Geoinformationssysteme (GIS)',
    issuer: 'Räumliche Datenanalyse und Umweltbewertung',
    year: '2012',
    issueDate: '19.05.2012',
    category: 'ACADEMIC_ENVIRONMENT',
    status: 'COMPLETED',
    documentType: 'PARTICIPATION',
    docTypeLabel: {
      de: 'Fachbescheinigung',
      en: 'Certificate of Completion',
      pl: 'Zaświadczenie ukończenia kursu',
    },
    credentialId: 'Bescheinigung GIS 2012',
    signatory: 'prof. dr hab. Bogdan Jackowiak, dr Maciej Nowak, dr Daria Bajerlein',
    focus: 'Bedienungsgrundlagen von MapInfo Professional 11.0: Vektorebenen, Geodaten-Bereitstellung, WMS-Dienste, Raumanalysen und Geodatenbanken.',
    skillsAcquired: [
      'Geoinformationssysteme (GIS) mit MapInfo Professional 11.0',
      'Erstellen, Bearbeiten und Verschneiden von Vektorebenen',
      'Integration von WMS-Diensten (Web Map Services) & Geodatenbanken',
      'Räumliche Datenanalysen zur ökologischen Standort- und Umweltbewertung',
    ],
    titleI18n: {
      de: 'Geoinformationssysteme (GIS)',
      en: 'Geographic Information Systems (GIS)',
      pl: 'Systemy Informacji Geograficznej (GIS)',
    },
    issuerI18n: {
      de: 'Räumliche Datenanalyse und Umweltbewertung',
      en: 'Spatial Data Analysis and Environmental Assessment',
      pl: 'Przestrzenna analiza danych i ocena środowiskowa',
    },
    focusI18n: {
      de: 'MapInfo Professional 11.0: Vektorebenen, WMS-Dienste, Geodatenbanken und räumliche Datenanalyse.',
      en: 'MapInfo Professional 11.0: Vector layers, WMS web map services, spatial analytics, and geo-databases.',
      pl: 'MapInfo Professional 11.0: warstwy wektorowe, usługi WMS, bazy danych i analiza przestrzenna.',
    },
  },
  {
    id: 'cert-chemische-messtechnik-trainmic-2007',
    isAuthentic: false,
    title: 'Chemische Messtechnik',
    issuer: 'TrainMiC',
    year: '2007',
    issueDate: '18.05.2007',
    category: 'ACADEMIC_ENVIRONMENT',
    status: 'COMPLETED',
    documentType: 'CERTIFICATE',
    docTypeLabel: {
      de: 'Zertifikat / Zaświadczenie',
      en: 'Certificate of Attendance & Completion',
      pl: 'Zaświadczenie / Certyfikat',
    },
    credentialId: 'TrainMiC Kurszertifikat 2007',
    signatory: 'Prof. Ewa Bulska (Univ. Warschau) & Prof. Danuta Barałkiewicz (UAM Posen)',
    focus: 'Europäisches Trainingsprogramm TrainMiC (Training in Metrology in Chemistry) der Europäischen Kommission / JRC.',
    skillsAcquired: [
      'Grundlagen der chemischen Messtechnik & Metrologie',
      'Validierung analytischer Messverfahren & Bestimmung der Messunsicherheit',
      'Messkonsistenz und zertifizierte Referenzmaterialien (CRM)',
      'Interlaboratorische Ringversuche & Qualitätssicherung',
    ],
    titleI18n: {
      de: 'Chemische Messtechnik',
      en: 'Metrology in Chemistry',
      pl: 'Metrologia Chemiczna',
    },
    issuerI18n: {
      de: 'TrainMiC (Training in Metrology in Chemistry)',
      en: 'TrainMiC (Training in Metrology in Chemistry)',
      pl: 'TrainMiC (Training in Metrology in Chemistry)',
    },
    focusI18n: {
      de: 'Europäisches TrainMiC-Programm: Messunsicherheit, Validierung analytischer Methoden und Qualitätssicherung.',
      en: 'European TrainMiC programme: Measurement uncertainty, analytical validation, and quality assurance.',
      pl: 'Europejski program TrainMiC: niepewność pomiaru, walidacja metod i kontrola jakości.',
    },
  },
];

export const ACADEMIC_CERTIFICATES: CertificateItem[] = ACADEMIC_CERTIFICATES_SOURCE.map(applyPublishedAcademicPdf);

/**
 * Formal language qualification, distinct from academic degrees and professional courses.
 * The public PDF contains permanent redactions of birth date and birthplace.
 * It is activated only after the approved telc-b2-portfolio.zip has been published.
 */
export const LANGUAGE_CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-telc-deutsch-b2',
    title: 'telc Deutsch B2',
    titleI18n: { de: 'telc Deutsch B2', en: 'telc German B2', pl: 'telc Język niemiecki B2' },
    issuer: 'telc Language Tests',
    year: '2020',
    issueDate: '30.10.2020',
    category: 'LANGUAGE',
    status: 'COMPLETED',
    documentType: 'CERTIFICATE',
    docTypeLabel: {
      de: 'Sprachzertifikat nach GER',
      en: 'CEFR Language Certificate',
      pl: 'Certyfikat językowy zgodny z ESOKJ',
    },
    focus: 'telc Deutsch B2, 241 von 300 Punkten, Prädikat Gut. Schriftliche und mündliche Prüfung.',
    focusI18n: {
      de: 'telc Deutsch B2 (GER). 241 von 300 Punkten, Prädikat Gut. Schriftliche und mündliche Prüfung.',
      en: 'telc German B2 (CEFR). 241 out of 300 points, grade Good. Written and oral examination.',
      pl: 'telc niemiecki B2 (ESOKJ). 241 z 300 punktów, ocena dobra. Egzamin pisemny i ustny.',
    },
    skillsAcquired: [
      'Deutsch B2 (Gemeinsamer Europäischer Referenzrahmen)',
      'Lesen, Schreiben, Hören und Sprechen',
      'Formaler Prüfungsnachweis: 241 / 300 Punkte',
    ],
    pdfUrl: PUBLISHED_CERTIFICATE_PDFS.includes('telc-Deutsch-B2.pdf')
      ? '/assets/certificates/telc-Deutsch-B2.pdf'
      : undefined,
    isAuthentic: PUBLISHED_CERTIFICATE_PDFS.includes('telc-Deutsch-B2.pdf'),
  },
];
