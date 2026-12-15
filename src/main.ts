import './style.css';
import confetti from 'canvas-confetti';
import html2canvas from 'html2canvas';

const introScreen = document.getElementById('intro-screen') as HTMLElement;
const questionScreen = document.getElementById('question-screen') as HTMLElement;
const ticketScreen = document.getElementById('ticket-screen') as HTMLElement;

const introText = document.getElementById('intro-text') as HTMLParagraphElement;
const btnNext = document.getElementById('btn-next') as HTMLButtonElement;

const stickerBox = document.getElementById('sticker-box') as HTMLElement;
const stickerHappyBox = document.getElementById('sticker-happy-box') as HTMLElement;
const btnYes = document.getElementById('btn-yes') as HTMLButtonElement;
const btnNo = document.getElementById('btn-no') as HTMLButtonElement;

const btnDownload = document.getElementById('btn-download') as HTMLButtonElement;
const ticketCard = document.getElementById('ticket-card') as HTMLElement;
const currentDateSpan = document.getElementById('current-date') as HTMLSpanElement;

type BearMood = 'smiling' | 'sad' | 'pleading' | 'celebrating';

const getBearSticker = (mood: BearMood): string => {
  const expressions: Record<BearMood, string> = {
    smiling: `
      <circle cx="44" cy="54" r="4" fill="#3d2314"/>
      <circle cx="76" cy="54" r="4" fill="#3d2314"/>
      <path d="M53 67 Q60 74 67 67" stroke="#3d2314" stroke-width="3" fill="none" stroke-linecap="round"/>
    `,
    sad: `
      <path d="M39 50 L49 55 M49 50 L39 55" stroke="#3d2314" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M71 50 L81 55 M81 50 L71 55" stroke="#3d2314" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="60" cy="70" r="4" fill="#3d2314"/>
      <path d="M36 62 Q33 70 36 74" stroke="#4cc9f0" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    `,
    pleading: `
      <circle cx="44" cy="53" r="5.5" fill="#3d2314"/>
      <circle cx="42.5" cy="51.5" r="2" fill="#ffffff"/>
      <circle cx="76" cy="53" r="5.5" fill="#3d2314"/>
      <circle cx="74.5" cy="51.5" r="2" fill="#ffffff"/>
      <path d="M54 71 Q60 65 66 71" stroke="#3d2314" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M38 45 L48 47 M82 45 L72 47" stroke="#3d2314" stroke-width="2.5" stroke-linecap="round"/>
    `,
    celebrating: `
      <path d="M39 54 Q44 47 49 54" stroke="#3d2314" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M71 54 Q76 47 81 54" stroke="#3d2314" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M51 66 Q60 78 69 66 Z" fill="#ff4d6d"/>
      <text x="12" y="32" font-size="16">💖</text>
      <text x="92" y="32" font-size="16">✨</text>
    `
  };

  return `
    <svg viewBox="0 0 120 110" width="120" height="110">
      <!-- Orejas -->
      <circle cx="32" cy="30" r="15" fill="#b07d56"/>
      <circle cx="32" cy="30" r="8" fill="#e6ccb2"/>
      <circle cx="88" cy="30" r="15" fill="#b07d56"/>
      <circle cx="88" cy="30" r="8" fill="#e6ccb2"/>
      <!-- Cabeza -->
      <ellipse cx="60" cy="58" rx="38" ry="34" fill="#c68b59"/>
      <!-- Hocico -->
      <ellipse cx="60" cy="65" rx="16" ry="12" fill="#f3d5b5"/>
      <ellipse cx="60" cy="60" rx="5" ry="3.5" fill="#3d2314"/>
      <!-- Chapetes -->
      <ellipse cx="36" cy="63" rx="6" ry="3.5" fill="#ff8fa3" opacity="0.75"/>
      <ellipse cx="84" cy="63" rx="6" ry="3.5" fill="#ff8fa3" opacity="0.75"/>
      <!-- Expresión dinámica -->
      ${expressions[mood]}
    </svg>
  `;
};

stickerBox.innerHTML = getBearSticker('smiling');

const introMessages: string[] = [
  'Oye Christian...',
  'Llevo días pensando en algo...',
  'Y quería preguntártelo a mi manera...'
];

let introStep: number = 0;

btnNext.addEventListener('click', (): void => {
  introStep++;
  if (introStep < introMessages.length) {
    introText.style.opacity = '0';
    setTimeout(() => {
      introText.textContent = introMessages[introStep];
      introText.style.opacity = '1';
      if (introStep === introMessages.length - 1) {
        btnNext.textContent = 'Ver pregunta 👀';
      }
    }, 200);
  } else {
    introScreen.classList.add('hidden');
    questionScreen.classList.remove('hidden');
    questionScreen.classList.add('fade-in');
  }
});

const noMessages: string[] = [
  '¿Seguro?',
  'Piénsalo bien',
  '¡Casi! Intenta con el otro',
  'Mira que grande está el otro boton'
];

let noCount: number = 0;
let yesScale: number = 1;

const handleNoEscape = (): void => {
  const maxX: number = window.innerWidth - btnNo.offsetWidth - 20;
  const maxY: number = window.innerHeight - btnNo.offsetHeight - 20;

  const randomX: number = Math.max(10, Math.floor(Math.random() * maxX));
  const randomY: number = Math.max(10, Math.floor(Math.random() * maxY));

  btnNo.style.position = 'fixed';
  btnNo.style.left = `${randomX}px`;
  btnNo.style.top = `${randomY}px`;

  btnNo.textContent = noMessages[noCount % noMessages.length];
  noCount++;

  yesScale = Math.min(2.2, yesScale + 0.18);
  btnYes.style.transform = `scale(${yesScale})`;

  const nextMood: BearMood = noCount % 2 === 1 ? 'sad' : 'pleading';
  stickerBox.innerHTML = getBearSticker(nextMood);
};

btnNo.addEventListener('mouseover', handleNoEscape);
btnNo.addEventListener('touchstart', (e: TouchEvent) => {
  e.preventDefault();
  handleNoEscape();
});

btnYes.addEventListener('click', (): void => {
  confetti({
    particleCount: 140,
    spread: 90,
    origin: { y: 0.6 }
  });

  const today: string = new Date().toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  currentDateSpan.textContent = today;

  stickerHappyBox.innerHTML = getBearSticker('celebrating');
  stickerHappyBox.classList.add('celebrate');
  btnNo.classList.add('hidden');

  questionScreen.classList.add('hidden');
  ticketScreen.classList.remove('hidden');
  ticketScreen.classList.add('fade-in');
});

btnDownload.addEventListener('click', async (): Promise<void> => {
  await document.fonts.ready;
  const canvas = await html2canvas(ticketCard, {
    scale: 2,
    backgroundColor: '#fff0f3'
  });
  const imageURL: string = canvas.toDataURL('image/png');

  const link: HTMLAnchorElement = document.createElement('a');
  link.href = imageURL;
  link.download = 'Vale-Oficial-Christian.png';
  link.click();
});