import './style.css';
import confetti from 'canvas-confetti';
import html2canvas from 'html2canvas';

const questionScreen = document.getElementById('question-screen') as HTMLElement;
const ticketScreen = document.getElementById('ticket-screen') as HTMLElement;
const btnYes = document.getElementById('btn-yes') as HTMLButtonElement;
const btnNo = document.getElementById('btn-no') as HTMLButtonElement;
const btnDownload = document.getElementById('btn-download') as HTMLButtonElement;
const ticketCard = document.getElementById('ticket-card') as HTMLElement;
const currentDateSpan = document.getElementById('current-date') as HTMLSpanElement;

const noMessages: string[] = [
  '¿Seguro?',
  'Piensalo bien',
  'Intenta con el otro',
  'El boton SI esta mas bonito'
];

let messageIndex: number = 0;

const moveNoButton = (): void => {
  const maxX: number = window.innerWidth - btnNo.offsetWidth - 20;
  const maxY: number = window.innerHeight - btnNo.offsetHeight - 20;

  const randomX: number = Math.max(10, Math.floor(Math.random() * maxX));
  const randomY: number = Math.max(10, Math.floor(Math.random() * maxY));

  btnNo.style.position = 'fixed';
  btnNo.style.left = `${randomX}px`;
  btnNo.style.top = `${randomY}px`;

  btnNo.textContent = noMessages[messageIndex];
  messageIndex = (messageIndex + 1) % noMessages.length;
};

btnNo.addEventListener('mouseover', moveNoButton);
btnNo.addEventListener('touchstart', (e: TouchEvent) => {
  e.preventDefault();
  moveNoButton();
});

btnYes.addEventListener('click', (): void => {
  confetti({
    particleCount: 120,
    spread: 80,
    origin: { y: 0.6 }
  });

  const today: string = new Date().toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  currentDateSpan.textContent = today;

  questionScreen.classList.add('hidden');
  ticketScreen.classList.remove('hidden');
});

btnDownload.addEventListener('click', async (): Promise<void> => {
  const canvas = await html2canvas(ticketCard, { scale: 2 });
  const imageURL: string = canvas.toDataURL('image/png');

  const link: HTMLAnchorElement = document.createElement('a');
  link.href = imageURL;
  link.download = 'Vale-Novios-Christian.png';
  link.click();
});