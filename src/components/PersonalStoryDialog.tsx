import React from 'react';
import { X } from 'lucide-react';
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
      className="fixed left-1/2 top-1/2 m-0 w-[calc(100vw-1.5rem)] max-w-[1180px] max-h-[90dvh] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl sm:rounded-3xl border border-[#C7A35A]/50 bg-[#080A09] p-0 text-[#F4F1EA] shadow-[0_24px_90px_rgba(0,0,0,0.9)] backdrop:bg-black/80 backdrop:backdrop-blur-sm"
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
        <section aria-labelledby="personal-story-title" className="overflow-hidden p-4 sm:p-6 lg:p-8">
          <div className="relative isolate grid grid-cols-2 items-start gap-x-4 gap-y-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.25fr)_minmax(0,1fr)] lg:gap-x-5 lg:gap-y-1">
            
            <div className="col-span-2 min-w-0 lg:col-span-1 lg:col-start-2 lg:row-start-1">
            <div className="relative z-10 min-w-0 space-y-4 rounded-[22px] border border-[#C7A35A]/25 bg-[#101714]/95 px-5 py-5 sm:px-7 sm:py-7 lg:col-start-2 lg:row-start-1">
              <p className="text-[10px] font-semibold tracking-[0.22em] text-[#C7A35A] uppercase">{currentLang==='de'?'PERSÖNLICH':currentLang==='pl'?'OSOBIŚCIE':'PERSONAL'}</p>
              <h2 id="personal-story-title" className="font-serif text-2xl sm:text-[2rem] leading-tight text-[#F4F1EA]">{currentLang==='de'?'Der Mensch hinter den Projekten':currentLang==='pl'?'Człowiek stojący za projektami':'The person behind the projects'}</h2>
              <p className="font-serif text-lg italic text-[#C7A35A]">{currentLang==='de'?'Neugier. Freiheit. Neue Perspektiven.':currentLang==='pl'?'Ciekawość. Wolność. Nowe perspektywy.':'Curiosity. Freedom. New perspectives.'}</p>
              <div className="border-y border-[#C7A35A]/25 py-3"><blockquote className="font-serif text-xl italic leading-snug text-[#E2C98C]">{currentLang==='de'?'„Wege entstehen dadurch, dass man sie geht.“':currentLang==='pl'?'„Drogi powstają, gdy się nimi idzie.”':'“Paths are made by walking.”'}</blockquote><p className="mt-1 text-[11px] text-[#C7A35A]">{currentLang==='de'?'Sinngemäß nach Antonio Machado':currentLang==='pl'?'W duchu słów Antonia Machado':'Inspired by Antonio Machado'}</p></div>
              <div className="space-y-3 text-[15px] leading-[1.65] text-[#D1D5D1] text-justify [hyphens:none] [word-break:normal] [overflow-wrap:normal] [text-align-last:left] [text-wrap:pretty]">
                {(currentLang==='de'?[
  "Im Juli 2019 habe ich Polen verlassen und mir in Deutschland ein neues Leben aufgebaut. Dieser Weg hat mich gelehrt, Veränderungen nicht als Hindernisse, sondern als Möglichkeiten zu betrachten. Mut, Neugier und Vertrauen in meine eigenen Entscheidungen begleiten mich bis heute.",
  "Ich bin Mama, Autorin und leidenschaftliche Reisende. Meine Familie, meine engsten Freundinnen und mein französischer Bulldoggenrüde sind mein persönlicher Anker.",
  "Reisen bedeutet für mich Freiheit. Ich habe fast ganz Europa mit dem Auto erkundet, die Wüste Dubais erlebt und die Strände der Dominikanischen Republik und Sansibars entdeckt. Doch Chalkidiki in Griechenland bleibt mein zweites Zuhause – ein Ort, an dem ich zur Ruhe komme und neue Energie finde.",
  "Psychologie fasziniert mich, weil ich verstehen möchte, was Menschen bewegt. In meinem Buch „Du bist nicht zu viel“ beschäftige ich mich mit Beziehungen, Selbstwert und Authentizität. Die Fotografie wiederum ermöglicht mir, die Schönheit kleiner Augenblicke festzuhalten.",
  "Ich mag Menschen mit Tiefgang, Gespräche mit Bedeutung und Herausforderungen, an denen ich wachsen kann. Ich möchte nicht aufhören, Neues zu entdecken – weder beruflich noch persönlich."
]:currentLang==='pl'?[
  "W lipcu 2019 roku opuściłam Polskę i zbudowałam sobie nowe życie w Niemczech. Ta droga nauczyła mnie postrzegać zmiany nie jako przeszkody, lecz jako możliwości. Odwaga, ciekawość i zaufanie do własnych decyzji towarzyszą mi do dziś.",
  "Jestem mamą, autorką i miłośniczką podróży. Moja rodzina, najbliższe przyjaciółki i mój buldog francuski są moją osobistą kotwicą.",
  "Podróże oznaczają dla mnie wolność. Samochodem zwiedziłam niemal całą Europę, poznałam pustynię Dubaju oraz plaże Dominikany i Zanzibaru. Jednak Chalkidiki w Grecji pozostaje moim drugim domem – miejscem, w którym odnajduję spokój i nową energię.",
  "Psychologia fascynuje mnie, ponieważ chcę zrozumieć, co porusza ludzi. W książce „Du bist nicht zu viel” piszę o relacjach, poczuciu własnej wartości i autentyczności. Fotografia pozwala mi uchwycić piękno małych chwil.",
  "Cenię ludzi z głębią, rozmowy, które mają znaczenie, i wyzwania, dzięki którym mogę się rozwijać. Nie chcę przestawać odkrywać nowych rzeczy – ani zawodowo, ani prywatnie."
]:[
  "In July 2019, I left Poland and built a new life in Germany. That journey taught me to see change not as an obstacle but as an opportunity. Courage, curiosity and trust in my own decisions continue to guide me today.",
  "I am a mother, an author and a passionate traveller. My family, my closest friends and my French bulldog are my personal anchor.",
  "Travel means freedom to me. I have explored almost all of Europe by car, experienced the desert of Dubai and discovered the beaches of the Dominican Republic and Zanzibar. Yet Chalkidiki in Greece remains my second home – a place where I find peace and renewed energy.",
  "Psychology fascinates me because I want to understand what moves people. My book “Du bist nicht zu viel” explores relationships, self-worth and authenticity. Photography allows me to capture the beauty of small moments.",
  "I value people with depth, meaningful conversations and challenges that help me grow. I never want to stop discovering new things – professionally or personally."
]).map((p,i)=><p key={i}>{p}</p>)}
              </div>
              <blockquote className="border-l-2 border-[#C7A35A] pl-3 font-serif italic text-base text-[#E2C98C]">{currentLang==='de'?'Für mich besteht ein erfülltes Leben nicht aus perfekten Lebensläufen, sondern aus mutigen Entscheidungen, echten Begegnungen und Momenten, die bleiben.':currentLang==='pl'?'Dla mnie spełnione życie to nie idealny życiorys, lecz odważne decyzje, autentyczne spotkania i chwile, które pozostają.':'To me, a fulfilling life is not about a perfect résumé, but about courageous decisions, genuine connections and moments that stay.'}</blockquote>
            </div>

              <div className="relative mx-auto mt-3 flex w-full max-w-[340px] justify-center px-5 py-2"><img src={worldMapGoldImage} alt={currentLang==='de'?'Goldene Weltkarte':currentLang==='pl'?'Złota mapa świata':'Golden world map'} className="block h-auto w-full opacity-95 drop-shadow-[0_0_10px_rgba(199,163,90,0.22)]" decoding="async"/></div>
              <TravelMagnets placement="textEnd"/>

            </div>
            <aside className="relative min-w-0 space-y-4 pt-3 lg:col-start-1 lg:row-start-1">
              <figure className="relative mx-auto overflow-hidden rounded-lg border-[3px] border-[#EEE8D9] bg-[#101714] shadow-[0_8px_24px_rgba(0,0,0,.5)] w-[84%] -rotate-[6deg]"><img src={camelImage} alt={currentLang==='de'?'Reise in die Wüste':currentLang==='pl'?'Podróż na pustynię':'Desert journey'} className="block h-auto w-full" decoding="async" loading="lazy"/></figure>
              <TravelMagnets placement="top"/>
              <figure className="relative mx-auto overflow-hidden rounded-lg border-[3px] border-[#EEE8D9] bg-[#101714] shadow-[0_8px_24px_rgba(0,0,0,.5)] w-[94%] rotate-[5deg]"><img src={beachDogImage} alt={currentLang==='de'?'Strandmoment mit meinem Hund':currentLang==='pl'?'Chwila z psem na plaży':'Beach moment with my dog'} className="block h-auto w-full" decoding="async" loading="lazy"/></figure>
              <TravelMagnets placement="side"/>
            </aside>
            <aside className="relative min-w-0 space-y-5 pt-7 lg:col-start-3 lg:row-start-1">
              <figure className="relative mx-auto overflow-hidden rounded-lg border-[3px] border-[#EEE8D9] bg-[#101714] shadow-[0_8px_24px_rgba(0,0,0,.5)] w-[88%] rotate-[7deg]"><img src={umbrellasImage} alt={currentLang==='de'?'Abendliche Reiseerinnerung':currentLang==='pl'?'Wieczorne wspomnienie':'Evening travel memory'} className="block h-auto w-full" decoding="async" loading="lazy"/></figure>
              <TravelMagnets placement="between"/>
              <figure className="relative mx-auto overflow-hidden rounded-lg border-[3px] border-[#EEE8D9] bg-[#101714] shadow-[0_8px_24px_rgba(0,0,0,.5)] w-[94%] -rotate-[5deg]"><img src={whiteSandImage} alt={currentLang==='de'?'Am Meer':currentLang==='pl'?'Nad morzem':'By the sea'} className="block h-auto w-full" decoding="async" loading="lazy"/></figure>
              <TravelMagnets placement="bottom"/>
              <figure className="relative mx-auto overflow-hidden rounded-lg border-[3px] border-[#EEE8D9] bg-[#101714] shadow-[0_8px_24px_rgba(0,0,0,.5)] w-[83%] rotate-[4deg]"><img src={seaQuoteImage} alt={currentLang==='de'?'Meerblick und Gedanken':currentLang==='pl'?'Morze i refleksje':'Seaside reflections'} className="block h-auto w-full" decoding="async" loading="lazy"/></figure>
              <TravelMagnets placement="underPhoto"/>
            </aside>
            
          </div>
        </section>
    </dialog>
  );
};
