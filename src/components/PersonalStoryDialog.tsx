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
      className="fixed left-1/2 top-1/2 m-0 w-[calc(100vw-1.5rem)] max-w-[880px] max-h-[86dvh] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl sm:rounded-3xl border border-[#C7A35A]/50 bg-[#080A09] p-0 text-[#F4F1EA] shadow-[0_24px_90px_rgba(0,0,0,0.9)] backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      <div className="sticky top-0 z-20 flex min-h-12 items-center justify-between border-b border-[#C7A35A]/20 bg-[#080A09]/95 px-5 py-3 backdrop-blur-md sm:px-9">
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
        <section aria-labelledby="personal-story-title" className="px-4 pb-4 pt-3 sm:px-6 sm:pb-5 sm:pt-4">
          <div className="mb-3 max-w-3xl">
            <p className="text-[11px] font-semibold tracking-[0.25em] text-[#C7A35A] uppercase mb-3">
              {currentLang === 'de' ? 'PERSÖNLICH' : currentLang === 'pl' ? 'OSOBIŚCIE' : 'PERSONAL'}
            </p>
            <h2 id="personal-story-title" className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#F4F1EA] leading-tight">
              {currentLang === 'de' ? 'Der Mensch hinter den Projekten' : currentLang === 'pl' ? 'Człowiek stojący za projektami' : 'The person behind the projects'}
            </h2>
          </div>

          <section aria-labelledby="personal-music-title" className="mb-3 overflow-hidden rounded-2xl border border-[#C7A35A]/35 bg-[#101412] p-3 sm:p-4">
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-5 items-start">
            <div className="lg:col-span-7 space-y-2 sm:space-y-3 text-sm text-[#F4F1EA]/85 leading-[1.55] font-sans text-left sm:text-justify [hyphens:auto]">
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
  "2019 habe ich Polen verlassen und mir in Deutschland ein neues Leben aufgebaut. Mut, Neugier und Vertrauen in meine Entscheidungen begleiten mich auf diesem Weg.",
  "Ich bin Mama, Autorin und leidenschaftliche Reisende. Mein französischer Bulldoggenrüde gehört ebenso zu meinem Leben wie meine Familie und drei enge Freundinnen.",
  "Reisen bedeutet für mich Freiheit. Ich habe fast ganz Europa mit dem Auto erkundet, Dubai, die Dominikanische Republik und Sansibar besucht. Chalkidiki in Griechenland bleibt mein zweites Zuhause.",
  "Psychologie und Fotografie faszinieren mich. In meinem Buch „Du bist nicht zu viel“ schreibe ich über Beziehungen, Selbstwert und Authentizität. Mit meiner Kamera halte ich Momente fest, die bleiben."
] : currentLang === 'pl' ? [
  "W 2019 roku opuściłam Polskę i zbudowałam nowe życie w Niemczech. Towarzyszą mi odwaga, ciekawość i zaufanie do własnych decyzji.",
  "Jestem mamą, autorką i miłośniczką podróży. Mój buldog francuski, rodzina i trzy bliskie przyjaciółki są ważną częścią mojego życia.",
  "Podróże dają mi wolność. Samochodem zwiedziłam niemal całą Europę, odwiedziłam Dubaj, Dominikanę i Zanzibar. Chalkidiki w Grecji pozostaje moim drugim domem.",
  "Fascynują mnie psychologia i fotografia. W książce „Du bist nicht zu viel” piszę o relacjach, poczuciu własnej wartości i autentyczności. Aparatem zatrzymuję chwile, które pozostają w pamięci."
] : [
  "In 2019, I left Poland and built a new life in Germany. Courage, curiosity and trust in my own decisions guide my journey.",
  "I am a mother, an author and a passionate traveller. My French bulldog, family and three close friends are an important part of my life.",
  "Travel means freedom to me. I have explored almost all of Europe by car and visited Dubai, the Dominican Republic and Zanzibar. Chalkidiki in Greece remains my second home.",
  "Psychology and photography fascinate me. My book “Du bist nicht zu viel” explores relationships, self-worth and authenticity. With my camera, I capture moments worth remembering."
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
              <div className="relative mx-auto max-w-[320px]">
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
