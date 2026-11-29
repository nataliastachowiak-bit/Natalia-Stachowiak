import React from 'react';
import { Plane, X, Play, Disc3, ExternalLink, Square } from 'lucide-react';
import { TravelMagnets } from './TravelMagnets';
import { Language } from '../types';
import { resolveAssetUrl } from '../utils/assetPath';

const camelImage = resolveAssetUrl('/assets/travel-camel.avif');
const umbrellasImage = resolveAssetUrl('/assets/travel-umbrellas.avif');
const whiteSandImage = resolveAssetUrl('/assets/travel-beach.avif');
const beachDogImage = resolveAssetUrl('/assets/travel-dog-beach.avif');
const seaQuoteImage = resolveAssetUrl('/assets/travel-seaside-quote.avif');
const worldMapGoldImage = resolveAssetUrl('/assets/world-map-gold.svg');

interface PersonalStoryDialogProps {
  currentLang: Language;
  open: boolean;
  onClose: () => void;
}

/**
 * Native modal dialog keeps the personal story out of the page flow.
 * showModal provides keyboard focus management, an inert background and Escape-to-close.
 */
export const PersonalStoryDialog: React.FC<PersonalStoryDialogProps> = ({ currentLang, open, onClose }) => {
  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const [musicLoaded, setMusicLoaded] = React.useState(false);

  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) dialog.showModal();
      const priorOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = priorOverflow;
        if (dialog.open) dialog.close();
      };
    }

    if (dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="personal-story-title"
      onClose={onClose}
      onClick={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose();
      }}
      className="fixed left-1/2 top-1/2 m-0 w-[calc(100vw-1.5rem)] max-w-[980px] max-h-[90dvh] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl sm:rounded-3xl border border-[#C7A35A]/50 bg-[#080A09] p-0 text-[#F4F1EA] shadow-[0_24px_90px_rgba(0,0,0,0.9)] backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      <div className="sticky top-0 z-20 flex min-h-14 items-center justify-between border-b border-[#C7A35A]/20 bg-[#080A09]/95 px-5 py-3 backdrop-blur-md sm:px-9">
        <span className="text-[10px] font-semibold tracking-[0.24em] text-[#C7A35A] uppercase">
          {currentLang === 'de' ? 'EINBLICKE ABSEITS DES LEBENSLAUFS' : currentLang === 'pl' ? 'POZA ŻYCIORYSEM' : 'BEYOND THE RESUME'}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label={currentLang === 'de' ? 'Karte schließen' : currentLang === 'pl' ? 'Zamknij kartę' : 'Close card'}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C7A35A]/35 text-[#F4F1EA] transition-colors hover:bg-[#0F5C46] hover:border-[#C7A35A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A35A]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
        {/* PERSONAL STORY: deliberately separate from the professional biography above */}
        <section aria-labelledby="personal-story-title" className="px-5 pb-5 pt-5 sm:px-8 sm:pb-7 sm:pt-6">
          <div className="mb-5 sm:mb-6 max-w-3xl">
            <p className="text-[11px] font-semibold tracking-[0.25em] text-[#C7A35A] uppercase mb-3">
              {currentLang === 'de' ? 'PERSÖNLICH' : currentLang === 'pl' ? 'OSOBIŚCIE' : 'PERSONAL'}
            </p>
            <h2 id="personal-story-title" className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F4F1EA] leading-tight">
              {currentLang === 'de' ? 'Der Mensch hinter den Projekten' : currentLang === 'pl' ? 'Człowiek stojący za projektami' : 'The person behind the projects'}
            </h2>
          </div>

          <section aria-labelledby="personal-music-title" className="mb-6 overflow-hidden rounded-2xl border border-[#C7A35A]/35 bg-[#101412] p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-4">
              <div aria-hidden="true" className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#C7A35A]/50 bg-[#080A09]">
                <Disc3 className="h-14 w-14 text-[#C7A35A]" strokeWidth={0.75} />
                <span className="absolute h-3 w-3 rounded-full bg-[#C7A35A]" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#C7A35A]">THE SOUND OF MY JOURNEY</p>
                <h3 id="personal-music-title" className="mt-1 font-serif text-xl text-[#F4F1EA]">Skarby</h3>
                <p className="text-sm text-[#A9AEA9]">Liber × Doniu</p>
              </div>
              <button type="button" aria-expanded={musicLoaded} aria-controls="personal-music-player" onClick={() => setMusicLoaded(v => !v)} className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-[#C7A35A] px-4 py-2 text-xs font-semibold text-[#101714] hover:bg-[#D6B15E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C7A35A]">
                {musicLoaded ? <Square size={15} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
                {musicLoaded ? (currentLang === 'de' ? 'Musik stoppen' : currentLang === 'pl' ? 'Zatrzymaj muzykę' : 'Stop music') : (currentLang === 'de' ? 'Spotify-Player öffnen' : currentLang === 'pl' ? 'Otwórz odtwarzacz Spotify' : 'Open Spotify player')}
              </button>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#A9AEA9]">{currentLang === 'de' ? 'Mit einem Klick wird der kompakte Spotify-Player geladen. Dabei können Daten an Spotify übertragen werden. Die vollständige Wiedergabe kann eine Anmeldung erfordern.' : currentLang === 'pl' ? 'Kliknięcie wczytuje kompaktowy odtwarzacz Spotify. Dane mogą zostać przekazane do Spotify. Pełne odtworzenie może wymagać zalogowania.' : 'Click to load the compact Spotify player. Data may be transferred to Spotify. Full playback may require signing in.'}</p>
            <div id="personal-music-player">
              {musicLoaded && <iframe className="mt-4 block h-[152px] w-full rounded-xl border-0" src="https://open.spotify.com/embed/track/2Mm6QNIXz5K4Ej81C7XrHB?theme=0" title="Skarby — Liber & Doniu (Spotify)" width="100%" height="152" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" />}
            </div>
            <a href="https://open.spotify.com/track/2Mm6QNIXz5K4Ej81C7XrHB" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#C7A35A] hover:underline">{currentLang === 'de' ? 'Auf Spotify anhören' : currentLang === 'pl' ? 'Posłuchaj na Spotify' : 'Listen on Spotify'} <ExternalLink size={12} aria-hidden="true" /></a>
          </section>

          {/* Loose souvenirs above the story; keeps all paragraphs unobstructed. */}
          <TravelMagnets placement="top" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-start">
            <div className="lg:col-span-7 space-y-3 sm:space-y-4 text-sm sm:text-base text-[#F4F1EA]/85 leading-[1.7] font-sans text-left sm:text-justify [hyphens:auto]">
              <p className="font-serif italic text-xl sm:text-2xl leading-snug text-[#C7A35A]">
                {currentLang === 'de'
                  ? '„Wege entstehen dadurch, dass man sie geht.“'
                  : currentLang === 'pl'
                    ? '„Drogi powstają, gdy się nimi idzie.”'
                    : '“Paths are made by walking.”'}
              </p>
              <p className="mt-1 text-[11px] font-sans not-italic tracking-wide text-[#A9AEA9]">
                {currentLang === 'de' ? 'Sinngemäß nach Antonio Machado' : currentLang === 'pl' ? 'W duchu słów Antonia Machado' : 'Inspired by Antonio Machado'}
              </p>
              {(
                currentLang === 'de' ? [
                  'Vor sieben Jahren habe ich meine Heimat Polen verlassen und bin nach Deutschland gekommen. Ein neues Land, eine neue Sprache, eine andere Kultur und neue Perspektiven. Ich habe mir hier ein neues Leben aufgebaut – mit Neugier, Entschlossenheit und dem Vertrauen in meine eigenen Entscheidungen. Viele Herausforderungen musste ich selbst lösen. Nicht jede Entscheidung war einfach, aber auch diese Erfahrungen gehören zu meinem Weg.',
                  'Ich bin Mama, Autorin, leidenschaftliche Reisende und ein Mensch, der seinen eigenen Weg geht. Zu meinem Leben gehört auch mein französischer Bulldoggenrüde, der mich mit seinem unverwechselbaren Charakter immer wieder zum Lächeln bringt.',
                  'Reisen bedeutet für mich Freiheit und Inspiration. Mit dem Auto habe ich bereits fast ganz Europa erkundet. Auch Dubai, die Dominikanische Republik und Sansibar zählen zu meinen unvergesslichen Reiseerlebnissen. Doch mein Herz gehört einem Ort, an den ich immer wieder zurückkehre: Chalkidiki in Griechenland. Das kristallklare Wasser, das in der Sonne golden glitzert, die kleinen Buchten und die besondere Leichtigkeit machen diesen Ort für mich zu einem zweiten Zuhause.',
                  'Mich fasziniert die Psychologie – warum Menschen denken, fühlen und handeln, wie sie es tun. Diese Neugier hat auch meine kreative Seite geprägt. In meinem Buch „Du bist nicht zu viel“ beschäftige ich mich mit Beziehungen, Selbstwert und der Frage, wie wir uns selbst treu bleiben.',
                  'Eine weitere Leidenschaft ist die Fotografie. Ich liebe es, besondere Augenblicke, Stimmungen und kleine Details festzuhalten, die im Alltag oft unbemerkt bleiben. Für mich ist ein Foto nicht nur ein Bild, sondern eine Erinnerung und manchmal eine ganze Geschichte.',
                  'Mein Kreis ist klein, aber bewusst gewählt. Drei enge Freundinnen und meine Familie sind die Menschen, die mir wirklich am Herzen liegen. Mir geht es nicht darum, möglichst viele Menschen um mich zu haben, sondern die richtigen.',
                ] : currentLang === 'pl' ? [
                  'Siedem lat temu opuściłam Polskę i przeprowadziłam się do Niemiec. Nowy kraj, nowy język, inna kultura i nowe perspektywy. Zbudowałam tu nowe życie – z ciekawością, determinacją i zaufaniem do własnych decyzji. Wiele wyzwań musiałam rozwiązywać samodzielnie. Nie każda decyzja była łatwa, ale te doświadczenia również są częścią mojej drogi.',
                  'Jestem mamą, autorką książki, miłośniczką podróży i osobą, która idzie własną drogą. Towarzyszy mi też mój buldog francuski, którego wyjątkowy charakter nieustannie wywołuje uśmiech.',
                  'Podróże dają mi wolność i inspirację. Samochodem przemierzyłam niemal całą Europę; odwiedziłam również Dubaj, Dominikanę i Zanzibar. Jednak moje serce należy do miejsca, do którego zawsze wracam: Chalkidiki w Grecji. Krystaliczna woda połyskująca złotem w słońcu, małe zatoki i niepowtarzalna lekkość sprawiają, że czuję się tam jak w drugim domu.',
                  'Fascynuje mnie psychologia – to, dlaczego ludzie myślą, czują i działają w określony sposób. Ta ciekawość towarzyszyła mi także podczas pisania książki „Du bist nicht zu viel” o relacjach, poczuciu własnej wartości i pozostawaniu wierną sobie.',
                  'Kolejną moją pasją jest fotografia. Lubię zatrzymywać w kadrach chwile, nastroje i drobne szczegóły, które łatwo przeoczyć. Zdjęcie jest dla mnie nie tylko obrazem, lecz także wspomnieniem – czasem całą opowieścią.',
                  'Mój krąg bliskich jest niewielki, ale wybieram go świadomie. Trzy bliskie przyjaciółki i rodzina to ludzie, których naprawdę noszę w sercu. Nie liczy się dla mnie liczba znajomych, lecz jakość relacji.',
                ] : [
                  'Seven years ago, I left my home in Poland and moved to Germany. A new country, a new language, a different culture and fresh perspectives. I built a new life here with curiosity, determination and trust in my own decisions. I have had to solve many challenges on my own. Not every decision was easy, but those experiences are part of my journey too.',
                  'I am a mother, an author, a passionate traveller and someone who follows her own path. My French bulldog is part of that life too, and his unmistakable personality never fails to make me smile.',
                  'Travel means freedom and inspiration to me. I have explored almost all of Europe by car, and my journeys have also taken me to Dubai, the Dominican Republic and Zanzibar. Yet my heart belongs to a place I return to again and again: Chalkidiki in Greece. Crystal-clear water sparkling gold in the sun, secluded coves and a sense of lightness make it feel like a second home.',
                  'Psychology fascinates me – why people think, feel and act as they do. That curiosity has shaped my creative side as well. In my book “Du bist nicht zu viel”, I explore relationships, self-worth and staying true to yourself.',
                  'Photography is another passion of mine. I love capturing fleeting moments, moods and little details that often go unnoticed. To me, a photograph is more than an image: it is a memory, and sometimes an entire story.',
                  'I keep my circle small, by choice. My three close friends and my family are the people I hold dear. For me, it is not about having the most people around me, but about having the right ones.',
                ]
              ).map((paragraph, index) => <p key={index} className="text-pretty">{paragraph}</p>)}
              <p className="font-serif text-lg sm:text-xl italic leading-snug text-[#C7A35A] pt-1">
                {currentLang === 'de'
                  ? 'Ich glaube, dass ein erfülltes Leben aus Mut, Neugier, echten Begegnungen und Momenten besteht, die in Erinnerung bleiben.'
                  : currentLang === 'pl'
                    ? 'Wierzę, że spełnione życie tworzą odwaga, ciekawość, autentyczne spotkania i chwile, które pozostają w pamięci.'
                    : 'I believe a fulfilling life is made of courage, curiosity, genuine connections and moments worth remembering.'}
              </p>
              {/* Small souvenir accents occupy the natural space below the story,
                  without floating over its paragraphs. */}
              <TravelMagnets placement="textEnd" />
            </div>
            {/* An editorial travel scrapbook with authentic photographs and no cropped camel. */}
            <div className="lg:col-span-5 relative px-1 pt-2 pb-2 sm:px-2 lg:pt-3">
              <div className="relative mx-auto max-w-[420px]">
                <div className="flex items-center justify-end gap-2 pb-3 text-[#C7A35A]/75">
                  <span className="text-[10px] font-semibold tracking-[0.2em] uppercase">
                    {currentLang === 'de' ? 'MEINE REISEERINNERUNGEN' : currentLang === 'pl' ? 'MOJE WSPOMNIENIA' : 'TRAVEL MEMORIES'}
                  </span>
                  <Plane className="h-5 w-5 -rotate-[18deg]" aria-hidden="true"/>
                </div>
                <div className="grid grid-cols-2 items-start gap-x-3 gap-y-3 sm:gap-x-4 sm:gap-y-4">
                  <figure className="relative z-10 -rotate-[4deg] overflow-hidden rounded-xl border-[3px] border-[#F4F1EA] bg-[#101412] shadow-[0_18px_40px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:z-30 hover:rotate-0 hover:scale-[1.03]">
                    <img src={camelImage} alt={currentLang === 'de' ? 'Ganzes Reisefoto auf einem Kamel in der Wüste' : currentLang === 'pl' ? 'Pełne zdjęcie z podróży na wielbłądzie' : 'Full-length travel photo on a camel in the desert'} loading="lazy" decoding="async" className="block h-auto w-full" />
                  </figure>
                  {/* The sandy-beach portrait fills the space below the umbrella photo,
                      alongside the tall camel portrait, without adding another long row. */}
                  <div className="relative z-20 flex min-w-0 flex-col gap-3 pt-5 sm:gap-4 sm:pt-6">
                    <figure className="relative rotate-[5deg] overflow-hidden rounded-xl border-[3px] border-[#F4F1EA] bg-[#101412] shadow-[0_18px_40px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:z-30 hover:rotate-0 hover:scale-[1.03]">
                      <img src={umbrellasImage} alt={currentLang === 'de' ? 'Bunte Regenschirme auf einer abendlichen Reise' : currentLang === 'pl' ? 'Kolorowe parasole podczas wieczornego spaceru' : 'Colourful umbrellas on an evening walk'} loading="lazy" decoding="async" className="block h-auto w-full" />
                    </figure>
                    <figure className="relative -ml-2 w-[102%] -rotate-[4deg] overflow-hidden rounded-xl border-[3px] border-[#F4F1EA] bg-[#101412] shadow-[0_18px_40px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:z-30 hover:rotate-0 hover:scale-[1.03]">
                      <img src={whiteSandImage} alt={currentLang === 'de' ? 'Meine Reiseerinnerung auf hellem Sand am Meer' : currentLang === 'pl' ? 'Wspomnienie z podróży na jasnej piaszczystej plaży' : 'A travel memory on a bright white-sand beach'} loading="lazy" decoding="async" className="block h-auto w-full" />
                    </figure>
                  </div>
                  {/* Small souvenir cutouts float among the photos, not on top of text. */}
                  <div className="col-span-2">
                    <TravelMagnets placement="side" />
                  </div>
                  {/* Centered gold map fills the space between the upper and lower travel photos. */}
                  <div className="col-span-2 relative z-0 mx-auto -my-1 flex w-[78%] items-center justify-center py-1 sm:w-[78%]" aria-hidden="true">
                    <img src={worldMapGoldImage} alt="" loading="lazy" decoding="async" className="block w-full h-auto opacity-80 drop-shadow-[0_0_9px_rgba(199,163,90,0.18)]" />
                  </div>
                  {/* Lift the two bottom travel photographs directly under the gold map. */}
                  <figure className="relative z-20 mt-0 rotate-[4deg] overflow-hidden rounded-xl border-[3px] border-[#F4F1EA] bg-[#101412] shadow-[0_18px_40px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:z-30 hover:rotate-0 hover:scale-[1.03]">
                    <img src={beachDogImage} alt={currentLang === 'de' ? 'Strandmoment am Meer mit meiner französischen Bulldogge' : currentLang === 'pl' ? 'Chwila na plaży z buldogiem francuskim' : 'A beach moment with my French bulldog'} loading="lazy" decoding="async" className="block h-auto w-full" />
                  </figure>
                  <figure className="relative z-10 mt-0 -rotate-[5deg] overflow-hidden rounded-xl border-[3px] border-[#F4F1EA] bg-[#101412] shadow-[0_18px_40px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:z-30 hover:rotate-0 hover:scale-[1.03]">
                    <img src={seaQuoteImage} alt={currentLang === 'de' ? 'Meerblick mit einem persönlichen Gedanken über das Leben' : currentLang === 'pl' ? 'Widok na morze z osobistą refleksją' : 'Seaside reflection on life'} loading="lazy" decoding="async" className="block h-auto w-full" />
                  </figure>
                  {/* Four souvenir magnets now sit below the two raised travel pictures. */}
                  <div className="col-span-2 relative z-10">
                    <TravelMagnets placement="between" />
                  </div>
                </div>
                <p className="mt-4 -rotate-[2deg] text-right font-serif text-lg italic text-[#C7A35A] sm:text-2xl">
                  {currentLang === 'de' ? 'Momente, die bleiben.' : currentLang === 'pl' ? 'Chwile, które zostają.' : 'Moments that stay.'}
                </p>
              </div>
            </div>
          </div>
          {/* Remaining individual travel magnets, not two uniform rows. */}
          <TravelMagnets placement="bottom" />
        </section>
    </dialog>
  );
};
