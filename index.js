/* ================= КОНФИГУРАЦИЯ ================= */
const slides = [
  { src: "WhatsApp Image 2026-05-19 at 23.57.58.jpeg", caption: "ты в этом красном — просто магия" },
  { src: "WhatsApp Image 2026-05-19 at 23.57.591.jpeg", caption: "нежность, которая пахнет сиренью" },
  { src: "WhatsApp Image 2026-05-19 at 23.57.593.jpeg", caption: "эта улыбка — моё любимое место на земле" },
  { src: "WhatsApp Image 2026-05-19 at 23.58.004.jpeg", caption: "и даже так — ты невероятна" }
];

const SLIDE_DURATION = 4200; // ms на каждый слайд
const VIDEO_DELAY = 10000; // ms — пауза перед запуском видео после финальной сцены
const QUOTE_DURATION = 4800; // ms на показ каждой цитаты

const quotes = [
  "Ты — та тишина, в которой мне спокойнее всего.",
  "С тобой даже обычный вечер становится самым красивым моментом дня.",
  "Ты нравишься мне так сильно, что я ловлю себя на улыбке от одной мысли о тебе.",
  "Каждый раз, когда ты рядом, мир будто становится мягче и теплее.",
  "Я хочу, чтобы ты знала: ты по-настоящему дорога моему сердцу."
];

/* ================= ИНИЦИАЛИЗАЦИЯ STARS ================= */
const starsLayer = document.getElementById('starsLayer');
for(let i=0; i<25; i++){
  const s = document.createElement('div');
  s.className = 'star';
  s.style.left = Math.random()*100 + 'vw';
  s.style.top = Math.random()*60 + 'vh';
  s.style.animationDelay = (Math.random()*4) + 's';
  s.style.animationDuration = (3 + Math.random()*3) + 's';
  starsLayer.appendChild(s);
}

/* ================= ЛОГИКА PARTICLES ================= */
const particlesEl = document.getElementById('particles');
const petalChars = ['❀','♡','✦','❁'];
function spawnPetal(){
  const el = document.createElement('div');
  el.className = 'petal';
  el.textContent = petalChars[Math.floor(Math.random()*petalChars.length)];
  const left = Math.random()*100;
  const duration = 7 + Math.random()*9;
  const drift = (Math.random()*120 - 60) + 'px';
  const size = 12 + Math.random()*14;
  el.style.left = left+'vw';
  el.style.fontSize = size+'px';
  el.style.setProperty('--drift', drift);
  el.style.animationDuration = duration+'s';
  el.style.color = Math.random() > 0.5 ? 'rgba(232,160,176,0.8)' : 'rgba(217,166,86,0.7)';
  particlesEl.appendChild(el);
  setTimeout(()=> el.remove(), duration*1000 + 500);
}
setInterval(spawnPetal, 550);

/* ================= НАВИГАЦИЯ МЕЖДУ СЦЕНАМИ ================= */
const sceneIntro = document.getElementById('scene-intro');
const sceneShow = document.getElementById('scene-show');
const sceneFinale = document.getElementById('scene-finale');
const sceneQuotes = document.getElementById('scene-quotes');

const allScenes = [sceneIntro, sceneShow, sceneFinale, sceneQuotes];

function showScene(el){
  allScenes.forEach(s => s.classList.remove('active'));
  el.classList.add('active');
}

/* ================= ПОСТРОЕНИЕ СЛАЙДОВ ================= */
const frame = document.getElementById('frame');
const progressRow = document.getElementById('progressRow');
const flashOverlay = document.getElementById('flashOverlay');

slides.forEach((s, i) => {
  const slideEl = document.createElement('div');
  slideEl.className = 'slide';
  slideEl.style.backgroundImage = `url('${s.src}')`;
  slideEl.dataset.index = i;
  const cap = document.createElement('div');
  cap.className = 'slide-caption';
  cap.textContent = s.caption || '';
  slideEl.appendChild(cap);
  frame.appendChild(slideEl);

  const dot = document.createElement('div');
  dot.className = 'progress-dot';
  const fill = document.createElement('div');
  fill.className = 'fill';
  dot.appendChild(fill);
  progressRow.appendChild(dot);
});

const slideEls = Array.from(frame.querySelectorAll('.slide'));
const dotEls = Array.from(progressRow.querySelectorAll('.progress-dot'));
let current = 0;
let timer = null;
let progressTimer = null;

function spawnSparkle(){
  const activeSlide = slideEls[current];
  if(!activeSlide) return;
  for(let i=0; i<3; i++){
    const sp = document.createElement('div');
    sp.className = 'sparkle';
    const size = 4 + Math.random()*6;
    sp.style.width = size+'px';
    sp.style.height = size+'px';
    sp.style.left = (10 + Math.random()*80) + '%';
    sp.style.top = (10 + Math.random()*70) + '%';
    sp.style.animationDelay = (Math.random()*0.6)+'s';
    activeSlide.appendChild(sp);
    setTimeout(()=> sp.remove(), 2200);
  }
}

function fireFlash(){
  flashOverlay.classList.remove('firing');
  void flashOverlay.offsetWidth;
  flashOverlay.classList.add('firing');
}

function goToSlide(index){
  if(index !== current) fireFlash();
  slideEls.forEach((el, i) => {
    el.classList.remove('active','leaving');
    if(i === index) el.classList.add('active');
    else if(i === current) el.classList.add('leaving');
  });
  dotEls.forEach((dot, i) => {
    dot.classList.toggle('done', i < index);
    const fill = dot.querySelector('.fill');
    if(i < index) fill.style.width = '100%';
    else if(i > index) fill.style.width = '0%';
  });
  current = index;
  runProgress(dotEls[current].querySelector('.fill'));
  spawnSparkle();
}

function runProgress(fillEl){
  clearInterval(progressTimer);
  fillEl.style.transition = 'none';
  fillEl.style.width = '0%';
  requestAnimationFrame(()=>{
    fillEl.style.transition = `width ${SLIDE_DURATION}ms linear`;
    fillEl.style.width = '100%';
  });
}

function startSlideshow(){
  goToSlide(0);
  timer = setInterval(()=>{
    if(current < slides.length - 1){
      goToSlide(current + 1);
    } else {
      clearInterval(timer);
      setTimeout(() => {
        showScene(sceneFinale);
        // Запуск видео через VIDEO_DELAY после показа финала
        setTimeout(() => {
          const video = document.getElementById('finalVideo');
          if(video) {
            video.classList.add('visible');
            video.play().catch(e => console.warn("Видео ожидает взаимодействия"));
          }
        }, VIDEO_DELAY);
      }, 1300);
    }
  }, SLIDE_DURATION);
}

/* ================= СЦЕНА ЦИТАТ (после видео) ================= */
const quoteText = document.getElementById('quoteText');
const quoteDotsRow = document.getElementById('quoteDots');
let quoteTimer = null;
let quoteIndex = 0;
const quoteDotEls = [];

quotes.forEach(()=>{
  const d = document.createElement('div');
  d.className = 'qdot';
  quoteDotsRow.appendChild(d);
  quoteDotEls.push(d);
});

function showQuote(index){
  quoteText.classList.remove('visible');
  quoteDotEls.forEach((d, i) => d.classList.toggle('active', i === index));
  setTimeout(()=>{
    quoteText.textContent = quotes[index];
    requestAnimationFrame(()=> quoteText.classList.add('visible'));
  }, 350);
}

function startQuotes(){
  clearInterval(quoteTimer);
  quoteIndex = 0;
  showQuote(quoteIndex);
  quoteTimer = setInterval(()=>{
    if(quoteIndex < quotes.length - 1){
      quoteIndex++;
      showQuote(quoteIndex);
    } else {
      clearInterval(quoteTimer);
      // на последней цитате — пауза, затем плавное угасание
      setTimeout(()=>{
        quoteText.classList.remove('visible');
        quoteDotEls.forEach(d => d.classList.remove('active'));
      }, QUOTE_DURATION);
    }
  }, QUOTE_DURATION);
}

/* ================= EVENTS И ЗАПУСК ================= */
const bgMusic = document.getElementById('bgMusic');
bgMusic.src = "Indila - Love Story (mp3cut.net).mp3";
bgMusic.volume = 0.55;

document.getElementById('openBtn').addEventListener('click', ()=>{
  bgMusic.currentTime = 0;
  bgMusic.play().catch(()=>{});
  showScene(sceneShow);
  setTimeout(startSlideshow, 600);
});

document.getElementById('replayBtn').addEventListener('click', ()=>{
  clearInterval(timer);
  clearInterval(quoteTimer);
  current = 0;
  slideEls.forEach(el => el.classList.remove('active','leaving'));
  dotEls.forEach(dot => { dot.classList.remove('done'); dot.querySelector('.fill').style.width='0%'; });

  // Скрываем видео при реплее
  const video = document.getElementById('finalVideo');
  if(video){
    video.classList.remove('visible');
    video.pause();
    video.currentTime = 0;
  }

  // Сбрасываем цитаты
  quoteText.classList.remove('visible');
  quoteText.textContent = '';
  quoteDotEls.forEach(d => d.classList.remove('active'));

  showScene(sceneIntro);
});

// После окончания видео — показываем сцену с цитатами
const finalVideoEl = document.getElementById('finalVideo');
if(finalVideoEl){
  finalVideoEl.addEventListener('ended', ()=>{
    finalVideoEl.classList.remove('visible');
    showScene(sceneQuotes);
    startQuotes();
  });
}
