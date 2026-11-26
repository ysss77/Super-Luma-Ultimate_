/**
 * BATHYSCAPHE — MOTEUR DE JEU MODULAIRE
 */

/* ==================== 1. CATALOGUES (ZONES, SKINS, CARNET, OBJECTIFS) ==================== */
const ZONES = [
  { minDepth: 0, name: "Zone Épipélagique (Surface)", topColor: "#0e4d78", bottomColor: "#072a47", particleColor: "rgba(255,255,255,0.45)" },
  { minDepth: 800, name: "Zone Crépusculaire", topColor: "#092b4a", bottomColor: "#041629", particleColor: "rgba(125,211,252,0.4)" },
  { minDepth: 2000, name: "Zone de Minuit", topColor: "#051426", bottomColor: "#020914", particleColor: "rgba(99,102,241,0.45)" },
  { minDepth: 3500, name: "Zone Abyssale Bioluminescente", topColor: "#040b1a", bottomColor: "#02050d", particleColor: "rgba(52,211,153,0.65)" },
  { minDepth: 5500, name: "Fosse Hadale", topColor: "#03040c", bottomColor: "#000000", particleColor: "rgba(244,114,182,0.7)" }
];

const SUBMARINE_SKINS = [
  { id: "classic", name: "Nautile Jaune", price: 0, hull: "#f59e0b", trim: "#fef3c7", light: "#38bdf8", bubble: "#bae6fd", desc: "Le bathyscaphe d'exploration standard." },
  { id: "coral", name: "Corail Rouge", price: 350, hull: "#ef4444", trim: "#fee2e2", light: "#fde047", bubble: "#fecaca", desc: "Coque haute visibilité pour récifs profonds." },
  { id: "emerald", name: "Émeraude Abyssale", price: 700, hull: "#10b981", trim: "#d1fae5", light: "#a7f3d0", bubble: "#6ee7b7", desc: "Teinte bioluminescente adaptée aux grandes profondeurs." },
  { id: "royal", name: "Saphir Royal", price: 1200, hull: "#3b82f6", trim: "#dbeafe", light: "#93c5fd", bubble: "#60a5fa", desc: "Alliage renforcé aux reflets océaniques." },
  { id: "phantom", name: "Spectre Nocturne", price: 1800, hull: "#6366f1", trim: "#e0e7ff", light: "#f472b6", bubble: "#c7d2fe", desc: "Furtif et élégant dans la zone de minuit." },
  { id: "gold", name: "Souverain des Fosses", price: 2800, hull: "#eab308", trim: "#ffffff", light: "#34d399", bubble: "#fef08a", desc: "Finition dorée réservée aux explorateurs chevronnés." }
];

const CREATURES_CATALOG = [
  { id: "c1", name: "Poisson-clown des récifs", icon: "🐠", depth: 150, desc: "Habite les anémones baignées par la lumière du soleil." },
  { id: "c2", name: "Tortue luth", icon: "🐢", depth: 450, desc: "Grande voyageuse capable de plonger à plus de 1 000 mètres." },
  { id: "c3", name: "Raie manta océanique", icon: "🦈", depth: 900, desc: "Plane gracieusement dans les courants crépusculaires." },
  { id: "c4", name: "Nautile chambré", icon: "🐚", depth: 1400, desc: "Céphalopode ancestral régulant sa flottabilité grâce à sa coquille." },
  { id: "c5", name: "Calmar géant", icon: "🦑", depth: 2100, desc: "Possède les plus grands yeux du règne animal pour capter la moindre lueur." },
  { id: "c6", name: "Méduse couronne", icon: "🪼", depth: 2700, desc: "Émet des flashs bleutés lorsqu'elle est frôlée dans l'obscurité." },
  { id: "c7", name: "Poisson-vipère", icon: "🐟", depth: 3300, desc: "Doté de photophores le long des flancs pour se camoufler." },
  { id: "c8", name: "Baudroie abyssale", icon: "🐡", depth: 4000, desc: "Attire ses proies grâce à un leurre lumineux symbiotique." },
  { id: "c9", name: "Pieuvre Dumbo", icon: "🐙", depth: 4700, desc: "Bat ses nageoires semblables à des oreilles au-dessus des plaines abyssales." },
  { id: "c10", name: "Isopode géant", icon: "🦞", depth: 5400, desc: "Crustacé nettoyeur des grands fonds résistant aux pressions extrêmes." },
  { id: "c11", name: "Ver tubicole hydrothermal", icon: "🌿", depth: 6200, desc: "Prospère autour des fumeurs noirs sans aucune lumière solaire." },
  { id: "c12", name: "Limace de mer hadale", icon: "✨", depth: 7200, desc: "Créature translucide observée uniquement dans les fosses les plus profondes." }
];

const OBJECTIVES_CATALOG = [
  { id: "obj_first", title: "Baptême de plongée", desc: "Terminer une première manche complète.", reward: 150, check: (s) => s.stats.gamesPlayed >= 1 },
  { id: "obj_5_correct", title: "Équipage attentif", desc: "Réussir au moins 5 bonnes réponses dans une manche.", reward: 200, check: (s) => s.stats.bestCorrectInRun >= 5 },
  { id: "obj_perfect", title: "Sans-faute abyssal", desc: "Réussir les 7 questions d'une même manche.", reward: 500, check: (s) => s.stats.bestCorrectInRun >= 7 },
  { id: "obj_rare", title: "Esprit singulier", desc: "Trouver une réponse Rare ou supérieure.", reward: 200, check: (s) => s.stats.rareAnswersFound >= 1 },
  { id: "obj_exception", title: "Perle rarissime", desc: "Trouver une réponse Exceptionnelle (+1 400 m).", reward: 600, check: (s) => s.stats.exceptionalFound >= 1 },
  { id: "obj_depth_2500", title: "Cap sur minuit", desc: "Atteindre 2 500 m de profondeur en une manche.", reward: 300, check: (s) => s.bestDepth >= 2500 },
  { id: "obj_depth_5000", title: "Maître des abysses", desc: "Atteindre 5 000 m de profondeur en une manche.", reward: 750, check: (s) => s.bestDepth >= 5000 },
  { id: "obj_themes_5", title: "Explorateur polyvalent", desc: "Répondre juste dans au moins 5 thèmes différents.", reward: 250, check: (s) => s.stats.themesSolved.length >= 5 },
  { id: "obj_themes_10", title: "Encyclopédie vivante", desc: "Répondre juste dans les 10 thèmes du jeu.", reward: 650, check: (s) => s.stats.themesSolved.length >= 10 },
  { id: "obj_skin", title: "Chantier naval", desc: "Débloquer une nouvelle apparence de sous-marin.", reward: 200, check: (s) => s.unlockedSkins.length >= 2 }
];

/* ==================== 2. MODULE DE SAUVEGARDE LOCALE ==================== */
const StorageModule = (() => {
  const KEY = "bathyscaphe_save_v1";

  function getTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function defaultState() {
    return {
      bestDepth: 0,
      credits: 100,
      unlockedSkins: ["classic"],
      equippedSkin: "classic",
      discoveries: [],
      completedObjectives: [],
      daily: {
        date: getTodayKey(),
        runsPlayed: 0,
        bestToday: 0
      },
      stats: {
        gamesPlayed: 0,
        bestCorrectInRun: 0,
        rareAnswersFound: 0,
        exceptionalFound: 0,
        themesSolved: []
      },
      audio: {
        muted: false,
        volume: 0.4
      }
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      const state = {
        ...base,
        ...parsed,
        daily: { ...base.daily, ...(parsed.daily || {}) },
        stats: { ...base.stats, ...(parsed.stats || {}) },
        audio: { ...base.audio, ...(parsed.audio || {}) }
      };
      const today = getTodayKey();
      if (state.daily.date !== today) {
        state.daily = { date: today, runsPlayed: 0, bestToday: 0 };
      }
      return state;
    } catch (e) {
      return defaultState();
    }
  }

  function save(state) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Impossible d'enregistrer dans localStorage :", e);
    }
  }

  function reset() {
    localStorage.removeItem(KEY);
    return defaultState();
  }

  return { load, save, reset, getTodayKey };
})();

/* ==================== 3. MODULE AUDIO (WEB AUDIO API) ==================== */
const AudioModule = (() => {
  let ctx = null;
  let muted = false;
  let volume = 0.4;
  let ambientInterval = null;

  function ensureContext() {
    if (!ctx && (window.AudioContext || window.webkitAudioContext)) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
  }

  function setSettings(isMuted, vol) {
    muted = isMuted;
    volume = Math.max(0, Math.min(1, vol));
  }

  function playTone(freq, duration, type = "sine", delay = 0, gainFactor = 0.25) {
    if (muted || volume <= 0) return;
    ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    const peak = volume * gainFactor;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.001, peak), now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playSubmit() {
    playTone(320, 0.12, "triangle", 0, 0.18);
  }

  function playSuccess(rarityLevel = 1) {
    const base = 392 + rarityLevel * 45;
    playTone(base, 0.22, "sine", 0, 0.25);
    playTone(base * 1.25, 0.28, "sine", 0.09, 0.25);
    if (rarityLevel >= 4) {
      playTone(base * 1.5, 0.45, "triangle", 0.18, 0.28);
    }
  }

  function playError() {
    playTone(210, 0.22, "sawtooth", 0, 0.14);
    playTone(165, 0.3, "sawtooth", 0.12, 0.14);
  }

  function playZoneChange() {
    playTone(261.63, 0.5, "sine", 0, 0.2);
    playTone(329.63, 0.5, "sine", 0.12, 0.2);
    playTone(392.0, 0.7, "sine", 0.24, 0.22);
  }

  function startCozyMusic() {
    if (ambientInterval) return;
    const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 392.0, 329.63];
    let step = 0;
    ambientInterval = setInterval(() => {
      if (muted || volume <= 0 || document.hidden) return;
      const note = notes[step % notes.length];
      playTone(note, 1.4, "sine", 0, 0.06);
      if (step % 4 === 0) {
        playTone(note / 2, 2.2, "sine", 0, 0.05);
      }
      step++;
    }, 1500);
  }

  return {
    setSettings,
    playSubmit,
    playSuccess,
    playError,
    playZoneChange,
    startCozyMusic
  };
})();

/* ==================== 4. MODULE DE VALIDATION DES RÉPONSES ==================== */
const ValidationModule = (() => {
  const STOP_ARTICLES = /^(le|la|les|l|un|une|des|du|de|d)\s+/;

  function normalize(str) {
    if (!str) return "";
    return str
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’\-_/.,;:!?()"]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .replace(STOP_ARTICLES, "")
      .trim();
  }

  function levenshtein(a, b) {
    const matrix = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
    for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        matrix[i][j] = Math.min(
          matrix[i - 1][j] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j - 1] + cost
        );
      }
    }
    return matrix[a.length][b.length];
  }

  function isFuzzyMatch(inputNorm, candidateNorm) {
    if (!inputNorm || !candidateNorm) return false;
    if (inputNorm === candidateNorm) return true;

    const maxLen = Math.max(inputNorm.length, candidateNorm.length);
    if (maxLen <= 3) return false;
    const dist = levenshtein(inputNorm, candidateNorm);
    if (maxLen <= 6) return dist <= 1;
    return dist <= 2;
  }

  function evaluate(question, rawInput) {
    const cleaned = normalize(rawInput);
    if (!cleaned) {
      return { valid: false, reason: "empty" };
    }

    for (const ans of question.answers) {
      const candidates = [ans.label, ...(ans.aliases || [])].map(normalize);
      for (const cand of candidates) {
        if (isFuzzyMatch(cleaned, cand)) {
          return {
            valid: true,
            answer: ans,
            rarityInfo: RARITY_TIERS[ans.rarity]
          };
        }
      }
    }

    return { valid: false, reason: "not_in_list" };
  }

  return { normalize, evaluate };
})();

/* ==================== 5. MODULE RENDU CANVAS (SOUS-MARIN & ABYSSES) ==================== */
const RendererModule = (() => {
  const canvas = document.getElementById("oceanCanvas");
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  let currentVisualDepth = 0;
  let targetDepth = 0;
  let skin = SUBMARINE_SKINS[0];
  let bubbles = [];
  let marineSnow = [];
  let floatMeters = [];
  let time = 0;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function initParticles() {
    bubbles = Array.from({ length: 28 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 2 + Math.random() * 5,
      speed: 0.6 + Math.random() * 1.4
    }));

    marineSnow = Array.from({ length: 45 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: 1 + Math.random() * 2.5,
      vy: 0.2 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2
    }));
  }

  function setTargetDepth(depth) {
    targetDepth = Math.max(0, depth);
  }

  function resetDepthImmediate() {
    currentVisualDepth = 0;
    targetDepth = 0;
  }

  function setSkin(skinObj) {
    skin = skinObj || SUBMARINE_SKINS[0];
  }

  function spawnGainPopup(meters) {
    if (meters <= 0) return;
    floatMeters.push({
      text: `+${meters} m`,
      x: width * 0.5,
      y: height * 0.68,
      alpha: 1
    });
  }

  function getZoneForDepth(depth) {
    let current = ZONES[0];
    for (const z of ZONES) {
      if (depth >= z.minDepth) current = z;
    }
    return current;
  }

  function drawSubmarine(x, y, bobOffset, angle) {
    ctx.save();
    ctx.translate(x, y + bobOffset);
    ctx.rotate(angle);

    const beamOpacity = Math.min(0.45, 0.12 + currentVisualDepth / 9000);
    const beamGrad = ctx.createLinearGradient(55, 0, 290, 0);
    beamGrad.addColorStop(0, `rgba(224, 242, 254, ${beamOpacity})`);
    beamGrad.addColorStop(1, "rgba(224, 242, 254, 0)");
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(52, -8);
    ctx.lineTo(290, -75);
    ctx.lineTo(290, 75);
    ctx.lineTo(52, 8);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#94a3b8";
    const propH = 14 + Math.sin(time * 0.35) * 6;
    ctx.fillRect(-68, -propH, 6, propH * 2);

    ctx.fillStyle = skin.hull;
    ctx.beginPath();
    ctx.roundRect(-18, -36, 36, 18, 6);
    ctx.fill();

    ctx.strokeStyle = skin.trim;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(4, -36);
    ctx.lineTo(4, -46);
    ctx.lineTo(13, -46);
    ctx.stroke();

    ctx.fillStyle = skin.hull;
    ctx.beginPath();
    ctx.ellipse(0, 0, 62, 24, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = skin.trim;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-45, 4);
    ctx.lineTo(45, 4);
    ctx.stroke();

    [-22, 0, 22].forEach((hx) => {
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(hx, -3, 7.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = skin.light;
      ctx.beginPath();
      ctx.arc(hx, -3, 5, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }

  function render() {
    time += 1;
    const diff = targetDepth - currentVisualDepth;
    if (Math.abs(diff) > 0.2) {
      currentVisualDepth += prefersReducedMotion ? diff : diff * 0.055;
    } else {
      currentVisualDepth = targetDepth;
    }

    const zone = getZoneForDepth(currentVisualDepth);

    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, zone.topColor);
    bgGrad.addColorStop(1, zone.bottomColor);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    if (currentVisualDepth < 1500) {
      const sunAlpha = Math.max(0, 0.14 * (1 - currentVisualDepth / 1500));
      ctx.fillStyle = `rgba(186, 230, 253, ${sunAlpha})`;
      for (let i = 0; i < 4; i++) {
        const rx = width * (0.2 + i * 0.22);
        ctx.beginPath();
        ctx.moveTo(rx, 0);
        ctx.lineTo(rx + 90, 0);
        ctx.lineTo(rx - 70, height * 0.75);
        ctx.lineTo(rx - 150, height * 0.75);
        ctx.closePath();
        ctx.fill();
      }
    }

    const descentBoost = Math.min(12, Math.abs(diff) * 0.05);
    ctx.fillStyle = zone.particleColor;
    marineSnow.forEach((p) => {
      if (!prefersReducedMotion) {
        p.y -= p.vy + descentBoost;
        p.x += Math.sin(time * 0.02 + p.phase) * 0.3;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });

    const subX = width * 0.5;
    const subY = height * 0.84;
    const bob = prefersReducedMotion ? 0 : Math.sin(time * 0.04) * 5;
    const pitch = prefersReducedMotion ? 0 : Math.min(0.26, diff * 0.0008);

    ctx.fillStyle = skin.bubble;
    bubbles.forEach((b) => {
      if (!prefersReducedMotion) {
        b.y -= b.speed + descentBoost * 0.6;
        b.x -= 0.6;
        if (b.y < -10) {
          b.x = subX - 65 + (Math.random() * 20 - 10);
          b.y = subY + (Math.random() * 16 - 8);
        }
      }
      ctx.globalAlpha = 0.45;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    drawSubmarine(subX, subY, bob, pitch);

    floatMeters.forEach((fm) => {
      ctx.save();
      ctx.globalAlpha = fm.alpha;
      ctx.fillStyle = "#34d399";
      ctx.font = "bold 22px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(fm.text, fm.x, fm.y);
      ctx.restore();
      fm.y -= 1.1;
      fm.alpha -= 0.015;
    });
    floatMeters = floatMeters.filter((fm) => fm.alpha > 0);

    requestAnimationFrame(render);
  }

  function init() {
    resize();
    initParticles();
    window.addEventListener("resize", resize);
    requestAnimationFrame(render);
  }

  return { init, setTargetDepth, resetDepthImmediate, setSkin, spawnGainPopup, getZoneForDepth };
})();

/* ==================== 6. CONTRÔLEUR PRINCIPAL DU JEU ==================== */
const GameController = (() => {
  let state = StorageModule.load();
  let session = null;
  let timerInterval = null;
  let autoNextTimeout = null;
  const QUESTION_DURATION = 20;

  const screens = document.querySelectorAll(".screen");

  function showScreen(id) {
    screens.forEach((s) => s.classList.remove("active"));
    const target = document.getElementById(id);
    if (target) target.classList.add("active");
  }

  function mulberry32(seed) {
    return function () {
      let t = (seed += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function pickQuestionsForRun(mode, dailyIndex) {
    const pool = [...QUESTIONS_DB];
    const rng =
      mode === "daily"
        ? mulberry32(hashString(`${StorageModule.getTodayKey()}-run-${dailyIndex}`))
        : Math.random;

    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    const selected = [];
    const usedThemes = new Set();
    for (const q of pool) {
      if (selected.length >= 7) break;
      if (!usedThemes.has(q.theme) || selected.length >= 5) {
        selected.push(q);
        usedThemes.add(q.theme);
      }
    }
    while (selected.length < 7 && pool.length > selected.length) {
      const next = pool.find((q) => !selected.includes(q));
      if (next) selected.push(next);
    }
    return selected;
  }

  function refreshGlobalUI() {
    state = StorageModule.load();
    document.getElementById("headerCredits").textContent = state.credits.toLocaleString("fr-FR");
    document.getElementById("homeBestDepth").textContent = `${state.bestDepth.toLocaleString("fr-FR")} m`;

    const remaining = Math.max(0, 3 - state.daily.runsPlayed);
    document.getElementById("homeDailyLeft").textContent = `${remaining} / 3`;
    document.getElementById("homeDailyBest").textContent = `${state.daily.bestToday.toLocaleString("fr-FR")} m`;

    const btnDaily = document.getElementById("btnPlayDaily");
    if (remaining === 0) {
      btnDaily.disabled = true;
      btnDaily.textContent = "Manches quotidiennes terminées";
    } else {
      btnDaily.disabled = false;
      btnDaily.textContent = `Plonger — Manche quotidienne (${remaining} restante${remaining > 1 ? "s" : ""})`;
    }

    document.getElementById("homeSkinsCount").textContent = `${state.unlockedSkins.length} / ${SUBMARINE_SKINS.length} débloqués`;
    document.getElementById("homeDiscoveriesCount").textContent = `${state.discoveries.length} / ${CREATURES_CATALOG.length} espèces`;
    document.getElementById("homeObjectivesCount").textContent = `${state.completedObjectives.length} / ${OBJECTIVES_CATALOG.length} validés`;

    const currentSkin = SUBMARINE_SKINS.find((s) => s.id === state.equippedSkin) || SUBMARINE_SKINS[0];
    RendererModule.setSkin(currentSkin);

    AudioModule.setSettings(state.audio.muted, state.audio.volume);
    document.getElementById("btnToggleMute").textContent = state.audio.muted ? "🔇" : "🔊";
    document.getElementById("volumeSlider").value = state.audio.volume;
  }

  function updateDepthBadge(depth) {
    const zone = RendererModule.getZoneForDepth(depth);
    document.getElementById("zoneBadge").textContent = `${zone.name} • ${depth.toLocaleString("fr-FR")} m`;
  }

  function startRun(mode) {
    AudioModule.startCozyMusic();
    state = StorageModule.load();

    if (mode === "daily" && state.daily.runsPlayed >= 3) {
      return;
    }

    const runIndex = mode === "daily" ? state.daily.runsPlayed + 1 : 0;
    const questions = pickQuestionsForRun(mode, runIndex);

    session = {
      mode,
      runIndex,
      questions,
      currentIndex: 0,
      depth: 0,
      lastGain: 0,
      rareStreak: 0,
      rareCount: 0,
      correctCount: 0,
      bonusMetersAccumulated: 0,
      history: [],
      newDiscoveries: [],
      paused: false,
      locked: false,
      timeLeft: QUESTION_DURATION
    };

    RendererModule.resetDepthImmediate();
    updateDepthBadge(0);
    loadQuestion(0);
  }

  function loadQuestion(index) {
    clearTimers();
    session.currentIndex = index;
    session.locked = false;
    session.paused = false;
    session.timeLeft = QUESTION_DURATION;

    const q = session.questions[index];
    document.getElementById("hudQuestionNum").textContent = `${index + 1} / 7`;
    document.getElementById("hudDepth").textContent = `${session.depth.toLocaleString("fr-FR")} m`;
    document.getElementById("hudLastGain").textContent = `+${session.lastGain.toLocaleString("fr-FR")} m`;
    document.getElementById("questionTheme").textContent = q.theme;
    document.getElementById("gameModeBadge").textContent =
      session.mode === "daily" ? `Quotidienne #${session.runIndex}` : "Mode libre";
    document.getElementById("questionText").textContent = q.prompt;

    const input = document.getElementById("answerInput");
    input.value = "";
    input.disabled = false;
    document.getElementById("btnSubmitAnswer").disabled = false;

    updateTimerUI();
    showScreen("screenGame");
    setTimeout(() => input.focus(), 50);

    timerInterval = setInterval(() => {
      if (!session || session.paused || session.locked) return;
      session.timeLeft = Math.max(0, +(session.timeLeft - 0.2).toFixed(1));
      updateTimerUI();
      if (session.timeLeft <= 0) {
        handleAnswerSubmission(true);
      }
    }, 200);
  }

  function updateTimerUI() {
    const secs = Math.ceil(session.timeLeft);
    document.getElementById("hudTimer").textContent = `${secs} s`;
    const pct = (session.timeLeft / QUESTION_DURATION) * 100;
    const bar = document.getElementById("timerProgressBar");
    bar.style.width = `${pct}%`;

    const timerBox = document.getElementById("timerContainer");
    if (secs <= 5) {
      timerBox.classList.add("urgent");
      bar.style.backgroundColor = "#f87171";
    } else {
      timerBox.classList.remove("urgent");
      bar.style.backgroundColor = "#38bdf8";
    }
  }

  function clearTimers() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    if (autoNextTimeout) {
      clearTimeout(autoNextTimeout);
      autoNextTimeout = null;
    }
  }

  function handleAnswerSubmission(isTimeout = false) {
    if (!session || session.locked) return;
    session.locked = true;
    clearTimers();

    const inputEl = document.getElementById("answerInput");
    const rawUserText = isTimeout ? "" : inputEl.value;
    inputEl.disabled = true;
    document.getElementById("btnSubmitAnswer").disabled = true;

    AudioModule.playSubmit();

    const q = session.questions[session.currentIndex];
    const result = isTimeout ? { valid: false, reason: "timeout" } : ValidationModule.evaluate(q, rawUserText);

    const prevZone = RendererModule.getZoneForDepth(session.depth);
    let metersGained = 0;
    let stepBonus = 0;
    let bonusDetails = [];

    if (result.valid) {
      session.correctCount++;
      const tierLevel = result.answer.rarity;
      metersGained = result.rarityInfo.meters;

      if (tierLevel >= 3) {
        session.rareCount++;
        session.rareStreak++;
        if (session.rareStreak >= 2) {
          const streakBonus = Math.min(300, (session.rareStreak - 1) * 75);
          stepBonus += streakBonus;
          bonusDetails.push(`Série rare (+${streakBonus} m)`);
        }
      } else {
        session.rareStreak = 0;
      }

      if (session.timeLeft <= 5 && session.timeLeft > 0) {
        stepBonus += 50;
        bonusDetails.push("Dernières secondes (+50 m)");
      }

      if (tierLevel >= 3) state.stats.rareAnswersFound++;
      if (tierLevel === 6) state.stats.exceptionalFound++;
      if (!state.stats.themesSolved.includes(q.theme)) {
        state.stats.themesSolved.push(q.theme);
      }

      AudioModule.playSuccess(tierLevel);
    } else {
      session.rareStreak = 0;
      AudioModule.playError();
    }

    const totalStepGain = metersGained + stepBonus;
    session.depth += totalStepGain;
    session.lastGain = totalStepGain;
    session.bonusMetersAccumulated += stepBonus;

    const newZone = RendererModule.getZoneForDepth(session.depth);
    if (newZone.name !== prevZone.name) {
      setTimeout(() => AudioModule.playZoneChange(), 350);
    }

    CREATURES_CATALOG.forEach((creature) => {
      if (session.depth >= creature.depth && !state.discoveries.includes(creature.id)) {
        state.discoveries.push(creature.id);
        session.newDiscoveries.push(creature);
      }
    });

    StorageModule.save(state);
    RendererModule.setTargetDepth(session.depth);
    RendererModule.spawnGainPopup(totalStepGain);
    updateDepthBadge(session.depth);

    session.history.push({
      prompt: q.prompt,
      userAnswer: isTimeout ? "Temps écoulé" : rawUserText.trim() || "Aucune réponse",
      valid: result.valid,
      matchedLabel: result.valid ? result.answer.label : q.answers[0].label,
      rarityName: result.valid ? result.rarityInfo.name : "Aucune",
      rarityCss: result.valid ? result.rarityInfo.css : "",
      meters: totalStepGain
    });

    renderFeedbackScreen(q, result, isTimeout, totalStepGain, bonusDetails);
  }

  function renderFeedbackScreen(q, result, isTimeout, totalGain, bonusDetails) {
    const iconEl = document.getElementById("feedbackIcon");
    const titleEl = document.getElementById("feedbackTitle");
    const rarityEl = document.getElementById("feedbackRarity");
    const metersEl = document.getElementById("feedbackMeters");
    const bonusEl = document.getElementById("feedbackBonusText");
    const matchedEl = document.getElementById("feedbackMatchedAnswer");

    if (result.valid) {
      iconEl.textContent = "✅";
      titleEl.textContent = "Bonne réponse !";
      rarityEl.textContent = result.rarityInfo.name;
      rarityEl.className = `badge ${result.rarityInfo.css}`;
      metersEl.textContent = `+${totalGain.toLocaleString("fr-FR")} m`;
      metersEl.classList.remove("zero");
      bonusEl.textContent = bonusDetails.length ? `dont ${bonusDetails.join(" • ")}` : "";
      matchedEl.innerHTML = `Réponse reconnue : <strong>${result.answer.label}</strong>`;
    } else {
      iconEl.textContent = isTimeout ? "⏳" : "❌";
      titleEl.textContent = isTimeout ? "Temps écoulé !" : "Réponse non retenue";
      rarityEl.textContent = "0 m";
      rarityEl.className = "badge";
      metersEl.textContent = "+0 m";
      metersEl.classList.add("zero");
      bonusEl.textContent = "";
      matchedEl.textContent = isTimeout
        ? "Aucune réponse validée avant la fin des 20 secondes."
        : "Cette proposition ne figure pas dans les réponses acceptées pour cette question.";
    }

    document.getElementById("feedbackExplanation").textContent = q.explanation;
    const examples = q.answers
      .slice(0, 4)
      .map((a) => `${a.label} (${RARITY_TIERS[a.rarity].name})`)
      .join(" • ");
    document.getElementById("feedbackExamples").textContent = examples;

    const isLast = session.currentIndex >= 6;
    const btnNext = document.getElementById("btnNextQuestion");
    btnNext.textContent = isLast ? "Voir le bilan de plongée →" : "Question suivante →";

    let countdown = 4;
    const hintEl = document.getElementById("autoNextHint");
    hintEl.textContent = `Passage automatique dans ${countdown} s…`;

    showScreen("screenFeedback");

    autoNextTimeout = setInterval(() => {
      countdown--;
      if (countdown <= 0) {
        clearTimers();
        advanceAfterFeedback();
      } else {
        hintEl.textContent = `Passage automatique dans ${countdown} s…`;
      }
    }, 1000);
  }

  function advanceAfterFeedback() {
    clearTimers();
    if (!session) return;
    if (session.currentIndex < 6) {
      loadQuestion(session.currentIndex + 1);
    } else {
      finishRun();
    }
  }

  function finishRun() {
    clearTimers();

    const endBonuses = [];
    if (session.correctCount === 7) {
      session.depth += 400;
      session.bonusMetersAccumulated += 400;
      endBonuses.push("Manche sans faute (+400 m)");
    }
    if (session.rareCount >= 3) {
      session.depth += 350;
      session.bonusMetersAccumulated += 350;
      endBonuses.push("Chasseur de raretés (+350 m)");
    }

    RendererModule.setTargetDepth(session.depth);
    updateDepthBadge(session.depth);

    state.stats.gamesPlayed++;
    if (session.correctCount > state.stats.bestCorrectInRun) {
      state.stats.bestCorrectInRun = session.correctCount;
    }

    let isNewRecord = false;
    if (session.depth > state.bestDepth) {
      state.bestDepth = session.depth;
      isNewRecord = true;
    }

    if (session.mode === "daily") {
      state.daily.runsPlayed = Math.min(3, state.daily.runsPlayed + 1);
      if (session.depth > state.daily.bestToday) {
        state.daily.bestToday = session.depth;
      }
    }

    let creditsEarned = 40 + session.correctCount * 25 + Math.floor(session.depth / 30);
    OBJECTIVES_CATALOG.forEach((obj) => {
      if (!state.completedObjectives.includes(obj.id) && obj.check(state)) {
        state.completedObjectives.push(obj.id);
        creditsEarned += obj.reward;
        endBonuses.push(`Objectif « ${obj.title} » (+${obj.reward} 🪙)`);
      }
    });

    state.credits += creditsEarned;
    StorageModule.save(state);
    refreshGlobalUI();

    document.getElementById("summaryModeLabel").textContent =
      session.mode === "daily" ? `MANCHE QUOTIDIENNE #${session.runIndex}` : "MANCHE EN MODE LIBRE";
    document.getElementById("summaryTotalDepth").textContent = `${session.depth.toLocaleString("fr-FR")} m`;
    document.getElementById("summaryCorrectCount").textContent = `${session.correctCount} / 7`;
    document.getElementById("summaryBonusTotal").textContent = `+${session.bonusMetersAccumulated.toLocaleString("fr-FR")} m`;
    document.getElementById("summaryCreditsEarned").textContent = `+${creditsEarned} 🪙`;

    const recordBanner = document.getElementById("summaryRecordBadge");
    recordBanner.classList.toggle("hidden", !isNewRecord);

    const bonusListEl = document.getElementById("summaryBonusesList");
    bonusListEl.innerHTML = endBonuses.map((b) => `<span class="bonus-tag">${b}</span>`).join("");

    const discListEl = document.getElementById("summaryDiscoveriesList");
    discListEl.innerHTML = session.newDiscoveries
      .map(
        (c) =>
          `<div class="discovery-alert">🆕 <strong>Nouvelle espèce répertoriée :</strong> ${c.icon} ${c.name} (${c.depth} m)</div>`
      )
      .join("");

    const recapListEl = document.getElementById("summaryQuestionsList");
    recapListEl.innerHTML = session.history
      .map(
        (item, idx) => `
        <li class="recap-item">
          <div>
            <strong>Q${idx + 1}.</strong> ${item.userAnswer}
            ${item.valid ? `<span class="badge ${item.rarityCss}">${item.rarityName}</span>` : `<small>(Ex : ${item.matchedLabel})</small>`}
          </div>
          <strong>+${item.meters} m</strong>
        </li>`
      )
      .join("");

    document.getElementById("shareFeedback").textContent = "";
    showScreen("screenSummary");
  }

  function drawSkinPreviewCanvas(canvasEl, skinObj) {
    const c = canvasEl.getContext("2d");
    const w = (canvasEl.width = 240);
    const h = (canvasEl.height = 90);
    c.clearRect(0, 0, w, h);

    c.save();
    c.translate(w / 2, h / 2 + 6);
    c.fillStyle = skinObj.hull;
    c.beginPath();
    c.roundRect(-16, -32, 32, 16, 5);
    c.fill();

    c.beginPath();
    c.ellipse(0, 0, 56, 21, 0, 0, Math.PI * 2);
    c.fill();

    c.strokeStyle = skinObj.trim;
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(-40, 3);
    c.lineTo(40, 3);
    c.stroke();

    [-18, 0, 18].forEach((hx) => {
      c.fillStyle = skinObj.light;
      c.beginPath();
      c.arc(hx, -3, 4.5, 0, Math.PI * 2);
      c.fill();
    });
    c.restore();
  }

  function renderGarage() {
    state = StorageModule.load();
    const grid = document.getElementById("garageGrid");
    grid.innerHTML = "";

    SUBMARINE_SKINS.forEach((s) => {
      const unlocked = state.unlockedSkins.includes(s.id);
      const equipped = state.equippedSkin === s.id;

      const card = document.createElement("div");
      card.className = "item-card";
      card.innerHTML = `
        <div>
          <canvas class="skin-preview"></canvas>
          <h3>${s.name}</h3>
          <p style="font-size:0.88rem;color:var(--text-muted);margin-top:0.25rem;">${s.desc}</p>
        </div>
        <button class="btn ${equipped ? "btn-secondary" : "btn-primary"}" type="button" ${
        !unlocked && state.credits < s.price ? "disabled" : ""
      }>
          ${equipped ? "✓ Équipé" : unlocked ? "Équiper" : `Débloquer (${s.price} 🪙)`}
        </button>
      `;

      drawSkinPreviewCanvas(card.querySelector("canvas"), s);

      card.querySelector("button").addEventListener("click", () => {
        if (unlocked) {
          state.equippedSkin = s.id;
        } else if (state.credits >= s.price) {
          state.credits -= s.price;
          state.unlockedSkins.push(s.id);
          state.equippedSkin = s.id;
          OBJECTIVES_CATALOG.forEach((obj) => {
            if (!state.completedObjectives.includes(obj.id) && obj.check(state)) {
              state.completedObjectives.push(obj.id);
              state.credits += obj.reward;
            }
          });
        }
        StorageModule.save(state);
        refreshGlobalUI();
        renderGarage();
      });

      grid.appendChild(card);
    });
  }

  function renderLogbook() {
    state = StorageModule.load();
    const grid = document.getElementById("logbookGrid");
    grid.innerHTML = CREATURES_CATALOG.map((c) => {
      const found = state.discoveries.includes(c.id);
      return `
        <div class="item-card ${found ? "" : "locked"}">
          <div class="creature-icon ${found ? "" : "silhouette"}" aria-hidden="true">${c.icon}</div>
          <div>
            <h3>${found ? c.name : "Espèce inconnue"}</h3>
            <small style="color:var(--accent);">Profondeur : ${c.depth.toLocaleString("fr-FR")} m</small>
            <p style="font-size:0.88rem;color:var(--text-muted);margin-top:0.35rem;">
              ${found ? c.desc : "Plongez plus profondément pour observer ce spécimen."}
            </p>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderObjectives() {
    state = StorageModule.load();
    const list = document.getElementById("objectivesList");
    list.innerHTML = OBJECTIVES_CATALOG.map((obj) => {
      const done = state.completedObjectives.includes(obj.id);
      return `
        <div class="objective-row ${done ? "done" : ""}">
          <div>
            <h3>${done ? "✅" : "⬜"} ${obj.title}</h3>
            <p style="font-size:0.9rem;color:var(--text-muted);">${obj.desc}</p>
          </div>
          <span class="stat-pill">+${obj.reward} 🪙</span>
        </div>
      `;
    }).join("");
  }

  function bindEvents() {
    document.getElementById("btnPlayDaily").addEventListener("click", () => startRun("daily"));
    document.getElementById("btnPlayFree").addEventListener("click", () => startRun("free"));
    document.getElementById("btnPlayAgain").addEventListener("click", () => {
      if (state.daily.runsPlayed < 3) startRun("daily");
      else startRun("free");
    });

    document.getElementById("answerForm").addEventListener("submit", (e) => {
      e.preventDefault();
      handleAnswerSubmission(false);
    });

    document.getElementById("btnNextQuestion").addEventListener("click", advanceAfterFeedback);

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        clearTimers();
        const target = btn.getAttribute("data-nav");
        if (target === "screenGarage") renderGarage();
        if (target === "screenLogbook") renderLogbook();
        if (target === "screenObjectives") renderObjectives();
        if (target === "screenHome") {
          RendererModule.resetDepthImmediate();
          updateDepthBadge(0);
          refreshGlobalUI();
        }
        showScreen(target);
      });
    });

    document.getElementById("btnHomeLogo").addEventListener("click", () => {
      clearTimers();
      RendererModule.resetDepthImmediate();
      updateDepthBadge(0);
      refreshGlobalUI();
      showScreen("screenHome");
    });

    document.getElementById("btnPauseGame").addEventListener("click", () => {
      if (!session || session.locked) return;
      session.paused = true;
      document.getElementById("pauseModal").classList.remove("hidden");
    });

    document.getElementById("btnResumeGame").addEventListener("click", () => {
      if (session) session.paused = false;
      document.getElementById("pauseModal").classList.add("hidden");
      document.getElementById("answerInput").focus();
    });

    document.getElementById("btnQuitToHome").addEventListener("click", () => {
      clearTimers();
      session = null;
      document.getElementById("pauseModal").classList.add("hidden");
      RendererModule.resetDepthImmediate();
      updateDepthBadge(0);
      refreshGlobalUI();
      showScreen("screenHome");
    });

    document.getElementById("btnShareResult").addEventListener("click", async () => {
      if (!session) return;
      const text = `🤿 Bathyscaphe (${StorageModule.getTodayKey()})\nProfondeur : ${session.depth.toLocaleString("fr-FR")} m (${session.correctCount}/7)\nZone atteinte : ${RendererModule.getZoneForDepth(session.depth).name}`;
      try {
        await navigator.clipboard.writeText(text);
        document.getElementById("shareFeedback").textContent = "Résumé copié dans le presse-papiers !";
      } catch {
        document.getElementById("shareFeedback").textContent = text;
      }
    });

    document.getElementById("btnToggleMute").addEventListener("click", () => {
      state.audio.muted = !state.audio.muted;
      StorageModule.save(state);
      refreshGlobalUI();
    });

    document.getElementById("volumeSlider").addEventListener("input", (e) => {
      state.audio.volume = parseFloat(e.target.value);
      state.audio.muted = state.audio.volume === 0;
      StorageModule.save(state);
      refreshGlobalUI();
    });

    document.getElementById("btnResetSave").addEventListener("click", () => {
      if (confirm("Voulez-vous vraiment effacer toute votre progression locale (crédits, skins, carnet et records) ?")) {
        state = StorageModule.reset();
        refreshGlobalUI();
        alert("Sauvegarde réinitialisée.");
        showScreen("screenHome");
      }
    });
  }

  function init() {
    RendererModule.init();
    refreshGlobalUI();
    updateDepthBadge(0);
    bindEvents();
  }

  return { init };
})();

document.addEventListener("DOMContentLoaded", () => {
  GameController.init();
});
