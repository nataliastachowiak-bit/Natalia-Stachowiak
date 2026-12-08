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
              <div className="space-y-3 text-sm leading-relaxed text-[#D1D5D1]">
                {(currentLang==='de'?[
                  '2019 habe ich Polen verlassen und in Deutschland neu angefangen. Mut und Neugier prägen meinen Weg – beruflich wie privat.',
                  'Ich bin Mama, Autorin und leidenschaftliche Reisende. Meine Familie, meine Freunde und meine französische Bulldogge gehören zu meinem Leben. Reisen bedeutet für mich Freiheit; Chalkidiki ist mein zweites Zuhause.',
                  'Psychologie und Fotografie eröffnen mir neue Blickwinkel. In meinem Buch „Du bist nicht zu viel“ schreibe ich über Selbstwert, Beziehungen und Authentizität.'
                ]:currentLang==='pl'?[
                  'W 2019 roku opuściłam Polskę i zaczęłam nowe życie w Niemczech. Odwaga i ciekawość towarzyszą mi zarówno w pracy, jak i prywatnie.',
                  'Jestem mamą, autorką i miłośniczką podróży. Rodzina, przyjaciele i mój buldog francuski są częścią mojego życia. Podróże dają mi wolność, a Chalkidiki jest moim drugim domem.',
                  'Psychologia i fotografia otwierają przede mną nowe perspektywy. W książce „Du bist nicht zu viel” piszę o poczuciu własnej wartości, relacjach i autentyczności.'
                ]:[
                  'In 2019, I left Poland and started a new life in Germany. Courage and curiosity guide me, professionally and personally.',
                  'I am a mother, an author and a passionate traveller. My family, friends and French bulldog are part of my life. Travel means freedom to me; Chalkidiki is my second home.',
                  'Psychology and photography offer me new perspectives. My book “Du bist nicht zu viel” explores self-worth, relationships and authenticity.'
                ]).map((p,i)=><p key={i}>{p}</p>)}
              </div>
              <blockquote className="border-l-2 border-[#C7A35A] pl-3 font-serif italic text-base text-[#E2C98C]">{currentLang==='de'?'Ich glaube an Mut, echte Begegnungen und Momente, die bleiben.':currentLang==='pl'?'Wierzę w odwagę, autentyczne spotkania i chwile, które pozostają.':'I believe in courage, genuine connections and moments that stay.'}</blockquote>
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
