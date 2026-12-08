import React from 'react';
import { X, Play, Disc3, ExternalLink, Square } from 'lucide-react';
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
      className="fixed left-1/2 top-1/2 m-0 w-[calc(100vw-1.5rem)] max-w-[960px] max-h-[90dvh] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl sm:rounded-3xl border border-[#C7A35A]/50 bg-[#080A09] p-0 text-[#F4F1EA] shadow-[0_24px_90px_rgba(0,0,0,0.9)] backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      <div className="sticky top-0 z-20 flex min-h-12 items-center justify-between border-b border-[#C7A35A]/20 bg-[#080A09] px-5 py-2 backdrop-blur-md sm:px-9">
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
        <section aria-labelledby="personal-story-title" className="p-4 sm:p-6">
          <div className="grid gap-5 md:grid-cols-[1fr_1fr] md:items-start">
            <div className="min-w-0 space-y-3">
              <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C7A35A] uppercase">{currentLang==='de'?'PERSÖNLICH':currentLang==='pl'?'OSOBIŚCIE':'PERSONAL'}</p>
              <h2 id="personal-story-title" className="font-serif text-2xl sm:text-3xl leading-tight text-[#F4F1EA]">{currentLang==='de'?'Der Mensch hinter den Projekten':currentLang==='pl'?'Człowiek stojący za projektami':'The person behind the projects'}</h2>
              <p className="font-serif text-lg italic text-[#C7A35A]">{currentLang==='de'?'Neugier. Freiheit. Neue Perspektiven.':currentLang==='pl'?'Ciekawość. Wolność. Nowe perspektywy.':'Curiosity. Freedom. New perspectives.'}</p>
              <div className="rounded-lg border border-[#C7A35A]/25 bg-[#C7A35A]/5 px-4 py-3"><blockquote className="font-serif text-xl italic leading-snug text-[#E2C98C]">{currentLang==='de'?'„Wege entstehen dadurch, dass man sie geht.“':currentLang==='pl'?'„Drogi powstają, gdy się nimi idzie.”':'“Paths are made by walking.”'}</blockquote><p className="mt-1 text-[11px] text-[#C7A35A]">{currentLang==='de'?'Sinngemäß nach Antonio Machado':currentLang==='pl'?'W duchu słów Antonia Machado':'Inspired by Antonio Machado'}</p></div>
              <div className="space-y-3 text-sm leading-relaxed text-[#D1D5D1]">
                {(currentLang==='de'?[
  "2019 habe ich Polen verlassen und mir in Deutschland ein neues Leben aufgebaut. Dieser Weg hat mich gelehrt, Veränderungen nicht als Hindernisse, sondern als Möglichkeiten zu betrachten. Mut, Neugier und Vertrauen in meine eigenen Entscheidungen begleiten mich bis heute.",
  "Ich bin Mama, Autorin und leidenschaftliche Reisende. Meine Familie, meine engsten Freundinnen und mein französischer Bulldoggenrüde sind mein persönlicher Anker.",
  "Reisen bedeutet für mich Freiheit. Ich habe fast ganz Europa mit dem Auto erkundet, die Wüste Dubais erlebt und die Strände der Dominikanischen Republik und Sansibars entdeckt. Doch Chalkidiki in Griechenland bleibt mein zweites Zuhause – ein Ort, an dem ich zur Ruhe komme und neue Energie finde.",
  "Psychologie fasziniert mich, weil ich verstehen möchte, was Menschen bewegt. In meinem Buch „Du bist nicht zu viel“ beschäftige ich mich mit Beziehungen, Selbstwert und Authentizität. Die Fotografie wiederum ermöglicht mir, die Schönheit kleiner Augenblicke festzuhalten.",
  "Ich mag Menschen mit Tiefgang, Gespräche mit Bedeutung und Herausforderungen, an denen ich wachsen kann. Ich möchte nicht aufhören, Neues zu entdecken – weder beruflich noch persönlich."
]:currentLang==='pl'?[
  "W 2019 roku opuściłam Polskę i zbudowałam sobie nowe życie w Niemczech. Ta droga nauczyła mnie postrzegać zmiany nie jako przeszkody, lecz jako możliwości. Odwaga, ciekawość i zaufanie do własnych decyzji towarzyszą mi do dziś.",
  "Jestem mamą, autorką i miłośniczką podróży. Moja rodzina, najbliższe przyjaciółki i mój buldog francuski są moją osobistą kotwicą.",
  "Podróże oznaczają dla mnie wolność. Samochodem zwiedziłam niemal całą Europę, poznałam pustynię Dubaju oraz plaże Dominikany i Zanzibaru. Jednak Chalkidiki w Grecji pozostaje moim drugim domem – miejscem, w którym odnajduję spokój i nową energię.",
  "Psychologia fascynuje mnie, ponieważ chcę zrozumieć, co porusza ludzi. W książce „Du bist nicht zu viel” piszę o relacjach, poczuciu własnej wartości i autentyczności. Fotografia pozwala mi uchwycić piękno małych chwil.",
  "Cenię ludzi z głębią, rozmowy, które mają znaczenie, i wyzwania, dzięki którym mogę się rozwijać. Nie chcę przestawać odkrywać nowych rzeczy – ani zawodowo, ani prywatnie."
]:[
  "In 2019, I left Poland and built a new life in Germany. That journey taught me to see change not as an obstacle but as an opportunity. Courage, curiosity and trust in my own decisions continue to guide me today.",
  "I am a mother, an author and a passionate traveller. My family, my closest friends and my French bulldog are my personal anchor.",
  "Travel means freedom to me. I have explored almost all of Europe by car, experienced the desert of Dubai and discovered the beaches of the Dominican Republic and Zanzibar. Yet Chalkidiki in Greece remains my second home – a place where I find peace and renewed energy.",
  "Psychology fascinates me because I want to understand what moves people. My book “Du bist nicht zu viel” explores relationships, self-worth and authenticity. Photography allows me to capture the beauty of small moments.",
  "I value people with depth, meaningful conversations and challenges that help me grow. I never want to stop discovering new things – professionally or personally."
]).map((p,i)=><p key={i}>{p}</p>)}
              </div>
              <blockquote className="border-l-2 border-[#C7A35A] pl-3 font-serif italic text-base text-[#E2C98C]">{currentLang==='de'?'Für mich besteht ein erfülltes Leben nicht aus perfekten Lebensläufen, sondern aus mutigen Entscheidungen, echten Begegnungen und Momenten, die bleiben.':currentLang==='pl'?'Dla mnie spełnione życie to nie idealny życiorys, lecz odważne decyzje, autentyczne spotkania i chwile, które pozostają.':'To me, a fulfilling life is not about a perfect résumé, but about courageous decisions, genuine connections and moments that stay.'}</blockquote>
            </div>
            <div className="min-w-0">
              <div className="grid grid-cols-2 gap-2">
                <figure className="row-span-2 overflow-hidden rounded-xl border border-[#C7A35A]/40 bg-[#101714]">
                  <img src={camelImage} alt={currentLang==='de'?'Reise in die Wüste':currentLang==='pl'?'Podróż na pustynię':'Desert journey'} className="h-full w-full object-contain" decoding="async" />
                </figure>
                <figure className="overflow-hidden rounded-xl border border-[#C7A35A]/40 bg-[#101714]"><img src={umbrellasImage} alt={currentLang==='de'?'Abendliche Reiseerinnerung':currentLang==='pl'?'Wieczorne wspomnienie':'Evening travel memory'} className="block h-auto w-full" decoding="async"/></figure>
                <figure className="overflow-hidden rounded-xl border border-[#C7A35A]/40 bg-[#101714]"><img src={whiteSandImage} alt={currentLang==='de'?'Am Meer':currentLang==='pl'?'Nad morzem':'By the sea'} className="block h-auto w-full" decoding="async"/></figure>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <figure className="overflow-hidden rounded-xl border border-[#C7A35A]/40 bg-[#101714]"><img src={beachDogImage} alt={currentLang==='de'?'Strandmoment mit meinem Hund':currentLang==='pl'?'Chwila z psem na plaży':'Beach moment with my dog'} className="block h-auto w-full" decoding="async"/></figure>
                <figure className="overflow-hidden rounded-xl border border-[#C7A35A]/40 bg-[#101714]"><img src={seaQuoteImage} alt={currentLang==='de'?'Meerblick und Gedanken':currentLang==='pl'?'Morze i refleksje':'Seaside reflections'} className="block h-auto w-full" decoding="async"/></figure>
              </div>
            </div>
          </div>
          <div className="mt-5 border-t border-[#C7A35A]/25 pt-4">
            <div className="flex items-center justify-between gap-3"><h3 className="font-serif text-lg text-[#E2C98C]">{currentLang==='de'?'Kleine Erinnerungen an große Reisen':currentLang==='pl'?'Małe wspomnienia wielkich podróży':'Small memories of great journeys'}</h3><img src={worldMapGoldImage} alt="" className="h-10 w-20 object-contain opacity-75" /></div>
            <div className="mt-2 rounded-xl border border-[#C7A35A]/20 bg-[#101714] p-2"><TravelMagnets placement="all" /></div>
          </div>
          <div className="mt-4">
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


          </div>
        </section>
    </dialog>
  );
};
