const firebaseConfig = {
  apiKey: "AIzaSyBtDFiza0VKGnfjK-9kh_J-UQ3-u0Fr3E8",
  authDomain: "gen-lang-client-0972589808.firebaseapp.com",
  databaseURL: "https://gen-lang-client-0972589808-default-rtdb.firebaseio.com",
  projectId: "gen-lang-client-0972589808",
  storageBucket: "gen-lang-client-0972589808.firebasestorage.app",
  messagingSenderId: "970439926854",
  appId: "1:970439926854:web:826fb07f8fdd021596d647"
};

let dbRef = null, snowDbRef = null, textsDbRef = null, socialsDbRef = null,
    themeDbRef = null, authDbRef = null, siteSettingsDbRef = null, statsDbRef = null;
let firebaseReady = false;
try {
  if (firebaseConfig.apiKey && window.firebase) {
    firebase.initializeApp(firebaseConfig);
    dbRef = firebase.database().ref('buttons');
    snowDbRef = firebase.database().ref('snowSettings');
    textsDbRef = firebase.database().ref('siteTexts');
    socialsDbRef = firebase.database().ref('socialLinks');
    themeDbRef = firebase.database().ref('themeSettings');
    authDbRef = firebase.database().ref('adminAuth');
    siteSettingsDbRef = firebase.database().ref('siteSettings');
    statsDbRef = firebase.database().ref('buttonStats');
    firebaseReady = true;
  }
} catch(e){ console.error('Firebase ulanmadi:', e); }

function lsGet(key, fallback){
  try { const v = JSON.parse(localStorage.getItem(key)); return (v === null || v === undefined) ? fallback : v; }
  catch(e){ return fallback; }
}
function lsSet(key, val){ try { localStorage.setItem(key, JSON.stringify(val)); } catch(e){} }


(function startOpeningSnow(){
  const layer = document.getElementById('openingSnow');
  if (!layer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const symbols = ['❄','❅','❆','✧'];
  for (let i=0; i<95; i++){
    const f=document.createElement('span');
    f.className='opening-flake';
    f.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    f.style.left=(Math.random()*100)+'vw';
    f.style.fontSize=(9+Math.random()*22)+'px';
    f.style.animationDuration=(2.1+Math.random()*2.6)+'s';
    f.style.animationDelay=(Math.random()*.9)+'s';
    f.style.setProperty('--wind',((Math.random()-.5)*48)+'vw');
    layer.appendChild(f);
  }
  setTimeout(()=>layer.remove(),5200);
  let played=false;
  function playWind(){
    if(played) return;
    played=true;
    try {
      const AC=window.AudioContext||window.webkitAudioContext;
      if(!AC) return;
      const ctx=new AC(), duration=3.2;
      const buffer=ctx.createBuffer(1,Math.floor(ctx.sampleRate*duration),ctx.sampleRate);
      const data=buffer.getChannelData(0);
      for(let i=0;i<data.length;i++) data[i]=(Math.random()*2-1)*.22;
      const noise=ctx.createBufferSource(); noise.buffer=buffer;
      const filter=ctx.createBiquadFilter(); filter.type='lowpass';
      filter.frequency.setValueAtTime(520,ctx.currentTime);
      filter.frequency.linearRampToValueAtTime(230,ctx.currentTime+duration);
      const gain=ctx.createGain();
      gain.gain.setValueAtTime(.0001,ctx.currentTime);
      gain.gain.linearRampToValueAtTime(.10,ctx.currentTime+.45);
      gain.gain.setValueAtTime(.10,ctx.currentTime+1.7);
      gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+duration);
      noise.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
      noise.start(); noise.stop(ctx.currentTime+duration);
      noise.onended=()=>ctx.close();
    } catch(e) {}
  }
  window.addEventListener('pointerdown',playWind,{once:true});
  window.addEventListener('keydown',playWind,{once:true});
})();


/* ===== TOSHKENT VAQTI VA YANGI YIL HISOBLAGICHI ===== */
(function initNewYearClock(){
  const clockEl=document.getElementById('tashkentClock');
  const countdownEl=document.getElementById('newyearCountdown');
  if(!clockEl || !countdownEl) return;
  const zone='Asia/Tashkent';
  const clockFormatter=new Intl.DateTimeFormat('uz-UZ',{
    timeZone:zone,hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false
  });
  const dateFormatter=new Intl.DateTimeFormat('en-US',{
    timeZone:zone,year:'numeric',month:'numeric',day:'numeric'
  });
  function update(){
    const now=new Date();
    clockEl.textContent=clockFormatter.format(now);
    const parts=Object.fromEntries(dateFormatter.formatToParts(now).map(p=>[p.type,p.value]));
    const year=Number(parts.year);
    // Uzbekistan uses UTC+5 year-round; target is midnight at the start of Jan 1 in Tashkent.
    let target=Date.UTC(year+1,0,1,0,0,0)-5*60*60*1000;
    let diff=Math.max(0,target-now.getTime());
    const days=Math.floor(diff/86400000); diff%=86400000;
    const hours=Math.floor(diff/3600000); diff%=3600000;
    const minutes=Math.floor(diff/60000); diff%=60000;
    const seconds=Math.floor(diff/1000);
    countdownEl.textContent=`${days} kun ${String(hours).padStart(2,'0')} soat ${String(minutes).padStart(2,'0')} daqiqa ${String(seconds).padStart(2,'0')} soniya`;
  }
  update();
  setInterval(update,1000);
})();

const overlay = document.getElementById('overlay');
const modalTitle = document.getElementById('modalTitle');
const optBot = document.getElementById('optBot');
const optSite = document.getElementById('optSite');
const optClose = document.getElementById('optClose');
const payBox = document.getElementById('payBox');
const payPriceRow = document.getElementById('payPriceRow');
const payCardRow = document.getElementById('payCardRow');
const payPrice = document.getElementById('payPrice');
const payCard = document.getElementById('payCard');
const payHint = document.getElementById('payHint');
const optReceipt = document.getElementById('optReceipt');
const modalMedia = document.getElementById('modalMedia');
const modalDesc = document.getElementById('modalDesc');
const buttonsContainer = document.getElementById('buttons');
const mainTitleEl = document.getElementById('mainTitle');
const socialsTitleEl = document.getElementById('socialsTitle');
const socialYt1 = document.getElementById('socialYt1');
const socialYt2 = document.getElementById('socialYt2');
const socialTg = document.getElementById('socialTg');
const socialIg = document.getElementById('socialIg');
const socialYt1Icon = document.getElementById('socialYt1Icon');
const socialYt2Icon = document.getElementById('socialYt2Icon');
const socialTgIcon = document.getElementById('socialTgIcon');
const socialIgIcon = document.getElementById('socialIgIcon');
const DEFAULT_SOCIAL_ICON_HTML = {
  yt1: '<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#FF0000"/><path d="M20 16.5l13 7.5-13 7.5z" fill="#fff"/></svg>',
  yt2: '<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#FF0000"/><path d="M20 16.5l13 7.5-13 7.5z" fill="#fff"/></svg>',
  tg: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#29b6f6"/><path d="M35.5 13.5L9.8 23.6c-1.8.7-1.8 1.7-.3 2.2l6.6 2.1 2.6 7.9c.3.9.5 1.2 1 1.2.5 0 .7-.2 1-.5l3.6-3.5 6.9 5.1c1.3.7 2.2.3 2.5-1.2l4.6-21.7c.4-1.8-.7-2.6-2.4-1.7z" fill="#fff"/></svg>',
  ig: '<svg viewBox="0 0 48 48"><defs><linearGradient id="igGrad" x1="0" y1="48" x2="48" y2="0"><stop offset="0" stop-color="#feda75"/><stop offset="0.45" stop-color="#d62976"/><stop offset="1" stop-color="#4f5bd5"/></linearGradient></defs><rect width="48" height="48" rx="14" fill="url(#igGrad)"/><rect x="11" y="11" width="26" height="26" rx="8" fill="none" stroke="#fff" stroke-width="2.6"/><circle cx="24" cy="24" r="6.5" fill="none" stroke="#fff" stroke-width="2.6"/><circle cx="33.5" cy="14.5" r="1.8" fill="#fff"/></svg>'
};
function setSocialIcon(iconEl, defaultKey, imageUrl){
  if (!iconEl) return;
  if (imageUrl && imageUrl.trim()){
    iconEl.innerHTML = '';
    const img = document.createElement('img');
    img.src = imageUrl.trim();
    img.alt = '';
    iconEl.appendChild(img);
  } else {
    iconEl.innerHTML = DEFAULT_SOCIAL_ICON_HTML[defaultKey];
  }
}
const maintenanceOverlay = document.getElementById('maintenanceOverlay');
const maintenanceMsgEl = document.getElementById('maintenanceMsgText');
const modeToggleBtn = document.getElementById('modeToggleBtn');

/* ===== KUNDUZGI / TUNGI REJIM (har bir tashrif buyuruvchi uchun shaxsiy) ===== */
/* ===== 3 XIL MAVZU: QORA, OQ VA MOVIY ===== */
let themeMode = lsGet('themeMode', 'dark');
const themeModes = ['dark','light','blue'];
function applyColorScheme(){
  const darkBg=document.querySelector('.dark-bg');
  document.body.classList.remove('light-mode','blue-mode');
  if(themeMode==='light'){
    document.body.classList.add('light-mode');
    document.documentElement.style.background='#fff';
    document.body.style.background='#fff';
    if(darkBg)darkBg.style.background='#fff';
    if(modeToggleBtn)modeToggleBtn.textContent='☀️';
  }else if(themeMode==='blue'){
    document.documentElement.style.background='#071a35';
    document.body.style.background='#071a35';
    document.body.classList.add('blue-mode');
    if(darkBg)darkBg.style.background='linear-gradient(145deg,#06172e,#0b3765 55%,#082447)';
    if(modeToggleBtn)modeToggleBtn.textContent='❄️';
  }else{
    document.documentElement.style.background=currentTheme.bgColor||'#000';
    document.body.style.background=currentTheme.bgColor||'#000';
    if(darkBg)darkBg.style.background=currentTheme.bgColor||'#000';
    if(modeToggleBtn)modeToggleBtn.textContent='🌙';
  }
}
if(modeToggleBtn){
  modeToggleBtn.title='Mavzuni almashtirish: qora / oq / moviy';
  modeToggleBtn.addEventListener('click',()=>{
    const i=themeModes.indexOf(themeMode);
    themeMode=themeModes[(i+1)%themeModes.length];
    lsSet('themeMode',themeMode);
    applyColorScheme();
  });
}
const ownerCardEl=document.getElementById('ownerCard');
function toggleOwnerBadge(){
  if(!ownerCardEl)return;
  if(!ownerCardEl.classList.contains('expanded')){
    ownerCardEl.classList.add('expanded');
    ownerCardEl.setAttribute('aria-expanded','true');
    return;
  }
  window.open('https://t.me/dilmurod','_blank','noopener');
}
if(ownerCardEl){
  ownerCardEl.addEventListener('click',toggleOwnerBadge);
  ownerCardEl.addEventListener('keydown',(e)=>{
    if(e.key==='Enter'||e.key===' '){e.preventDefault();toggleOwnerBadge();}
  });
  document.addEventListener('click',(e)=>{
    if(!ownerCardEl.contains(e.target)&&ownerCardEl.classList.contains('expanded')){
      ownerCardEl.classList.remove('expanded');
      ownerCardEl.setAttribute('aria-expanded','false');
    }
  });
}

/* Bosilganda tovush chiqarish */
let audioCtx;
function playClickSound(){
  try{
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(700, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, audioCtx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.15);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.15);
  }catch(e){}
}
function launchClickSnow(x, y){
  const flakes = ['❄','❅','✦','❆'];
  for (let i = 0; i < 14; i++){
    const flake = document.createElement('span');
    flake.className = 'click-snow';
    flake.textContent = flakes[Math.floor(Math.random() * flakes.length)];
    flake.style.left = x + 'px';
    flake.style.top = y + 'px';
    flake.style.fontSize = (10 + Math.random() * 13) + 'px';
    const angle = Math.random() * Math.PI * 2;
    const distance = 35 + Math.random() * 75;
    flake.style.setProperty('--dx', Math.cos(angle) * distance + 'px');
    flake.style.setProperty('--dy', Math.sin(angle) * distance - 18 + 'px');
    document.body.appendChild(flake);
    flake.addEventListener('animationend', () => flake.remove(), {once:true});
  }
}
document.addEventListener('click', (e) => {
  const target = e.target.closest('button, a, .button-wrap, .vip-card, [role="button"]');
  if (target){
    playClickSound();
    const r = target.getBoundingClientRect();
    launchClickSnow(e.clientX || (r.left + r.width/2), e.clientY || (r.top + r.height/2));
  }
});

/* Tugma bosilganda yuklab olish modalini ochish + statistika +1 */
/* Ochiq oynadagi koʻrishlar soni (hamma uchun, real vaqtda yangilanadi) */
let openItemId = null;
let shownViews = 0;
function updateModalViews(){
  if (!openItemId) return;
  const el = document.getElementById('modalViews');
  const n = currentStats[openItemId] || 0;
  if (el && n >= shownViews){
    shownViews = n;
    el.textContent = '👁 ' + n.toLocaleString() + ' marta koʻrilgan';
  }
}

/* Video havolasini saytning oʻzida koʻrsatish uchun tayyorlash */
function buildVideoEl(url, format){
  url = (url || '').trim();
  if (!url) return null;
  const box = document.createElement('div');
  box.className = 'modal-video';
  let m;
  /* vertikal (Shorts) video: URL /shorts/ boʻlsa yoki admin "vertikal" tanlagan boʻlsa */
  if (format === 'v' || (format !== 'h' && /youtube\.com\/shorts\//.test(url))) box.classList.add('vertical');
  if ((m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{6,})/))){
    const f = document.createElement('iframe');
    f.src = 'https://www.youtube.com/embed/' + m[1] + '?rel=0&autoplay=1&playsinline=1';
    f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    box.appendChild(f);
  } else if ((m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/))){
    const f = document.createElement('iframe');
    f.src = 'https://player.vimeo.com/video/' + m[1] + '?autoplay=1';
    f.allow = 'autoplay; fullscreen; picture-in-picture';
    f.allowFullscreen = true;
    box.appendChild(f);
  } else {
    const v = document.createElement('video');
    v.src = url;
    v.controls = true;
    v.playsInline = true;
    v.preload = 'auto';
    v.autoplay = true;
    if (!format){
      v.addEventListener('loadedmetadata', () => {
        if (v.videoHeight > v.videoWidth) box.classList.add('vertical');
      });
    }
    box.appendChild(v);
    /* avval ovozli urinib koʻramiz, brauzer bloklasa ovozsiz boshlaymiz */
    const p = v.play();
    if (p && p.catch) p.catch(() => { v.muted = true; v.play().catch(() => {}); });
  }
  return box;
}

function buildImagesEl(text){
  const list = (text || '').split(/[\n,]+/).map(x => x.trim()).filter(Boolean);
  if (!list.length) return null;
  const strip = document.createElement('div');
  strip.className = 'modal-images';
  list.forEach(u => {
    const img = document.createElement('img');
    img.src = u;
    img.alt = '';
    img.loading = 'lazy';
    img.addEventListener('click', () => window.open(u, '_blank', 'noopener'));
    strip.appendChild(img);
  });
  return strip;
}

function closeDetail(){
  stopPayTimer();
  openItemId = null;
  overlay.classList.remove('active');
  modalMedia.innerHTML = '';   /* video/ovoz toʻxtashi uchun */
}

buttonsContainer.addEventListener('click', (e) => {
  const wrap = e.target.closest('.button-wrap');
  if (!wrap) return;
  const id = wrap.dataset.btnId;
  const item = currentButtons.find(b => b.id === id) || {};
  const name = item.name || wrap.dataset.name || '';
  const bot = item.bot || wrap.dataset.bot || '#';
  const site = item.site || wrap.dataset.site || '#';

  if (id) {
    if (firebaseReady) {
      statsDbRef.child(id).transaction(cur => (cur || 0) + 1);
    } else {
      const stats = lsGet('buttonStats', {});
      stats[id] = (stats[id] || 0) + 1;
      lsSet('buttonStats', stats);
      currentStats = stats;
    }
  }

  const paid = !!item.paid;
  modalTitle.textContent = name || 'Yuklab olish usulini tanlang';

  /* video + rasmlar + tavsif (tugmalar ustida) */
  modalMedia.innerHTML = '';
  const v = buildVideoEl(item.video, item.videoFormat || '');
  if (v) modalMedia.appendChild(v);
  openItemId = id;
  shownViews = (currentStats[id] || 0) + 1;   /* shu ochilish ham hisobda */
  const viewsEl = document.createElement('div');
  viewsEl.className = 'modal-views';
  viewsEl.id = 'modalViews';
  viewsEl.textContent = '👁 ' + shownViews.toLocaleString() + ' marta koʻrilgan';
  modalMedia.appendChild(viewsEl);
  const im = buildImagesEl(item.images);
  if (im) modalMedia.appendChild(im);
  if (item.desc && item.desc.trim()){
    modalDesc.textContent = item.desc;
    modalDesc.style.display = 'block';
  } else {
    modalDesc.style.display = 'none';
  }

  /* pastdagi tugmalar: yozuvi admin tanlaydi, havolasi boʻlmagani koʻrinmaydi */
  const hasLink = u => !!u && u !== '#';
  const botLabel = item.botLabel || (paid ? '🛒 Bot orqali sotib olish' : '🤖 Bot orqali yuklash');
  const siteLabel = item.siteLabel || (paid ? '🛒 Saytdan sotib olish' : '🌐 Saytdan yuklash');
  function setOpt(el, link, label, defClass){
    const show = hasLink(link);
    el.style.display = show ? '' : 'none';
    el.textContent = label;
    el.href = show ? link : '#';
    el.classList.remove('opt-bot', 'opt-site', 'opt-buy');
    el.classList.add(/sotib/i.test(label) ? 'opt-buy' : defClass);
  }
  setOpt(optBot, bot, botLabel, 'opt-bot');
  setOpt(optSite, site, siteLabel, 'opt-site');

  /* narx + karta (chek yuborish tugmasi tepasida) va chek yuborish tugmasi */
  const price = (item.price || '').trim();
  const receipt = (item.receipt || '').trim();
  const show = !!(paid || price || receipt);
  fillPayUI({ price, card: show ? paySettings.card : '', receipt, show, vip: false, channel: '' });

  overlay.classList.add('active');
  const mdl = overlay.querySelector('.modal');
  if (mdl) mdl.scrollTop = 0;
});

payCard.addEventListener('click', () => {
  const text = payCard.textContent.trim();
  if (!text) return;
  const done = () => { payHint.textContent = '✅ Karta raqami nusxalandi'; setTimeout(() => { payHint.textContent = 'Karta raqamini bossangiz, nusxalanadi'; }, 2000); };
  if (navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done).catch(() => {});
  } else {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch(e){}
    ta.remove();
  }
});

optClose.addEventListener('click', closeDetail);
overlay.addEventListener('click', (e) => {
  if (e.target === overlay) closeDetail();
});

/* ===== TUGMALAR ROʻYXATI ===== */
const DEFAULT_BUTTONS = [];
let currentButtons = [];
let currentStats = {};

let openingAnimationPlayed = false;
let openingSoundContext = null;
function playFireworkSound(){
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    openingSoundContext = openingSoundContext || new AudioCtx();
    const ctx = openingSoundContext;
    if (ctx.state === 'suspended') ctx.resume().catch(()=>{});
    if (ctx.state !== 'running') return;

    const now = ctx.currentTime;
    // Raketa uchishidagi qisqa shovqin.
    const whoosh = ctx.createBufferSource();
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 1.1), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i=0;i<data.length;i++) data[i] = (Math.random()*2-1) * (1-i/data.length);
    whoosh.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass'; filter.frequency.setValueAtTime(950,now);
    filter.frequency.exponentialRampToValueAtTime(180,now+1);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(.0001,now);
    gain.gain.exponentialRampToValueAtTime(.24,now+.12);
    gain.gain.exponentialRampToValueAtTime(.0001,now+1.05);
    whoosh.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
    whoosh.start(now); whoosh.stop(now+1.08);

    // Salют portlashi: past chastotali zarba va yorqin uchqun shovqini.
    const boom = ctx.createOscillator(), boomGain = ctx.createGain();
    boom.type='sine'; boom.frequency.setValueAtTime(105,now+1.15);
    boom.frequency.exponentialRampToValueAtTime(38,now+1.9);
    boomGain.gain.setValueAtTime(.0001,now+1.15);
    boomGain.gain.exponentialRampToValueAtTime(.42,now+1.2);
    boomGain.gain.exponentialRampToValueAtTime(.0001,now+2.05);
    boom.connect(boomGain); boomGain.connect(ctx.destination);
    boom.start(now+1.15); boom.stop(now+2.1);

    const sparkle = ctx.createBufferSource();
    const sb = ctx.createBuffer(1,Math.floor(ctx.sampleRate*1.8),ctx.sampleRate);
    const sd = sb.getChannelData(0);
    for(let i=0;i<sd.length;i++) sd[i]=(Math.random()*2-1)*Math.pow(1-i/sd.length,1.8);
    sparkle.buffer=sb;
    const hp=ctx.createBiquadFilter(); hp.type='highpass'; hp.frequency.value=1700;
    const sg=ctx.createGain(); sg.gain.setValueAtTime(.0001,now+1.18);
    sg.gain.exponentialRampToValueAtTime(.16,now+1.25);
    sg.gain.exponentialRampToValueAtTime(.0001,now+2.95);
    sparkle.connect(hp); hp.connect(sg); sg.connect(ctx.destination);
    sparkle.start(now+1.18); sparkle.stop(now+3);
  } catch(e) {}
}

function playOpeningButtonAnimation(){
  if (openingAnimationPlayed) return;
  const items = Array.from(buttonsContainer.querySelectorAll('.button-wrap'));
  if (!items.length) return;
  openingAnimationPlayed = true;

  const overlay = document.createElement('div');
  overlay.className = 'opening-firework-layer';
  overlay.setAttribute('aria-hidden','true');
  const rocket = document.createElement('div');
  rocket.className = 'opening-firework-rocket';
  rocket.innerHTML = '<svg class="firework-rocket-svg" viewBox="0 0 100 150" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="rocketBody" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".5" stop-color="#ff4f75"/><stop offset="1" stop-color="#a90042"/></linearGradient><linearGradient id="rocketFlame" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff7a8"/><stop offset="1" stop-color="#ff6a00"/></linearGradient></defs><path d="M50 5 C24 27 28 66 35 91 L65 91 C72 66 76 27 50 5Z" fill="url(#rocketBody)" stroke="#fff" stroke-width="3"/><circle cx="50" cy="48" r="10" fill="#65dfff" stroke="#fff" stroke-width="3"/><path d="M35 76 L12 100 L35 94Z M65 76 L88 100 L65 94Z" fill="#ffb52e" stroke="#fff" stroke-width="2"/><path d="M42 91 L50 143 L58 91Z" fill="url(#rocketFlame)"/><path d="M50 108 L46 139 L54 139Z" fill="#fff5a0"/></svg>';
  overlay.appendChild(rocket);
  document.body.appendChild(overlay);

  const centerX = window.innerWidth / 2;
  const centerY = Math.max(95, Math.min(window.innerHeight * .27, 210));
  const radius = Math.min(155, Math.max(75, window.innerWidth * .24));
  const totalDuration = 5900;

  // Ovoz brauzer ruxsat berganida avtomatik eshitiladi; ruxsat bo'lmasa,
  // foydalanuvchining birinchi tegishida audio kontekst ishga tushadi.
  playFireworkSound();
  let soundPending = !openingSoundContext || openingSoundContext.state !== 'running';
  const resumeSound = async () => {
    if (!soundPending) return;
    soundPending = false;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!openingSoundContext && AudioCtx) openingSoundContext = new AudioCtx();
      if (openingSoundContext && openingSoundContext.state === 'suspended') await openingSoundContext.resume();
      playFireworkSound();
    } catch(e) {}
  };
  document.addEventListener('pointerdown',resumeSound,{once:true,passive:true});
  document.addEventListener('keydown',resumeSound,{once:true});

  rocket.animate([
    {transform:'translate(-50%, 0) scale(.55) rotate(-45deg)',opacity:0},
    {offset:.12,transform:'translate(-50%, -18vh) scale(.75) rotate(-25deg)',opacity:1},
    {offset:.78,transform:'translate(-50%, -72vh) scale(1.05) rotate(-8deg)',opacity:1},
    {offset:.9,transform:'translate(-50%, -75vh) scale(1.3) rotate(0deg)',opacity:1},
    {offset:1,transform:'translate(-50%, -75vh) scale(2.8)',opacity:0}
  ],{duration:1650,easing:'cubic-bezier(.2,.8,.2,1)',fill:'forwards'});

  // Katta salют portlab, mayda uchqunlar aylana bo'ylab sochiladi.
  const colors=['#fff2a6','#ffcf5a','#ff668c','#72e7ff','#c89aff','#ffffff'];
  for(let i=0;i<42;i++){
    const spark=document.createElement('i');
    spark.className='opening-firework-spark';
    spark.style.setProperty('--spark-color',colors[i%colors.length]);
    const angle=(Math.PI*2*i)/42;
    const distance=45+Math.random()*Math.min(180,window.innerWidth*.28);
    spark.style.setProperty('--spark-x',(Math.cos(angle)*distance)+'px');
    spark.style.setProperty('--spark-y',(Math.sin(angle)*distance)+'px');
    spark.style.left='50%'; spark.style.top=centerY+'px';
    overlay.appendChild(spark);
    spark.animate([
      {transform:'translate(-50%,-50%) scale(.15)',opacity:0},
      {offset:.15,transform:'translate(-50%,-50%) scale(1.3)',opacity:1},
      {transform:`translate(calc(-50% + var(--spark-x)),calc(-50% + var(--spark-y))) scale(.05)`,opacity:0}
    ],{duration:1900+Math.random()*700,delay:1050,easing:'cubic-bezier(.12,.7,.2,1)',fill:'forwards'});
  }

  requestAnimationFrame(()=>{
    items.forEach((item,index)=>{
      const rect=item.getBoundingClientRect();
      const homeX=rect.left+rect.width/2, homeY=rect.top+rect.height/2;
      const dx=centerX-homeX, dy=centerY-homeY;
      const phase=(Math.PI*2*index)/items.length;
      const orbitFrames=[];
      orbitFrames.push({offset:0,transform:'translate(0,0) scale(0)',opacity:0});
      orbitFrames.push({offset:.23,transform:`translate(${dx+Math.cos(phase)*radius}px,${dy+Math.sin(phase)*radius}px) scale(.35) rotate(0deg)`,opacity:1});
      for(let step=1;step<=36;step++){
        const p=step/36, angle=phase+p*Math.PI*4;
        orbitFrames.push({
          offset:.23+p*.48,
          transform:`translate(${dx+Math.cos(angle)*radius}px,${dy+Math.sin(angle)*radius}px) scale(.72) rotate(${p*720}deg)`,
          opacity:1
        });
      }
      orbitFrames.push({offset:.78,transform:`translate(${dx}px,${dy}px) scale(.8) rotate(720deg)`,opacity:1});
      orbitFrames.push({offset:1,transform:'translate(0,0) scale(1) rotate(0deg)',opacity:1});
      const animation=item.animate(orbitFrames,{
        duration:totalDuration,
        delay:0,
        easing:'linear',
        fill:'both'
      });
      animation.onfinish=()=>{
        animation.cancel();
        item.style.opacity='';
        item.style.transform='';
        item.style.filter='';
      };
    });
  });

  setTimeout(()=>{overlay.classList.add('is-fading');setTimeout(()=>overlay.remove(),500);},totalDuration);
}

function renderAllButtons(list){
  currentButtons = Array.isArray(list) ? list : [];
  buttonsContainer.innerHTML = '';

  // Yaqinda admin qoʻshgan eng soʻnggi 3 ta tugma alohida NEW bo‘limida turadi.
  const newestButtons = currentButtons
    .filter(item => item && item.createdAt)
    .sort((a, b) => Number(b.createdAt) - Number(a.createdAt))
    .slice(0, 3);
  const newestIds = new Set(newestButtons.map(item => item.id));

  // Oxirgi 3 ta yangi tugma umumiy roʻyxatning boshida, odatiy tartibda turadi.
  const sortedButtons = [
    ...newestButtons,
    ...currentButtons.filter(data => !newestIds.has(data.id)).slice()
      .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0))
  ];

  const categories = {};
  const noCategory = [];
  sortedButtons.forEach(data => {
    if (data.category && data.category.trim()){
      (categories[data.category] = categories[data.category] || []).push(data);
    } else {
      noCategory.push(data);
    }
  });

  function buildButton(data){
    const wrap = document.createElement('div');
    wrap.className = 'button-wrap';
    wrap.dataset.name = data.name;
    wrap.dataset.bot = data.bot || '#';
    wrap.dataset.site = data.site || '#';
    wrap.dataset.btnId = data.id;

    const circle = document.createElement('div');
    circle.className = 'button-circle';
    if (newestIds.has(data.id)){
      const newBadge = document.createElement('span');
      newBadge.className = 'new-round-badge';
      newBadge.textContent = 'YANGI';
      wrap.appendChild(newBadge);
      wrap.classList.add('is-new-item');
    }
    if (data.image){
      circle.style.backgroundImage = `url('${data.image}')`;
    } else {
      circle.style.background = data.color || '#3742fa';
    }

    if (data.pinned){
      const pin = document.createElement('span');
      pin.className = 'pin-badge';
      pin.textContent = '📌';
      wrap.appendChild(pin);
    }

    if (data.paid){
      const paid = document.createElement('span');
      paid.className = 'paid-badge';
      paid.textContent = '💸';
      paid.title = 'Pullik dastur';
      wrap.appendChild(paid);
    }

    const label = document.createElement('div');
    label.className = 'button-name';
    label.textContent = data.name;

    wrap.appendChild(circle);
    wrap.appendChild(label);
    return wrap;
  }

  noCategory.forEach(data => buttonsContainer.appendChild(buildButton(data)));

  Object.keys(categories).forEach(cat => {
    const catTitle = document.createElement('div');
    catTitle.className = 'category-title';
    catTitle.textContent = cat;
    buttonsContainer.appendChild(catTitle);
    const catWrap = document.createElement('div');
    catWrap.className = 'category-group';
    categories[cat].forEach(data => catWrap.appendChild(buildButton(data)));
    buttonsContainer.appendChild(catWrap);
  });

  playOpeningButtonAnimation();
  if (adminFormBox.style.display === 'block') renderManageList();
}

function saveButtons(list){
  // Karta raqami faqat umumiy paySettings.card maydonida saqlanadi.
  const cleanList = (Array.isArray(list) ? list : []).map(({card, ...item}) => item);
  if (firebaseReady){
    dbRef.set(cleanList);
  } else {
    lsSet('buttonsData', cleanList);
    renderAllButtons(cleanList);
  }
}

function initButtons(){
  if (firebaseReady){
    dbRef.once('value').then(snap => {
      if (!snap.exists()) dbRef.set(DEFAULT_BUTTONS);
    });
    dbRef.on('value', snap => {
      const list = snap.val();
      if (Array.isArray(list) && list.some(item => item && Object.prototype.hasOwnProperty.call(item, 'card'))){
        saveButtons(list);
      } else {
        renderAllButtons(list);
      }
    });
    statsDbRef.on('value', snap => { currentStats = snap.val() || {}; updateModalViews(); if (adminFormBox.style.display === 'block') renderManageList(); });
  } else {
    const list = lsGet('buttonsData', DEFAULT_BUTTONS);
    const cleanList = (list && list.length ? list : DEFAULT_BUTTONS).map(({card, ...item}) => item);
    lsSet('buttonsData', cleanList);
    renderAllButtons(cleanList);
    currentStats = lsGet('buttonStats', {});
  }
}

/* ===== QOR EFFEKTI SOZLAMALARI ===== */
const DEFAULT_SNOW = { enabled: true, emoji: "❄️", density: 180 };
let currentSnow = DEFAULT_SNOW;
let snowIntervalId = null;

function createSnow(){
  const s=document.createElement("div");
  s.className="snow";
  s.innerHTML=currentSnow.emoji || "❄️";
  s.style.left=Math.random()*window.innerWidth+"px";
  s.style.fontSize=Math.random()*12+10+"px";
  s.style.animationDuration=Math.random()*5+5+"s";
  document.body.appendChild(s);
  setTimeout(()=>s.remove(),10000);
}

function applySnowSettings(settings){
  currentSnow = (settings && typeof settings === 'object') ? { ...DEFAULT_SNOW, ...settings } : { ...DEFAULT_SNOW };
  if (snowIntervalId) clearInterval(snowIntervalId);
  if (currentSnow.enabled){
    snowIntervalId = setInterval(createSnow, Number(currentSnow.density) || 180);
  }
  if (typeof snowEnabledInput !== 'undefined' && snowEnabledInput){
    snowEnabledInput.checked = !!currentSnow.enabled;
    snowEmojiInput.value = currentSnow.emoji;
    snowDensityInput.value = String(currentSnow.density);
  }
}

function saveSnowSettings(settings){
  if (firebaseReady){ snowDbRef.set(settings); }
  else { lsSet('snowSettings', settings); applySnowSettings(settings); }
}

function initSnowSettings(){
  if (firebaseReady){
    snowDbRef.once('value').then(snap => { if (!snap.exists()) snowDbRef.set(DEFAULT_SNOW); });
    snowDbRef.on('value', snap => applySnowSettings(snap.val()));
  } else {
    applySnowSettings(lsGet('snowSettings', DEFAULT_SNOW));
  }
}

/* ===== SAYT MATNLARI ===== */
const DEFAULT_TEXTS = { title: "Fayllar roʻyxati — kerakli boʻlimni tanlang", socialsTitle: "Bizni kuzatib boring", ownerText: "Web App Owner", ownerHtml: '<p>Web App Owner</p><p><a href="https://t.me/dilmurod" target="_blank" rel="noopener">@dilmurod</a></p>' };
let currentTexts = DEFAULT_TEXTS;

function applyTexts(t){
  currentTexts = (t && typeof t === 'object') ? { ...DEFAULT_TEXTS, ...t } : { ...DEFAULT_TEXTS };
  if (mainTitleEl) mainTitleEl.textContent = currentTexts.title;
  if (socialsTitleEl) socialsTitleEl.textContent = currentTexts.socialsTitle;
  const ownerHtml = currentTexts.ownerHtml || DEFAULT_TEXTS.ownerHtml;
  const ownerBody = document.getElementById('ownerAboutBody');
  if (ownerBody) ownerBody.innerHTML = sanitizeOwnerHtml(ownerHtml);
  const ownerEditor = document.getElementById('ownerHtmlInput');
  if (ownerEditor && document.activeElement !== ownerEditor) ownerEditor.value = ownerHtml;
  const ownerPreview = document.getElementById('ownerHtmlPreview');
  if (ownerPreview) ownerPreview.innerHTML = sanitizeOwnerHtml(ownerHtml);
  const ownerMarqueeText = document.querySelector('#ownerCard .owner-marquee span');
  if (ownerMarqueeText) { const ownerLabel = currentTexts.ownerText || DEFAULT_TEXTS.ownerText; ownerMarqueeText.textContent = ownerLabel + ' • @dilmurod • ' + ownerLabel + ' • @dilmurod'; }
  if (typeof siteTitleInput !== 'undefined' && siteTitleInput){
    siteTitleInput.value = currentTexts.title;
    socialsTitleInput.value = currentTexts.socialsTitle;
    const ownerTextInput = document.getElementById('ownerTextInput');
    if (ownerTextInput) ownerTextInput.value = currentTexts.ownerText || DEFAULT_TEXTS.ownerText;
  }
}
function saveTexts(t){
  if (firebaseReady){ textsDbRef.set(t); }
  else { lsSet('siteTexts', t); applyTexts(t); }
}
function initTexts(){
  if (firebaseReady){
    textsDbRef.once('value').then(snap => { if (!snap.exists()) textsDbRef.set(DEFAULT_TEXTS); });
    textsDbRef.on('value', snap => applyTexts(snap.val()));
  } else {
    applyTexts(lsGet('siteTexts', DEFAULT_TEXTS));
  }
}

/* ===== IJTIMOIY TARMOQ HAVOLALARI ===== */
const DEFAULT_SOCIALS = {
  yt1: "https://youtube.com/@Modderf",
  yt2: "https://youtube.com/@KingPubgLive",
  tg: "https://t.me/modderfff",
  ig: "https://instagram.com/Modderff",
  yt1Icon: "",
  yt2Icon: "",
  tgIcon: "",
  igIcon: ""
};
let currentSocials = DEFAULT_SOCIALS;

function applySocials(s){
  currentSocials = (s && typeof s === 'object') ? { ...DEFAULT_SOCIALS, ...s } : { ...DEFAULT_SOCIALS };
  const sl = u => (u && u.trim() && u.trim() !== '#') ? u.trim() : '';
  [[socialYt1, 'yt1'], [socialYt2, 'yt2'], [socialTg, 'tg'], [socialIg, 'ig']].forEach(([el, k]) => {
    if (!el) return;
    const link = sl(currentSocials[k]);
    el.style.display = link ? '' : 'none';
    el.href = link || '#';
  });
  const socialsBoxEl = document.getElementById('socialsBox');
  if (socialsBoxEl) socialsBoxEl.style.display = ['yt1','yt2','tg','ig'].some(k => sl(currentSocials[k])) ? '' : 'none';
  setSocialIcon(socialYt1Icon, 'yt1', currentSocials.yt1Icon);
  setSocialIcon(socialYt2Icon, 'yt2', currentSocials.yt2Icon);
  setSocialIcon(socialTgIcon, 'tg', currentSocials.tgIcon);
  setSocialIcon(socialIgIcon, 'ig', currentSocials.igIcon);
  if (typeof socialYt1Input !== 'undefined' && socialYt1Input){
    socialYt1Input.value = sl(currentSocials.yt1);
    socialYt2Input.value = sl(currentSocials.yt2);
    socialTgInput.value = sl(currentSocials.tg);
    socialIgInput.value = sl(currentSocials.ig);
    socialYt1IconInput.value = currentSocials.yt1Icon || '';
    socialYt2IconInput.value = currentSocials.yt2Icon || '';
    socialTgIconInput.value = currentSocials.tgIcon || '';
    socialIgIconInput.value = currentSocials.igIcon || '';
  }
}
function saveSocials(s){
  if (firebaseReady){ socialsDbRef.set(s); }
  else { lsSet('socialLinks', s); applySocials(s); }
}
function initSocials(){
  if (firebaseReady){
    socialsDbRef.once('value').then(snap => { if (!snap.exists()) socialsDbRef.set(DEFAULT_SOCIALS); });
    socialsDbRef.on('value', snap => applySocials(snap.val()));
  } else {
    applySocials(lsGet('socialLinks', DEFAULT_SOCIALS));
  }
}

/* ===== FON TEMASI ===== */
const DEFAULT_THEME = { bgColor: "#000000" };
let currentTheme = DEFAULT_THEME;
function applyTheme(t){
  currentTheme = (t && typeof t === 'object') ? { ...DEFAULT_THEME, ...t } : { ...DEFAULT_THEME };
  document.documentElement.style.setProperty('--bg-color', currentTheme.bgColor);
  applyColorScheme();
  if (typeof themeColorInput !== 'undefined' && themeColorInput){
    themeColorInput.value = currentTheme.bgColor;
  }
}
function saveTheme(t){
  if (firebaseReady){ themeDbRef.set(t); }
  else { lsSet('themeSettings', t); applyTheme(t); }
}
function initTheme(){
  if (firebaseReady){
    themeDbRef.once('value').then(snap => { if (!snap.exists()) themeDbRef.set(DEFAULT_THEME); });
    themeDbRef.on('value', snap => applyTheme(snap.val()));
  } else {
    applyTheme(lsGet('themeSettings', DEFAULT_THEME));
  }
}

/* ===== TEXNIK ISHLAR REJIMI ===== */
const DEFAULT_SITE_SETTINGS = { maintenance: { enabled: false, message: "Sayt texnik ishlar tufayli vaqtincha ishlamayapti. Tez orada qaytamiz." } };
let currentSiteSettings = DEFAULT_SITE_SETTINGS;
function applySiteSettings(s){
  const settings = (s && typeof s === 'object') ? s : DEFAULT_SITE_SETTINGS;
  currentSiteSettings = settings;
  const m = settings.maintenance || DEFAULT_SITE_SETTINGS.maintenance;
  if (maintenanceOverlay){
    maintenanceOverlay.style.display = m.enabled ? 'flex' : 'none';
    if (maintenanceMsgEl) maintenanceMsgEl.textContent = m.message || DEFAULT_SITE_SETTINGS.maintenance.message;
  }
  if (typeof maintenanceEnabledInput !== 'undefined' && maintenanceEnabledInput){
    maintenanceEnabledInput.checked = !!m.enabled;
    maintenanceMsgInput.value = m.message || '';
  }
}
function saveSiteSettings(s){
  if (firebaseReady){ siteSettingsDbRef.set(s); }
  else { lsSet('siteSettings', s); applySiteSettings(s); }
}
function initSiteSettings(){
  if (firebaseReady){
    siteSettingsDbRef.once('value').then(snap => { if (!snap.exists()) siteSettingsDbRef.set(DEFAULT_SITE_SETTINGS); });
    siteSettingsDbRef.on('value', snap => applySiteSettings(snap.val()));
  } else {
    applySiteSettings(lsGet('siteSettings', DEFAULT_SITE_SETTINGS));
  }
}

/* ===== ADMIN PAROLLARI (asosiy + faqat koʻrish) ===== */
function hashStr(str){
  let h = 5381;
  for (let i = 0; i < str.length; i++){
    h = ((h << 5) + h) + str.charCodeAt(i);
    h = h & h;
  }
  return (h >>> 0).toString(16);
}
const FALLBACK_ADMIN_HASH = hashStr("fff");
let currentAuth = { hash: FALLBACK_ADMIN_HASH, viewHash: null };

function initAuth(){
  if (firebaseReady){
    authDbRef.once('value').then(snap => {
      if (!snap.exists()) authDbRef.set({ hash: FALLBACK_ADMIN_HASH, viewHash: null });
    });
    authDbRef.on('value', snap => {
      const v = snap.val();
      currentAuth = v && v.hash ? v : { hash: FALLBACK_ADMIN_HASH, viewHash: (v && v.viewHash) || null };
    });
  } else {
    currentAuth = lsGet('adminAuth', { hash: FALLBACK_ADMIN_HASH, viewHash: null });
  }
}
function saveAuth(a){
  if (firebaseReady){ authDbRef.set(a); }
  else { lsSet('adminAuth', a); currentAuth = a; }
}

/* ===== ASOSIY ADMIN PANEL ===== */
const adminOverlay = document.getElementById('adminOverlay');
const adminLoginBox = document.getElementById('adminLoginBox');
const adminFormBox = document.getElementById('adminFormBox');
const adminPassInput = document.getElementById('adminPassInput');
const adminLoginBtn = document.getElementById('adminLoginBtn');
const adminCancelBtn = document.getElementById('adminCancelBtn');
const adminCloseBtn = document.getElementById('adminCloseBtn');
const newBtnName = document.getElementById('newBtnName');
const newBtnBot = document.getElementById('newBtnBot');
const newBtnSite = document.getElementById('newBtnSite');
const newBtnColor = document.getElementById('newBtnColor');
const newBtnImage = document.getElementById('newBtnImage');
const newBtnCategory = document.getElementById('newBtnCategory');
const newBtnPinned = document.getElementById('newBtnPinned');
const newBtnPaid = document.getElementById('newBtnPaid');
const adminModal = document.getElementById('adminModal');
const newBtnBotLabel = document.getElementById('newBtnBotLabel');
const newBtnSiteLabel = document.getElementById('newBtnSiteLabel');
const newBtnVideo = document.getElementById('newBtnVideo');
const newBtnVideoFormat = document.getElementById('newBtnVideoFormat');
const newBtnImages = document.getElementById('newBtnImages');
const newBtnDesc = document.getElementById('newBtnDesc');
const newBtnPrice = document.getElementById('newBtnPrice');
const newBtnReceipt = document.getElementById('newBtnReceipt');
const addBtnSubmit = document.getElementById('addBtnSubmit');
const cancelEditBtn = document.getElementById('cancelEditBtn');
const manageBtnList = document.getElementById('manageBtnList');
const firebaseStatusNote = document.getElementById('firebaseStatusNote');
const snowEnabledInput = document.getElementById('snowEnabledInput');
const snowEmojiInput = document.getElementById('snowEmojiInput');
const snowDensityInput = document.getElementById('snowDensityInput');
const saveSnowSettingsBtn = document.getElementById('saveSnowSettingsBtn');

const siteTitleInput = document.getElementById('siteTitleInput');
const socialsTitleInput = document.getElementById('socialsTitleInput');
const saveTextsBtn = document.getElementById('saveTextsBtn');

const socialYt1Input = document.getElementById('socialYt1Input');
const socialYt2Input = document.getElementById('socialYt2Input');
const socialTgInput = document.getElementById('socialTgInput');
const socialIgInput = document.getElementById('socialIgInput');
const socialYt1IconInput = document.getElementById('socialYt1IconInput');
const socialYt2IconInput = document.getElementById('socialYt2IconInput');
const socialTgIconInput = document.getElementById('socialTgIconInput');
const socialIgIconInput = document.getElementById('socialIgIconInput');
const saveSocialsBtn = document.getElementById('saveSocialsBtn');

const themeColorInput = document.getElementById('themeColorInput');
const saveThemeBtn = document.getElementById('saveThemeBtn');

const newPassInput = document.getElementById('newPassInput');
const newPassConfirm = document.getElementById('newPassConfirm');
const changePassBtn = document.getElementById('changePassBtn');
const newViewPassInput = document.getElementById('newViewPassInput');
const changeViewPassBtn = document.getElementById('changeViewPassBtn');

const exportBtn = document.getElementById('exportBtn');
const importFileInput = document.getElementById('importFileInput');
const importBtn = document.getElementById('importBtn');

const maintenanceEnabledInput = document.getElementById('maintenanceEnabledInput');
const maintenanceMsgInput = document.getElementById('maintenanceMsgInput');
const saveMaintenanceBtn = document.getElementById('saveMaintenanceBtn');

let editingId = null;
let isViewerMode = false;

function resetForm(){
  editingId = null;
  newBtnName.value = '';
  newBtnBot.value = '';
  newBtnSite.value = '';
  newBtnColor.value = '#3742fa';
  newBtnImage.value = '';
  newBtnCategory.value = '';
  newBtnBotLabel.value = '';
  newBtnSiteLabel.value = '';
  newBtnVideo.value = '';
  newBtnVideoFormat.value = '';
  newBtnImages.value = '';
  newBtnDesc.value = '';
  newBtnPrice.value = '';
  newBtnReceipt.value = '';
  if (newBtnPinned) newBtnPinned.checked = false;
  if (newBtnPaid) newBtnPaid.checked = false;
  addBtnSubmit.textContent = '➕ Tugma qoʻshish';
  if (cancelEditBtn) cancelEditBtn.style.display = 'none';
  if (typeof renderManageList === 'function' && adminFormBox.style.display === 'block') renderManageList();
}

function startEdit(item){
  editingId = item.id;
  newBtnName.value = item.name;
  newBtnBot.value = item.bot === '#' ? '' : item.bot;
  newBtnSite.value = item.site === '#' ? '' : item.site;
  newBtnColor.value = item.color || '#3742fa';
  newBtnImage.value = item.image || '';
  newBtnCategory.value = item.category || '';
  newBtnBotLabel.value = item.botLabel || '';
  newBtnSiteLabel.value = item.siteLabel || '';
  newBtnVideo.value = item.video || '';
  newBtnVideoFormat.value = item.videoFormat || '';
  newBtnImages.value = item.images || '';
  newBtnDesc.value = item.desc || '';
  newBtnPrice.value = item.price || '';
  newBtnReceipt.value = item.receipt || '';
  if (newBtnPinned) newBtnPinned.checked = !!item.pinned;
  if (newBtnPaid) newBtnPaid.checked = !!item.paid;
  addBtnSubmit.textContent = '✏️ Yangilash';
  if (cancelEditBtn) cancelEditBtn.style.display = 'block';
  renderManageList();
  newBtnName.scrollIntoView({behavior:'smooth', block:'center'});
}

function togglePaid(id){
  saveButtons(currentButtons.map(b => b.id === id ? { ...b, paid: !b.paid } : b));
}

function togglePin(id){
  saveButtons(currentButtons.map(b => b.id === id ? { ...b, pinned: !b.pinned } : b));
}

function moveItem(idx, dir){
  const newIdx = idx + dir;
  if (newIdx < 0 || newIdx >= currentButtons.length) return;
  const arr = currentButtons.slice();
  const tmp = arr[idx];
  arr[idx] = arr[newIdx];
  arr[newIdx] = tmp;
  saveButtons(arr);
}

function removeItem(id){
  saveButtons(currentButtons.filter(b => b.id !== id));
}

function renderManageList(){
  manageBtnList.innerHTML = '';
  if (!currentButtons.length){
    manageBtnList.innerHTML = '<p class="admin-note">Hozircha tugma yoʻq.</p>';
    return;
  }
  currentButtons.forEach((item, idx) => {
    const row = document.createElement('div');
    row.className = 'admin-list-row' + (item.id === editingId ? ' editing-row' : '');

    const label = document.createElement('span');
    const count = currentStats[item.id] || 0;
    label.textContent = (item.pinned ? '📌 ' : '') + (item.paid ? '💸 ' : '') + item.name + '  ·  👆 ' + count;
    row.appendChild(label);

    if (isViewerMode){
      manageBtnList.appendChild(row);
      return;
    }

    const controls = document.createElement('div');
    controls.className = 'admin-row-controls';

    const pinBtn = document.createElement('button');
    pinBtn.className = 'admin-move-btn';
    pinBtn.textContent = item.pinned ? '📌' : '📍';
    pinBtn.title = item.pinned ? 'Pindan olish' : 'Pin qilish (yuqoriga chiqarish)';
    pinBtn.addEventListener('click', () => togglePin(item.id));
    controls.appendChild(pinBtn);

    const paidBtn = document.createElement('button');
    paidBtn.className = 'admin-move-btn';
    paidBtn.textContent = item.paid ? '💸' : '💲';
    paidBtn.title = item.paid ? 'Pullik belgisini olib tashlash' : 'Pullik deb belgilash';
    paidBtn.addEventListener('click', () => togglePaid(item.id));
    controls.appendChild(paidBtn);

    const upBtn = document.createElement('button');
    upBtn.className = 'admin-move-btn';
    upBtn.textContent = '↑';
    upBtn.disabled = idx === 0;
    upBtn.addEventListener('click', () => moveItem(idx, -1));

    const downBtn = document.createElement('button');
    downBtn.className = 'admin-move-btn';
    downBtn.textContent = '↓';
    downBtn.disabled = idx === currentButtons.length - 1;
    downBtn.addEventListener('click', () => moveItem(idx, 1));

    const editBtn = document.createElement('button');
    editBtn.className = 'admin-move-btn';
    editBtn.textContent = '✏️';
    editBtn.addEventListener('click', () => startEdit(item));

    const delBtn = document.createElement('button');
    delBtn.className = 'admin-del-btn';
    delBtn.textContent = '🗑';
    delBtn.addEventListener('click', () => removeItem(item.id));

    controls.appendChild(upBtn);
    controls.appendChild(downBtn);
    controls.appendChild(editBtn);
    controls.appendChild(delBtn);
    row.appendChild(controls);
    manageBtnList.appendChild(row);
  });
}

function openAdmin(){
  adminOverlay.classList.add('active');
  adminLoginBox.style.display = 'block';
  adminFormBox.style.display = 'none';
  if (adminModal) adminModal.classList.remove('wide');
  adminPassInput.value = '';
  resetForm();
  if (firebaseStatusNote){
    firebaseStatusNote.textContent = firebaseReady
      ? 'Ulanish holati: Firebase orqali barcha tashrif buyuruvchilarga sinxronlanadi ✅'
      : 'Ulanish holati: Firebase sozlanmagan — oʻzgarishlar faqat shu brauzerda saqlanadi ⚠️';
  }
}
function closeAdmin(){ adminOverlay.classList.remove('active'); }

/* Yashirin kirish: klaviaturada "admin" soʻzini yozish */
let keyBuffer = '';
document.addEventListener('keydown', (e) => {
  if (e.key && e.key.length === 1){
    keyBuffer = (keyBuffer + e.key.toLowerCase()).slice(-5);
    if (keyBuffer === 'admin'){
      keyBuffer = '';
      openAdmin();
    }
  }
});

/* Yashirin kirish: ekranga uch barmoqda ketma-ket 10 marta urish */
let tripleTapCount = 0;
let tripleTapTimer = null;
document.addEventListener('touchstart', (e) => {
  if (e.touches && e.touches.length === 3){
    tripleTapCount++;
    if (tripleTapTimer) clearTimeout(tripleTapTimer);
    tripleTapTimer = setTimeout(() => { tripleTapCount = 0; }, 3000);
    if (tripleTapCount >= 10){
      tripleTapCount = 0;
      clearTimeout(tripleTapTimer);
      openAdmin();
    }
  }
}, { passive: true });

adminCancelBtn.addEventListener('click', closeAdmin);
adminCloseBtn.addEventListener('click', () => { resetForm(); closeAdmin(); });
adminOverlay.addEventListener('click', (e) => { if (e.target === adminOverlay) closeAdmin(); });

function setViewerUI(viewer){
  isViewerMode = viewer;
  document.querySelectorAll('.admin-only').forEach(el => {
    el.style.display = viewer ? 'none' : '';
  });
}

adminLoginBtn.addEventListener('click', () => {
  const entered = hashStr(adminPassInput.value);
  if (entered === currentAuth.hash){
    adminLoginBox.style.display = 'none';
    adminFormBox.style.display = 'block';
    if (adminModal) adminModal.classList.add('wide');
    setViewerUI(false);
    renderManageList();
    applySnowSettings(currentSnow);
    applyTexts(currentTexts);
    applySocials(currentSocials);
    applyTheme(currentTheme);
    applySiteSettings(currentSiteSettings);
  } else if (currentAuth.viewHash && entered === currentAuth.viewHash){
    adminLoginBox.style.display = 'none';
    adminFormBox.style.display = 'block';
    if (adminModal) adminModal.classList.add('wide');
    setViewerUI(true);
    renderManageList();
  } else {
    alert('Parol notoʻgʻri!');
  }
});

addBtnSubmit.addEventListener('click', () => {
  const name = newBtnName.value.trim();
  if (!name){ alert('Tugma nomini kiriting'); return; }
  const bot = newBtnBot.value.trim() || '#';
  const site = newBtnSite.value.trim() || '#';
  const color = newBtnColor.value;
  const image = newBtnImage.value.trim();
  const category = newBtnCategory.value.trim();
  const botLabel = newBtnBotLabel.value;
  const siteLabel = newBtnSiteLabel.value;
  const video = newBtnVideo.value.trim();
  const videoFormat = newBtnVideoFormat.value;
  const images = newBtnImages.value.trim();
  const desc = newBtnDesc.value.trim();
  const price = newBtnPrice.value.trim();
  const receipt = newBtnReceipt.value.trim();
  const pinned = newBtnPinned ? newBtnPinned.checked : false;
  const paid = newBtnPaid ? newBtnPaid.checked : false;

  if (editingId){
    saveButtons(currentButtons.map(b => b.id === editingId ? { ...b, name, bot, site, color, image, category, botLabel, siteLabel, video, videoFormat, images, desc, price, receipt, pinned, paid } : b));
  } else {
    const arr = currentButtons.slice();
    arr.push({ id: Date.now().toString(36), createdAt: Date.now(), name, bot, site, color, image, category, botLabel, siteLabel, video, videoFormat, images, desc, price, receipt, pinned, paid });
    saveButtons(arr);
  }
  resetForm();
});

if (cancelEditBtn) cancelEditBtn.addEventListener('click', resetForm);

saveSnowSettingsBtn.addEventListener('click', () => {
  const settings = {
    enabled: snowEnabledInput.checked,
    emoji: snowEmojiInput.value.trim() || '❄️',
    density: parseInt(snowDensityInput.value, 10) || 180
  };
  saveSnowSettings(settings);
  alert('Qor sozlamalari saqlandi ✅');
});

saveTextsBtn.addEventListener('click', () => {
  const t = {
    title: siteTitleInput.value.trim() || DEFAULT_TEXTS.title,
    socialsTitle: socialsTitleInput.value.trim() || DEFAULT_TEXTS.socialsTitle,
    ownerText: document.getElementById('ownerTextInput').value.trim() || DEFAULT_TEXTS.ownerText
  };
  saveTexts(t);
  alert('Matnlar saqlandi ✅');
});

saveSocialsBtn.addEventListener('click', () => {
  const s = {
    yt1: socialYt1Input.value.trim(),
    yt2: socialYt2Input.value.trim(),
    tg: socialTgInput.value.trim(),
    ig: socialIgInput.value.trim(),
    yt1Icon: socialYt1IconInput.value.trim(),
    yt2Icon: socialYt2IconInput.value.trim(),
    tgIcon: socialTgIconInput.value.trim(),
    igIcon: socialIgIconInput.value.trim()
  };
  saveSocials(s);
  alert('Ijtimoiy tarmoq havolalari saqlandi ✅');
});

saveThemeBtn.addEventListener('click', () => {
  saveTheme({ bgColor: themeColorInput.value });
  alert('Fon rangi saqlandi ✅');
});

changePassBtn.addEventListener('click', () => {
  const p1 = newPassInput.value;
  const p2 = newPassConfirm.value;
  if (!p1 || p1.length < 3){ alert('Parol kamida 3 ta belgidan iborat boʻlsin'); return; }
  if (p1 !== p2){ alert('Parollar mos emas'); return; }
  saveAuth({ ...currentAuth, hash: hashStr(p1) });
  newPassInput.value = '';
  newPassConfirm.value = '';
  alert('Asosiy admin parol yangilandi ✅');
});

changeViewPassBtn.addEventListener('click', () => {
  const p = newViewPassInput.value;
  if (!p || p.length < 3){ alert('Parol kamida 3 ta belgidan iborat boʻlsin'); return; }
  saveAuth({ ...currentAuth, viewHash: hashStr(p) });
  newViewPassInput.value = '';
  alert('Faqat koʻrish uchun parol oʻrnatildi ✅');
});

exportBtn.addEventListener('click', () => {
  const data = {
    buttons: currentButtons,
    texts: currentTexts,
    socials: currentSocials,
    theme: currentTheme,
    snow: currentSnow
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'zaxira.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});

importBtn.addEventListener('click', () => {
  const file = importFileInput.files && importFileInput.files[0];
  if (!file){ alert('Avval JSON faylni tanlang'); return; }
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (data.buttons) saveButtons(data.buttons);
      if (data.texts) saveTexts(data.texts);
      if (data.socials) saveSocials(data.socials);
      if (data.theme) saveTheme(data.theme);
      if (data.snow) saveSnowSettings(data.snow);
      alert('Zaxira muvaffaqiyatli tiklandi ✅');
    } catch(e){
      alert('Fayl notoʻgʻri formatda');
    }
  };
  reader.readAsText(file);
});

saveMaintenanceBtn.addEventListener('click', () => {
  const s = {
    maintenance: {
      enabled: maintenanceEnabledInput.checked,
      message: maintenanceMsgInput.value.trim() || DEFAULT_SITE_SETTINGS.maintenance.message
    }
  };
  saveSiteSettings(s);
  alert('Texnik ishlar rejimi saqlandi ✅');
});


/* ===== TOʻLOV SOZLAMALARI, TAYMER, NUSXALASH, VIP KANAL ===== */
const DEFAULT_RECEIPT_LINK = 'https://t.me/dilmurod';
const DEFAULT_PAY = {
  receiptLink: DEFAULT_RECEIPT_LINK,
  card: '',
  timerMin: 15,
  vip: { enabled: true, title: 'VIP KANAL', sub: 'Yopiq kanalga qoʻshilish uchun toʻlov qiling', logo: '', price: '', channel: '' }
};
let paySettings = DEFAULT_PAY;
let payDbRef = null;
if (firebaseReady) { try { payDbRef = firebase.database().ref('paySettings'); } catch(e){} }

const payTimerBox = document.getElementById('payTimer');
const payTimerLabel = document.getElementById('payTimerLabel');
const payTimerVal = document.getElementById('payTimerVal');
const payPriceHint = document.getElementById('payPriceHint');
const optPaidDone = document.getElementById('optPaidDone');
const optJoin = document.getElementById('optJoin');
const optRestart = document.getElementById('optRestart');
const vipNote = document.getElementById('vipNote');
const vipCardEl = document.getElementById('vipCard');
const vipLogoEl = document.getElementById('vipLogo');
const vipTitleEl = document.getElementById('vipTitle');
const vipSubEl = document.getElementById('vipSub');

const payReceiptLinkInput = document.getElementById('payReceiptLinkInput');
const payTimerMinInput = document.getElementById('payTimerMinInput');
const vipEnabledInput = document.getElementById('vipEnabledInput');
const vipTitleInput = document.getElementById('vipTitleInput');
const vipSubInput = document.getElementById('vipSubInput');
const vipLogoInput = document.getElementById('vipLogoInput');
const vipPriceInput = document.getElementById('vipPriceInput');
const payCardInput = document.getElementById('payCardInput');
const vipChannelInput = document.getElementById('vipChannelInput');
const savePaySettingsBtn = document.getElementById('savePaySettingsBtn');

const DEFAULT_VIP_LOGO_HTML = '<svg viewBox="0 0 48 48"><defs><linearGradient id="vipGrad" x1="0" y1="0" x2="48" y2="48"><stop offset="0" stop-color="#ffd86b"/><stop offset="1" stop-color="#e0911f"/></linearGradient></defs><circle cx="24" cy="24" r="24" fill="url(#vipGrad)"/><path d="M10 31l-2-14 8 6 8-10 8 10 8-6-2 14z" fill="#3a2500"/><rect x="11" y="33" width="26" height="3.5" rx="1.5" fill="#3a2500"/></svg>';

function isLink(u){ return !!u && u.trim() !== '' && u.trim() !== '#'; }
function mergePay(p){
  p = (p && typeof p === 'object') ? p : {};
  const v = (p.vip && typeof p.vip === 'object') ? p.vip : {};
  return {
    receiptLink: (p.receiptLink || '').trim() || DEFAULT_RECEIPT_LINK,
    card: (p.card || (p.vip && p.vip.card) || '').trim(),
    timerMin: Math.max(1, Number(p.timerMin) || DEFAULT_PAY.timerMin),
    vip: {
      enabled: v.enabled === undefined ? true : !!v.enabled,
      title: (v.title || '').trim() || DEFAULT_PAY.vip.title,
      sub: (v.sub === undefined || v.sub === null) ? DEFAULT_PAY.vip.sub : v.sub,
      logo: (v.logo || '').trim(),
      price: (v.price || '').trim(),
      channel: (v.channel || '').trim()
    }
  };
}

function fillLogo(el, url){
  el.innerHTML = '';
  if (url){
    const img = document.createElement('img');
    img.src = url; img.alt = '';
    img.onerror = () => { el.innerHTML = DEFAULT_VIP_LOGO_HTML; };
    el.appendChild(img);
  } else {
    el.innerHTML = DEFAULT_VIP_LOGO_HTML;
  }
}

/* --- Nusxalash (summa va karta alohida) --- */
function copyToClipboard(text, hintEl, okMsg, defMsg){
  if (!text) return;
  const done = () => {
    hintEl.textContent = okMsg;
    clearTimeout(hintEl._t);
    hintEl._t = setTimeout(() => { hintEl.textContent = defMsg; }, 2000);
  };
  if (navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done).catch(() => {});
  } else {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch(e){}
    ta.remove();
  }
}
payPrice.addEventListener('click', () => {
  const raw = payPrice.textContent.trim();
  const digits = raw.replace(/\D/g, '');
  copyToClipboard(digits || raw, payPriceHint, '✅ Summa nusxalandi', 'Summani bossangiz, nusxalanadi');
});

/* --- 15 daqiqalik taymer (daqiqa:soniya) --- */
let payTimerId = null, payEndAt = 0;
function fmtTime(ms){
  const s = Math.max(0, Math.ceil(ms / 1000));
  return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
}
function stopPayTimer(){
  if (payTimerId){ clearInterval(payTimerId); payTimerId = null; }
}
function setPayExpired(expired){
  payTimerBox.classList.toggle('expired', expired);
  payBox.classList.toggle('expired', expired);
  optReceipt.classList.toggle('disabled', expired);
  optJoin.classList.toggle('disabled', expired);
  optPaidDone.classList.toggle('disabled', expired);
  optRestart.style.display = expired ? '' : 'none';
  payTimerLabel.textContent = expired ? '⏰ Toʻlov vaqti tugadi' : '⏱ Toʻlov uchun qolgan vaqt';
}
function payTick(){
  const left = payEndAt - Date.now();
  payTimerVal.textContent = fmtTime(left);
  if (left <= 0){ stopPayTimer(); setPayExpired(true); }
}
function startPayTimer(){
  stopPayTimer();
  payEndAt = Date.now() + (Number(paySettings.timerMin) || 15) * 60000;
  payTimerBox.style.display = 'block';
  setPayExpired(false);
  payTick();
  payTimerId = setInterval(payTick, 250);
}
optRestart.addEventListener('click', startPayTimer);

/* --- Toʻlov oynasini toʻldirish (oddiy tugma va VIP uchun umumiy) --- */
let joinLink = '';
function fillPayUI(o){
  payPrice.textContent = o.price;
  payCard.textContent = o.card;
  payPriceRow.style.display = o.price ? '' : 'none';
  payPriceHint.style.display = o.price ? '' : 'none';
  payCardRow.style.display = o.card ? '' : 'none';
  payHint.style.display = o.card ? '' : 'none';
  payBox.style.display = (o.price || o.card) ? 'block' : 'none';

  const rl = isLink(o.receipt) ? o.receipt.trim() : paySettings.receiptLink;
  const showReceipt = o.show && isLink(rl);
  optReceipt.style.display = showReceipt ? '' : 'none';
  optReceipt.href = showReceipt ? rl : '#';

  joinLink = o.vip ? o.channel : '';
  optPaidDone.style.display = o.vip ? '' : 'none';
  optJoin.style.display = 'none';
  vipNote.style.display = 'none';

  if (o.show){ startPayTimer(); }
  else { stopPayTimer(); payTimerBox.style.display = 'none'; setPayExpired(false); optRestart.style.display = 'none'; }
}

/* --- "Toʻlov qildim" -> kanal havolasi --- */
optPaidDone.addEventListener('click', () => {
  optPaidDone.style.display = 'none';
  if (isLink(joinLink)){
    optJoin.href = joinLink;
    optJoin.style.display = '';
    vipNote.textContent = 'Chekni yuborishni unutmang — toʻlovingiz admin tomonidan tekshiriladi.';
  } else {
    vipNote.textContent = 'Chekni yuboring — admin tekshirib, kanalga qoʻshilish havolasini yuboradi.';
  }
  vipNote.style.display = 'block';
});

/* --- VIP kanal --- */
function openVip(){
  const v = paySettings.vip;
  openItemId = null;
  modalTitle.textContent = '👑 ' + v.title;
  modalMedia.innerHTML = '';
  const lg = document.createElement('div');
  lg.className = 'modal-vip-logo';
  fillLogo(lg, v.logo);
  modalMedia.appendChild(lg);
  if (v.sub && v.sub.trim()){
    modalDesc.textContent = v.sub;
    modalDesc.style.display = 'block';
  } else {
    modalDesc.style.display = 'none';
  }
  optBot.style.display = 'none';
  optSite.style.display = 'none';
  fillPayUI({ price: v.price, card: paySettings.card, receipt: '', show: true, vip: true, channel: v.channel });
  overlay.classList.add('active');
  const mdl = overlay.querySelector('.modal');
  if (mdl) mdl.scrollTop = 0;
}
function toggleVipBadge(){
  if (!vipCardEl.classList.contains('expanded')){
    vipCardEl.classList.add('expanded');
    vipCardEl.setAttribute('aria-expanded', 'true');
    return;
  }
  openVip();
}
vipCardEl.addEventListener('click', toggleVipBadge);
vipCardEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' '){
    e.preventDefault();
    toggleVipBadge();
  }
});
document.addEventListener('click', (e) => {
  if (!vipCardEl.contains(e.target) && vipCardEl.classList.contains('expanded')){
    vipCardEl.classList.remove('expanded');
    vipCardEl.setAttribute('aria-expanded', 'false');
  }
});

function applyPay(p){
  paySettings = mergePay(p);
  const v = paySettings.vip;
  vipCardEl.style.display = v.enabled ? '' : 'none';
  vipTitleEl.textContent = v.title;
  vipSubEl.textContent = v.sub || '';
  vipSubEl.style.display = (v.sub && v.sub.trim()) ? '' : 'none';
  fillLogo(vipLogoEl, v.logo);
  if (payReceiptLinkInput){
    payReceiptLinkInput.value = paySettings.receiptLink;
    payTimerMinInput.value = paySettings.timerMin;
    vipEnabledInput.checked = v.enabled;
    vipTitleInput.value = v.title;
    vipSubInput.value = v.sub || '';
    vipLogoInput.value = v.logo;
    vipPriceInput.value = v.price;
    payCardInput.value = paySettings.card;
    vipChannelInput.value = v.channel;
  }
}
function savePay(p){
  if (firebaseReady && payDbRef){ payDbRef.set(p); }
  else { lsSet('paySettings', p); applyPay(p); }
}
function initPay(){
  if (firebaseReady && payDbRef){
    payDbRef.once('value').then(snap => { if (!snap.exists()) payDbRef.set(DEFAULT_PAY); });
    payDbRef.on('value', snap => applyPay(snap.val()));
  } else {
    applyPay(lsGet('paySettings', DEFAULT_PAY));
  }
}
savePaySettingsBtn.addEventListener('click', () => {
  savePay({
    receiptLink: payReceiptLinkInput.value.trim() || DEFAULT_RECEIPT_LINK,
    card: payCardInput.value.trim(),
    timerMin: Math.max(1, parseInt(payTimerMinInput.value, 10) || 15),
    vip: {
      enabled: vipEnabledInput.checked,
      title: vipTitleInput.value.trim() || 'VIP KANAL',
      sub: vipSubInput.value.trim(),
      logo: vipLogoInput.value.trim(),
      price: vipPriceInput.value.trim(),
      channel: vipChannelInput.value.trim()
    }
  });
  alert('Toʻlov va VIP kanal sozlamalari saqlandi ✅');
});

initAuth();

function sanitizeOwnerHtml(raw){
 const source=String(raw||'').split('\\n').join('<br>').split('\\r').join('').split('\n').join('<br>');
 const doc=new DOMParser().parseFromString(source,'text/html');
 const allowed=new Set(['P','BR','B','STRONG','I','EM','U','H2','H3','H4','UL','OL','LI','A','BLOCKQUOTE','DIV','SPAN','HR']);
 const clean=node=>{[...node.childNodes].forEach(child=>{
  if(child.nodeType===3)return;
  if(child.nodeType!==1){child.remove();return;}
  if(!allowed.has(child.tagName)){child.replaceWith(...child.childNodes);return;}
  const href=child.tagName==='A'?(child.getAttribute('href')||''):'';
  [...child.attributes].forEach(a=>child.removeAttribute(a.name));
  if(child.tagName==='A'&&(href.startsWith('https://')||href.startsWith('mailto:')||href.startsWith('tel:'))){child.setAttribute('href',href);child.setAttribute('target','_blank');child.setAttribute('rel','noopener noreferrer');}
  clean(child);
 });};
 clean(doc.body);return doc.body.innerHTML;
}
const ownerHtmlInput=document.getElementById('ownerHtmlInput'),ownerHtmlPreview=document.getElementById('ownerHtmlPreview'),saveOwnerHtmlBtn=document.getElementById('saveOwnerHtmlBtn');
if(ownerHtmlInput&&ownerHtmlPreview)ownerHtmlInput.addEventListener('input',()=>ownerHtmlPreview.innerHTML=sanitizeOwnerHtml(ownerHtmlInput.value));
if(saveOwnerHtmlBtn)saveOwnerHtmlBtn.addEventListener('click',()=>{saveTexts({...currentTexts,ownerHtml:ownerHtmlInput.value});alert('Bot haqida maʼlumot saqlandi ✅');});

function initVisitorTracking(){
 const onlineEl=document.getElementById('onlineCount'),visitEl=document.getElementById('visitCount'),devicesEl=document.getElementById('onlineDevices'),adminEl=document.getElementById('adminVisitorStats');
 const ua=navigator.userAgent||'',kind=/tablet|ipad/i.test(ua)?'Planshet':(/mobi|android|iphone/i.test(ua)?'Telefon':'Kompyuter');
 const browser=/Edg\//.test(ua)?'Edge':/Firefox\//.test(ua)?'Firefox':/Chrome\//.test(ua)?'Chrome':/Safari\//.test(ua)?'Safari':'Brauzer';
 let model='Model aniqlanmadi';
 if(navigator.userAgentData&&navigator.userAgentData.getHighEntropyValues){
  navigator.userAgentData.getHighEntropyValues(['model','platform']).then(info=>{
   model=info.model||info.platform||model;
   const sidNow=sessionStorage.getItem('modderVisitorSession');
   if(firebaseReady&&sidNow)firebase.database().ref('onlineVisitors/'+sidNow+'/model').set(model);
  }).catch(()=>{});
 }else{const match=ua.match(/;\\s*([^;)]+)\\s*Build\\//i);if(match)model=match[1].trim();}
 let sid=sessionStorage.getItem('modderVisitorSession');if(!sid){sid=(crypto.randomUUID?crypto.randomUUID():'v'+Date.now()+Math.random().toString(36).slice(2));sessionStorage.setItem('modderVisitorSession',sid);}
 if(firebaseReady){
  const root=firebase.database(),presence=root.ref('onlineVisitors'),mine=presence.child(sid),total=root.ref('visitorStats/total');
  mine.set({kind,browser,device:kind+' · '+browser+' · '+model,model,seenAt:firebase.database.ServerValue.TIMESTAMP});mine.onDisconnect().remove();
  if(!sessionStorage.getItem('modderVisitCounted')){total.transaction(v=>(Number(v)||0)+1);sessionStorage.setItem('modderVisitCounted','1');}
  total.on('value',s=>{if(visitEl)visitEl.textContent=(Number(s.val())||0).toLocaleString();});
  presence.on('value',s=>{const arr=[];s.forEach(c=>arr.push(c.val()||{}));if(onlineEl)onlineEl.textContent=arr.length;const c={Telefon:0,Planshet:0,Kompyuter:0};arr.forEach(v=>{if(c[v.kind]!==undefined)c[v.kind]++;});const summary='📱 Telefon '+c.Telefon+' · 📲 Planshet '+c.Planshet+' · 💻 Kompyuter '+c.Kompyuter;if(devicesEl)devicesEl.textContent=summary;if(adminEl)adminEl.innerHTML='<b>Hozir onlayn: '+arr.length+'</b><br>'+summary+'<br>'+arr.map(v=>'• '+String(v.device||'Qurilma')).join('<br>');});
 }else{if(onlineEl)onlineEl.textContent='—';if(devicesEl)devicesEl.textContent='Firebase ulanmagan';if(visitEl)visitEl.textContent='—';}
}
initVisitorTracking();



initButtons();
initSnowSettings();
initTexts();
initSocials();
initTheme();
initSiteSettings();
initPay();


(function(){
  const btn=document.getElementById('apkHelpBtn');
  const overlay=document.getElementById('apkVideoOverlay');
  const frame=document.getElementById('apkVideoFrame');
  const close=document.getElementById('apkVideoClose');
  if(!btn||!overlay||!frame||!close)return;

  let peekTimer;
  function peek(){
    btn.classList.add('is-peeking');
    clearTimeout(peekTimer);
    peekTimer=setTimeout(()=>btn.classList.remove('is-peeking'),2600);
  }
  peek();
  setInterval(()=>{ if(!overlay.classList.contains('open')) peek(); },9000);

  function openVideo(){
    clearTimeout(peekTimer);
    btn.classList.remove('is-peeking');
    frame.src='https://www.youtube-nocookie.com/embed/a782ZM6fJI8?autoplay=1&mute=1&playsinline=1&rel=0';
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden','false');
    document.body.style.overflow='hidden';
  }
  function closeVideo(){
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden','true');
    frame.src='about:blank';
    document.body.style.overflow='';
  }
  btn.addEventListener('click',openVideo);
  close.addEventListener('click',closeVideo);
  overlay.addEventListener('click',e=>{if(e.target===overlay)closeVideo();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&overlay.classList.contains('open'))closeVideo();});
})();


(function(){
 const b=document.getElementById('ownerMenuBtn'),m=document.getElementById('ownerMenuPanel'),a=document.getElementById('ownerAboutBtn'),o=document.getElementById('ownerAboutOverlay'),x=document.getElementById('ownerAboutClose');
 if(!b||!m||!a||!o||!x)return;
 function cm(){m.classList.remove('open');b.setAttribute('aria-expanded','false')}
 b.addEventListener('click',e=>{e.stopPropagation();const v=m.classList.toggle('open');b.setAttribute('aria-expanded',String(v))});
 a.addEventListener('click',()=>{cm();o.classList.add('open');o.setAttribute('aria-hidden','false')});
 function co(){o.classList.remove('open');o.setAttribute('aria-hidden','true')}
 x.addEventListener('click',co);o.addEventListener('click',e=>{if(e.target===o)co()});
 document.addEventListener('click',e=>{if(!e.target.closest('.owner-menu-wrap'))cm()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){cm();co()}});
})();
