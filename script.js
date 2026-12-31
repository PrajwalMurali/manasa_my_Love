/* ==========================================================
   Happy New Year 2027 — Interactive Love Website for Manasa
   Pure HTML + CSS + JavaScript + AJAX (fetch memories.json)
   ========================================================== */

const FALLBACK_DATA = {
  subtitle: "Every moment, every heartbeat, every frame — yours forever",
  targetDate: "2027-01-01T00:00:00+05:30",
  heroImage: "my love manasa/IMG-20261223-WA0086.jpg",
  story: [
    {
      id: "july12",
      date: "12th July",
      tag: "The First Sparkle",
      title: "When You Messaged Me First",
      text: "12th July — when you messaged me for the first time, I knew some new sparkle would come into my life soon, Manasa. Every time I texted you, I was already in love. I really don't know what that beautiful connection with you is — it's universal, I know.",
      image: "my love manasa/IMG-20260719-WA0017.jpg"
    },
    {
      id: "calm",
      date: "Always",
      tag: "My Baby Girl",
      title: "Your Touch & Your Voice",
      text: "Your one touch makes me so calm, and your voice — I love it so much. I might be angry for my own reasons, but you are always a baby girl in my eyes, Manasa. \"I love you so much.\"",
      image: "my love manasa/IMG-20260804-WA0028.jpg"
    },
    {
      id: "oct2",
      date: "2nd October",
      tag: "Neelsandra",
      title: "The First Time I Saw You There",
      text: "2nd October — I saw you there in Neelsandra for the first time. I didn't know what I was literally feeling — was it love, or was it my inner scaredness? I loved you throughout my heart every single time, Manasa.",
      image: "my love manasa/IMG_20261014_132427.jpg"
    },
    {
      id: "sorry",
      date: "From My Heart",
      tag: "My Honest Sorry",
      title: "I Am Sorry, Manasa",
      text: "I may have told no to your love — it was my bad, I never meant to hurt you, and I am truly sorry. I believe you will always remember how true I was to myself. Every time I remember saying no to your love, I ask you sorry. I am very sorry, Manasa.",
      image: "my love manasa/IMG-20260913-WA0026.jpg"
    },
    {
      id: "movie",
      date: "22nd",
      tag: "Movie Date",
      title: "Our Sweetly Awkward Date",
      text: "22nd — we both went on a movie date, one of the most awkward dates in our lifetime... and yet one of my absolute favorite memories because it was with you.",
      image: "my love manasa/IMG-20261022-WA0016 (1).jpg"
    },
    {
      id: "dec12",
      date: "12th December",
      tag: "Padayappa",
      title: "Closer Than Ever",
      text: "12th December — Padayappa. Those were the days we both became much closer to each other, falling even more in love with each other's voice.",
      image: "my love manasa/IMG_20261204_202215.jpg"
    },
    {
      id: "exam",
      date: "Exam Day",
      tag: "R Programming",
      title: "I Loved You All Over Again",
      text: "It was the day of the exam. You taught me R programming even though you had your periods. That care and strength made me fall for you so deeply, Manasa — I loved you all over again.",
      image: "my love manasa/IMG_20261123_173024.jpg"
    },
    {
      id: "hands",
      date: "INDIA4 IAS",
      tag: "30 Seconds of Heaven",
      title: "Waiting All Day for Your Hand",
      text: "It was your hands that made me fall in love every time I ran for you to INDIA4 IAS. You used to hold my hand for exactly 30 seconds — and I used to wait the whole day just for that moment, Manasa.",
      image: "my love manasa/IMG_20261221_201659.jpg"
    }
  ],
  quotes: [
    "In a year full of changing days, you were my favorite constant — every laugh, every text, every quiet second beside you.",
    "We didn't just collect photos this year; we collected heartbeats, calm voices, and tiny miracles called 'us'.",
    "Some years pass quickly, but 2026 gave me memories with you that I want to carry into every lifetime.",
    "Happiness stopped being a place for me the moment it started sounding like your voice and feeling like your hand in mine.",
    "Every awkward moment, every late reply, every 30-second hold — I would relive every single piece of this year just to love you again.",
    "You turned ordinary college days into stories my heart will smile about forever."
  ],
  photos: [
    { src: "my love manasa/IMG-20261223-WA0086.jpg", caption: "My favorite smile in the whole universe", category: "favorites" },
    { src: "my love manasa/IMG-20261223-WA0074.jpg", caption: "Every frame glows brighter with you", category: "favorites" },
    { src: "my love manasa/IMG-20261223-WA0099.jpg", caption: "Our little forever in one photo", category: "favorites" },
    { src: "my love manasa/IMG-20261223-WA0041.jpg", caption: "Pure peace, pure love", category: "favorites" },
    { src: "my love manasa/IMG-20261223-WA0012.jpg", caption: "Always my baby girl, Manasa", category: "sweet" },
    { src: "my love manasa/IMG-20261223-WA0101.jpg", caption: "Golden moments I never want to forget", category: "sweet" },
    { src: "my love manasa/3.jpg", caption: "A love that feels universal", category: "favorites" },
    { src: "my love manasa/file_0000000017e08211a91068d68f1871db.png", caption: "Our magic captured forever", category: "favorites" },
    { src: "my love manasa/IMG-20260215-WA0009.jpg", caption: "Before July even knew what was coming", category: "memories" },
    { src: "my love manasa/IMG-20260705-WA0006.jpg", caption: "July sparkle in the air", category: "memories" },
    { src: "my love manasa/IMG-20260719-WA0017.jpg", caption: "Right after 12th July changed everything", category: "memories" },
    { src: "my love manasa/IMG-20260804-WA0028.jpg", caption: "Already falling deeper in August", category: "sweet" },
    { src: "my love manasa/IMG-20260820-WA0007.jpg", caption: "My calm in the middle of chaos", category: "sweet" },
    { src: "my love manasa/IMG-20260913-WA0026.jpg", caption: "True to my heart, always yours", category: "memories" },
    { src: "my love manasa/IMG-20260925-WA0012.jpg", caption: "Every notification from you lit up my day", category: "sweet" },
    { src: "my love manasa/IMG-20261022-WA0016 (1).jpg", caption: "22nd — our awkward, unforgettable movie date", category: "dates" },
    { src: "my love manasa/IMG-20261022-WA0022.jpg", caption: "Still smiling about that movie date", category: "dates" },
    { src: "my love manasa/IMG-20261027-WA0009.jpg", caption: "October warmth with you", category: "dates" },
    { src: "my love manasa/IMG-20261027-WA0011.jpg", caption: "Late-night thoughts of your voice", category: "sweet" },
    { src: "my love manasa/IMG_20250816_205212.jpg", caption: "Timeless memories woven together", category: "memories" },
    { src: "my love manasa/IMG_20251022_165035.jpg", caption: "Quiet moments that stayed loud in my heart", category: "memories" },
    { src: "my love manasa/IMG_20251023_085233.jpg", caption: "Morning light and sweet thoughts", category: "sweet" },
    { src: "my love manasa/IMG_20251127_202445_511.jpg", caption: "Every chapter led me to you", category: "memories" },
    { src: "my love manasa/IMG_20260110_171444.jpg", caption: "Looking back at where this year began", category: "memories" },
    { src: "my love manasa/IMG_20260620_180617.jpg", caption: "Golden hour before our story began", category: "memories" },
    { src: "my love manasa/IMG_20260620_180742.jpg", caption: "Soft skies, big dreams", category: "memories" },
    { src: "my love manasa/IMG_20260620_180747.jpg", caption: "Counting down to brighter days", category: "memories" },
    { src: "my love manasa/IMG_20260620_180751.jpg", caption: "Just wait till you meet the rest of the year", category: "memories" },
    { src: "my love manasa/IMG_20261014_132427.jpg", caption: "October days & Neelsandra memories", category: "dates" },
    { src: "my love manasa/IMG_20261026_140722.jpg", caption: "Every smile worth running across town for", category: "dates" },
    { src: "my love manasa/IMG_20261123_173024.jpg", caption: "You taught me more than just R programming", category: "dates" },
    { src: "my love manasa/IMG_20261204_202215.jpg", caption: "Closer every single day in December", category: "dates" },
    { src: "my love manasa/IMG_20261221_201659.jpg", caption: "30 seconds of holding your hand = forever", category: "favorites" }
  ],
  letter: {
    greeting: "My Dearest Manasa,",
    paragraphs: [
      "I know we have made a lot of memories this year — the first sparkle on 12th July, seeing you in Neelsandra on 2nd October, our awkward movie date on the 22nd, Padayappa on 12th December, you teaching me R programming even when you were hurting, and those priceless 30 seconds holding your hand at INDIA4 IAS.",
      "I am deeply sorry for the moment I ever said no to your love. You never deserved that hurt, and I will never stop being grateful for how patient, pure, and loving your heart has been with me.",
      "You are my calm, my favorite voice, my baby girl, and the most beautiful part of my 2026. Every single frame on this page is proof of how much my heart belongs to you.",
      "I wish you a Happy New Year 2027! Let's move on with the same love and caring through all our coming years."
    ],
    signoff: "Forever yours, with all my heart,",
    signature: "Prajwal"
  },
  lanternWishes: [
    "More 30-second hand holds that turn into hours",
    "Less awkward movie dates, just as much laughter",
    "Hearing your voice every single day of 2027",
    "Standing by you through every high & low",
    "Loving you softer, deeper, and louder",
    "A lifetime of New Years together"
  ]
};

let appData = FALLBACK_DATA;
let visiblePhotos = [];
let currentLightboxIndex = 0;
let quoteIndex = 0;
let midnightCelebrated = false;

const encodePath = (p) => p.split("/").map(encodeURIComponent).join("/");

// ==========================================
// 1. AJAX Load Data from memories.json
// ==========================================
async function loadMemories() {
  try {
    const res = await fetch("data/memories.json", { cache: "no-store" });
    if (!res.ok) throw new Error("Failed to load memories.json");
    appData = await res.json();
  } catch (err) {
    // Graceful fallback when opened directly via file://
    appData = FALLBACK_DATA;
  }
  renderAll();
}

function renderAll() {
  const heroBg = document.getElementById("hero-bg-img");
  if (heroBg && appData.heroImage) heroBg.src = encodePath(appData.heroImage);
  const sub = document.getElementById("hero-subtitle");
  if (sub && appData.subtitle) sub.textContent = appData.subtitle;

  renderMarquee();
  renderTimeline();
  renderQuotes();
  renderGallery("all");
  renderLanterns();
  renderLetter();
  startCountdown();
  observeReveals();
}

// ==========================================
// 2. Entry Curtain
// ==========================================
function initCurtain() {
  const curtain = document.getElementById("entry-curtain");
  const openBtn = document.getElementById("open-surprise-btn");
  if (!curtain || !openBtn) return;

  openBtn.addEventListener("click", (e) => {
    curtain.classList.add("is-open");
    spawnHeartBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 26);
    launchFireworksWave(4);
    tryPlayMusic();
  });
}

// ==========================================
// 3. Canvas Stars & Fireworks
// ==========================================
const skyCanvas = document.getElementById("sky-canvas");
const ctx = skyCanvas.getContext("2d");
let stars = [];
let particles = [];

function resizeCanvas() {
  skyCanvas.width = window.innerWidth;
  skyCanvas.height = window.innerHeight;
  stars = Array.from({ length: Math.min(130, Math.floor(window.innerWidth / 10)) }, () => ({
    x: Math.random() * skyCanvas.width,
    y: Math.random() * skyCanvas.height,
    r: Math.random() * 1.7 + 0.4,
    phase: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.02 + 0.008
  }));
}

function createFirework(x, y) {
  const colors = ["#ff5c8a", "#ff9eb8", "#f6c978", "#ffe6b8", "#e0aaff", "#ffffff"];
  const count = 34;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.25;
    const speed = Math.random() * 3.8 + 1.4;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: Math.random() * 0.015 + 0.011,
      size: Math.random() * 2.6 + 1.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}

function launchFireworksWave(count = 5) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const x = Math.random() * skyCanvas.width * 0.8 + skyCanvas.width * 0.1;
      const y = Math.random() * skyCanvas.height * 0.45 + skyCanvas.height * 0.08;
      createFirework(x, y);
    }, i * 320);
  }
}

function animateSky() {
  ctx.clearRect(0, 0, skyCanvas.width, skyCanvas.height);

  // Twinkling stars
  for (const s of stars) {
    s.phase += s.speed;
    const alpha = 0.28 + 0.55 * (0.5 + 0.5 * Math.sin(s.phase));
    ctx.fillStyle = `rgba(255, 240, 246, ${alpha})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Firework sparks
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.04;
    p.alpha -= p.decay;
    if (p.alpha <= 0) {
      particles.splice(i, 1);
      continue;
    }
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(animateSky);
}

// ==========================================
// 4. LOTS of Hearts: Ambient + Mouse Trail + Click Bursts
// ==========================================
const HEART_SYMBOLS = ["❤", "💖", "💕", "💗", "💓", "💘", "💝", "♥"];
const HEART_COLORS = ["#ff4d79", "#ff7aa2", "#ffb3c6", "#f6c978", "#ff8fab", "#f472b6"];
const ambientContainer = document.getElementById("ambient-hearts");
const cursorContainer = document.getElementById("cursor-hearts");

function spawnAmbientHeart() {
  if (!ambientContainer || document.hidden) return;
  const el = document.createElement("span");
  el.className = "ambient-heart";
  el.textContent = HEART_SYMBOLS[Math.floor(Math.random() * HEART_SYMBOLS.length)];
  const size = Math.random() * 18 + 12;
  el.style.left = `${Math.random() * 100}%`;
  el.style.fontSize = `${size}px`;
  el.style.color = HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)];
  el.style.setProperty("--drift", `${(Math.random() - 0.5) * 110}px`);
  const duration = Math.random() * 7 + 8;
  el.style.animationDuration = `${duration}s`;
  ambientContainer.appendChild(el);
  setTimeout(() => el.remove(), duration * 1000);
}

function spawnCursorHeart(x, y, burst = false) {
  const el = document.createElement("span");
  el.className = "cursor-heart";
  el.textContent = HEART_SYMBOLS[Math.floor(Math.random() * HEART_SYMBOLS.length)];
  const size = burst ? Math.random() * 18 + 14 : Math.random() * 12 + 11;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.style.fontSize = `${size}px`;
  el.style.color = HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)];
  el.style.setProperty("--dx", `${(Math.random() - 0.5) * (burst ? 140 : 48)}px`);
  el.style.setProperty("--rot", `${(Math.random() - 0.5) * 44}deg`);
  cursorContainer.appendChild(el);
  setTimeout(() => el.remove(), 1100);
}

function spawnHeartBurst(x, y, amount = 16) {
  for (let i = 0; i < amount; i++) {
    setTimeout(() => spawnCursorHeart(x + (Math.random() - 0.5) * 24, y + (Math.random() - 0.5) * 24, true), i * 18);
  }
}

let lastTrailTime = 0;
function initHeartInteractions() {
  // Spawn initial ambient hearts immediately
  for (let i = 0; i < 12; i++) {
    setTimeout(spawnAmbientHeart, i * 260);
  }
  setInterval(spawnAmbientHeart, 520);

  window.addEventListener("pointermove", (e) => {
    const now = performance.now();
    if (now - lastTrailTime < 42) return;
    lastTrailTime = now;
    spawnCursorHeart(e.clientX, e.clientY, false);
  });

  window.addEventListener("click", (e) => {
    if (e.target.closest("input")) return;
    spawnHeartBurst(e.clientX, e.clientY, 8);
  });
}

// ==========================================
// 5. Countdown to 2027
// ==========================================
function startCountdown() {
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-mins");
  const secsEl = document.getElementById("cd-secs");
  const banner = document.getElementById("midnight-banner");
  const label = document.getElementById("countdown-label");
  const grid = document.getElementById("countdown-grid");
  const target = new Date(appData.targetDate || "2027-01-01T00:00:00+05:30").getTime();

  function tick() {
    const now = Date.now();
    const diff = target - now;

    if (diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minsEl.textContent = "00";
      secsEl.textContent = "00";
      banner.classList.remove("hidden");
      label.textContent = "It's finally our year!";
      grid.style.opacity = "0.72";
      if (!midnightCelebrated) {
        midnightCelebrated = true;
        launchFireworksWave(7);
        spawnHeartBurst(window.innerWidth / 2, window.innerHeight / 3, 30);
      }
      return;
    }

    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    daysEl.textContent = String(d).padStart(2, "0");
    hoursEl.textContent = String(h).padStart(2, "0");
    minsEl.textContent = String(m).padStart(2, "0");
    secsEl.textContent = String(s).padStart(2, "0");
  }

  tick();
  setInterval(tick, 1000);

  document.getElementById("fireworks-btn").addEventListener("click", (e) => {
    launchFireworksWave(6);
    spawnHeartBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 24);
  });
}

// ==========================================
// 6. Marquee Filmstrip
// ==========================================
function renderMarquee() {
  const track = document.getElementById("marquee-track");
  if (!track) return;
  const photos = appData.photos.slice(0, 14);
  const doubled = [...photos, ...photos];
  track.innerHTML = doubled
    .map(
      (p) => `
      <div class="marquee-thumb" title="${p.caption}">
        <img src="${encodePath(p.src)}" alt="${p.caption}" loading="lazy" />
      </div>`
    )
    .join("");

  track.querySelectorAll(".marquee-thumb").forEach((el, idx) => {
    el.addEventListener("click", () => {
      const targetPhoto = doubled[idx];
      visiblePhotos = appData.photos;
      const found = visiblePhotos.findIndex((p) => p.src === targetPhoto.src);
      openLightbox(found >= 0 ? found : 0);
    });
  });
}

// ==========================================
// 7. Story Timeline
// ==========================================
function renderTimeline() {
  const container = document.getElementById("story-timeline");
  if (!container) return;
  container.innerHTML = appData.story
    .map(
      (item) => `
      <article class="story-item reveal">
        <div class="story-card">
          <div class="story-meta">
            <span class="story-date">${item.date}</span>
            <span class="story-tag">${item.tag}</span>
          </div>
          <h3>${item.title}</h3>
          <p>${item.text}</p>
        </div>
        <div class="story-photo-wrap" data-src="${item.image}" data-caption="${item.title}">
          <img src="${encodePath(item.image)}" alt="${item.title}" loading="lazy" />
        </div>
      </article>`
    )
    .join("");

  container.querySelectorAll(".story-photo-wrap").forEach((card) => {
    card.addEventListener("click", () => {
      visiblePhotos = appData.photos;
      const idx = visiblePhotos.findIndex((p) => p.src === card.dataset.src);
      openLightbox(idx >= 0 ? idx : 0);
    });
  });
}

// ==========================================
// 8. 30-Second Hand-Hold Interactive Timer
// ==========================================
function initHoldTimer() {
  const btn = document.getElementById("hold-btn");
  const timerText = document.getElementById("hold-timer");
  const progress = document.getElementById("hold-progress");
  const status = document.getElementById("hold-status");
  const secret = document.getElementById("hold-secret");
  const circumference = 2 * Math.PI * 80;
  let elapsed = 0;
  let intervalId = null;

  function updateUI() {
    timerText.textContent = `${Math.min(30, elapsed)}s / 30s`;
    const offset = circumference * (1 - Math.min(30, elapsed) / 30);
    progress.style.strokeDashoffset = `${offset}`;
  }

  function startHolding() {
    if (intervalId || elapsed >= 30) return;
    btn.classList.add("holding");
    status.textContent = "Don't let go… I'm holding your hand right here ❤️";
    intervalId = setInterval(() => {
      elapsed += 1;
      updateUI();
      const rect = btn.getBoundingClientRect();
      spawnCursorHeart(rect.left + rect.width / 2 + (Math.random() - 0.5) * 60, rect.top + 20, false);

      if (elapsed >= 30) {
        clearInterval(intervalId);
        intervalId = null;
        btn.classList.remove("holding");
        status.textContent = "You held on for all 30 seconds!";
        secret.classList.remove("hidden");
        launchFireworksWave(4);
        spawnHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 26);
      }
    }, 1000);
  }

  btn.addEventListener("click", () => {
    if (elapsed >= 30) {
      elapsed = 0;
      secret.classList.add("hidden");
      status.textContent = "Tap again to hold my hand for another 30 seconds…";
      updateUI();
      return;
    }
    startHolding();
  });

  btn.addEventListener("pointerdown", startHolding);
}

// ==========================================
// 9. Quote Jar
// ==========================================
function renderQuotes() {
  const quoteText = document.getElementById("quote-text");
  const quoteIdx = document.getElementById("quote-index");
  const jarBtn = document.getElementById("quote-jar-btn");
  const nextBtn = document.getElementById("next-quote-btn");

  function showQuote(i) {
    quoteIndex = i % appData.quotes.length;
    quoteText.style.opacity = "0";
    setTimeout(() => {
      quoteText.textContent = appData.quotes[quoteIndex];
      quoteIdx.textContent = `Note ${quoteIndex + 1} of ${appData.quotes.length}`;
      quoteText.style.opacity = "1";
    }, 180);
  }

  jarBtn.addEventListener("click", (e) => {
    showQuote(quoteIndex + 1);
    spawnHeartBurst(e.clientX, e.clientY, 10);
  });

  nextBtn.addEventListener("click", (e) => {
    showQuote(quoteIndex + 1);
    spawnHeartBurst(e.clientX, e.clientY, 6);
  });

  showQuote(0);
}

// ==========================================
// 10. Full Polaroid Gallery (ALL 33 Photos)
// ==========================================
function renderGallery(filter = "all") {
  const grid = document.getElementById("polaroid-grid");
  if (!grid) return;

  visiblePhotos =
    filter === "all"
      ? appData.photos
      : appData.photos.filter((p) => p.category === filter);

  grid.innerHTML = visiblePhotos
    .map((photo, idx) => {
      const tilt = ((idx % 5) - 2) * 1.4;
      return `
        <figure class="polaroid" style="--tilt:${tilt}deg" data-index="${idx}">
          <div class="polaroid-frame">
            <img src="${encodePath(photo.src)}" alt="${photo.caption}" loading="lazy" />
          </div>
          <figcaption class="polaroid-caption">${photo.caption}</figcaption>
        </figure>`;
    })
    .join("");

  grid.querySelectorAll(".polaroid").forEach((card) => {
    card.addEventListener("click", () => openLightbox(Number(card.dataset.index)));
  });
}

function initFilters() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderGallery(btn.dataset.filter);
    });
  });
}

// ==========================================
// 11. Lightbox Viewer
// ==========================================
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbCaption = document.getElementById("lb-caption");
const lbCounter = document.getElementById("lb-counter");

function openLightbox(index) {
  if (!visiblePhotos.length) return;
  currentLightboxIndex = (index + visiblePhotos.length) % visiblePhotos.length;
  const photo = visiblePhotos[currentLightboxIndex];
  lbImg.src = encodePath(photo.src);
  lbImg.alt = photo.caption;
  lbCaption.textContent = photo.caption;
  lbCounter.textContent = `${currentLightboxIndex + 1} / ${visiblePhotos.length}`;
  lightbox.classList.remove("hidden");
}

function closeLightbox() {
  lightbox.classList.add("hidden");
}

function initLightbox() {
  document.getElementById("lb-close").addEventListener("click", closeLightbox);
  document.getElementById("lb-prev").addEventListener("click", () => openLightbox(currentLightboxIndex - 1));
  document.getElementById("lb-next").addEventListener("click", () => openLightbox(currentLightboxIndex + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  window.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(currentLightboxIndex - 1);
    if (e.key === "ArrowRight") openLightbox(currentLightboxIndex + 1);
  });
}

// ==========================================
// 12. Wish Lanterns
// ==========================================
function createLanternCard(text, released = false) {
  const card = document.createElement("div");
  card.className = `lantern-card${released ? " released" : ""}`;
  card.innerHTML = `
    <div class="lantern-emoji">🏮</div>
    <p class="lantern-text">${text}</p>
    <span class="lantern-hint">${released ? "Released into 2027 ✨" : "Tap to release"}</span>
  `;
  card.addEventListener("click", (e) => {
    card.classList.add("released");
    card.querySelector(".lantern-hint").textContent = "Released into 2027 ✨";
    spawnHeartBurst(e.clientX, e.clientY, 12);
    createFirework(e.clientX, Math.max(80, e.clientY - 120));
  });
  return card;
}

function renderLanterns() {
  const stage = document.getElementById("lantern-stage");
  if (!stage) return;
  stage.innerHTML = "";
  appData.lanternWishes.forEach((wish) => stage.appendChild(createLanternCard(wish)));

  const input = document.getElementById("custom-wish-input");
  const sendBtn = document.getElementById("send-wish-btn");
  sendBtn.addEventListener("click", (e) => {
    const val = input.value.trim();
    if (!val) return;
    stage.prepend(createLanternCard(val, true));
    input.value = "";
    spawnHeartBurst(e.clientX, e.clientY, 16);
    launchFireworksWave(2);
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendBtn.click();
  });
}

// ==========================================
// 13. Love Letter
// ==========================================
function renderLetter() {
  document.getElementById("letter-greeting").textContent = appData.letter.greeting;
  document.getElementById("letter-body").innerHTML = appData.letter.paragraphs
    .map((p) => `<p>${p}</p>`)
    .join("");
  document.getElementById("letter-signoff-text").textContent = appData.letter.signoff;
  document.getElementById("letter-signature").textContent = appData.letter.signature;

  document.getElementById("final-heart-burst").addEventListener("click", (e) => {
    spawnHeartBurst(e.clientX, e.clientY, 34);
    launchFireworksWave(6);
    e.currentTarget.textContent = "Forever & Always, Manasa ❤️";
  });
}

// ==========================================
// 14. Gentle Synthesized Music Box (Web Audio API)
// ==========================================
let audioCtx = null;
let musicPlaying = false;
let musicTimer = null;

function playNote(freq, duration = 0.7) {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.06, audioCtx.currentTime + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}

function startMusicLoop() {
  const melody = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.0, 698.46, 523.25, 659.25, 783.99, 987.77, 880.0, 783.99, 659.25];
  let step = 0;
  musicTimer = setInterval(() => {
    if (!musicPlaying) return;
    playNote(melody[step % melody.length], 0.9);
    step++;
  }, 560);
}

function tryPlayMusic() {
  const btn = document.getElementById("music-toggle");
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    musicPlaying = true;
    btn.classList.add("playing");
    btn.textContent = "🎶";
    if (!musicTimer) startMusicLoop();
  } catch (e) {
    // Ignore autoplay blocks gracefully
  }
}

function initMusicToggle() {
  const btn = document.getElementById("music-toggle");
  btn.addEventListener("click", () => {
    if (!musicPlaying) {
      tryPlayMusic();
    } else {
      musicPlaying = false;
      btn.classList.remove("playing");
      btn.textContent = "🎵";
    }
  });
}

// ==========================================
// 15. Scroll Reveal & Back To Top
// ==========================================
function observeReveals() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}

// ==========================================
// Boot
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  animateSky();
  initCurtain();
  initHeartInteractions();
  initHoldTimer();
  initFilters();
  initLightbox();
  initMusicToggle();
  document.getElementById("back-to-top").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  loadMemories();
});
