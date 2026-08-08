(function () {
  const STORAGE_KEY = "murimBattleRoyale.settings.v1";
  const AudioContextRef = window.AudioContext || window.webkitAudioContext;

  const techniqueDeck = {
    sword: [
      { name: "Twin Dragon Sword Dance", effect: "arc", color: "#ffd9a3" },
      { name: "Thunderclap Sword Draw", effect: "wave", color: "#f6f0c9" },
      { name: "Frostbind Sword Style", effect: "arc", color: "#bde5ff" }
    ],
    spear: [
      { name: "Skybreaker Spear Thrust", effect: "pierce", color: "#ffc891" },
      { name: "Serpent Coil Grip", effect: "pierce", color: "#ffe2b1" },
      { name: "Stormpierce Formation", effect: "wave", color: "#ffd39f" }
    ],
    dagger: [
      { name: "Silent Wind Dagger Flurry", effect: "dash", color: "#ffe3cc" },
      { name: "Formless Shadow Step", effect: "dash", color: "#d8e2ff" },
      { name: "Moonless Veil Cut", effect: "arc", color: "#f6e6ff" }
    ],
    hammer: [
      { name: "Mountain Breaker Hammer", effect: "smash", color: "#ffd1a2" },
      { name: "Falling Thunder Maul", effect: "smash", color: "#ffc39d" },
      { name: "Earthquake Forge Strike", effect: "smash", color: "#ffdba8" }
    ],
    staff: [
      { name: "Whirlwind Staff Wheel", effect: "sweep", color: "#ffe2bf" },
      { name: "Iron Rod Cyclone", effect: "sweep", color: "#f2deb6" },
      { name: "Heaven Gate Pole Crush", effect: "wave", color: "#ffe9ca" },
      { name: "Blazing Phoenix Fireball", effect: "fireball", color: "#ff7c3f" },
      { name: "Frost Lantern Orb", effect: "orb", color: "#9ed4ff" }
    ],
    axe: [
      { name: "Crimson Crescent Cleave", effect: "arc", color: "#ffbea8" },
      { name: "Bloodwind Axe Spiral", effect: "smash", color: "#ffc8b4" },
      { name: "War Axe Horizon Split", effect: "pierce", color: "#ffd0ba" }
    ],
    mace: [
      { name: "Meteor Mace Descent", effect: "smash", color: "#ffd5b4" },
      { name: "Iron Star Break", effect: "smash", color: "#ffd9c3" },
      { name: "Temple Bell Crusher", effect: "blast", color: "#ffcf9a" }
    ],
    halberd: [
      { name: "Azure Moon Halberd Sweep", effect: "sweep", color: "#d2eaff" },
      { name: "Dragon Fang Crescent", effect: "arc", color: "#dff1ff" },
      { name: "Sky Halberd Impalement", effect: "pierce", color: "#e7f5ff" }
    ],
    chain: [
      { name: "Phantom Chain Whip", effect: "chain", color: "#f8d9ff" },
      { name: "Serpent Iron Lash", effect: "chain", color: "#f3c9ff" },
      { name: "Moon Hook Snare", effect: "dash", color: "#ebd8ff" }
    ],
    dual: [
      { name: "Twin Fang Crosscut", effect: "arc", color: "#ffe7c9" },
      { name: "Mirrored Shadow Carve", effect: "dash", color: "#ffefd9" },
      { name: "Dual Saber Tempest", effect: "sweep", color: "#fff0d0" }
    ],
    fist: [
      { name: "Solar Burst Palm", effect: "blast", color: "#ffd6ad" },
      { name: "Crimson Lotus Fist", effect: "blast", color: "#ffb7a9" },
      { name: "Collapsing Mountain Fist", effect: "blast", color: "#ffc18f" },
      { name: "Inferno Dragon Palm", effect: "fireball", color: "#ff6f3a" }
    ],
    bow: [
      { name: "Piercing Falcon Arrow", effect: "pierce", color: "#ffe2a6", ammoCost: 1 },
      { name: "Sky String Volley", effect: "wave", color: "#f6e8bf", ammoCost: 1 },
      { name: "Moonchaser Feather Shot", effect: "dash", color: "#efe0ba", ammoCost: 1 },
      { name: "Sunflare Comet Shot", effect: "fireball", color: "#ff9f5a", ammoCost: 1 }
    ],
    gun: [
      { name: "Iron Rain Burst", effect: "bullet", color: "#ffd19d", ammoCost: 1 },
      { name: "Thunderline Shot", effect: "bullet", color: "#ffe8c0", ammoCost: 1 },
      { name: "Dragonfire Round", effect: "fireball", color: "#ff8d63", ammoCost: 1 }
    ],
    summoner: [
      { name: "Spirit Wolf Pact", effect: "summon", color: "#bcd7ff" },
      { name: "Vermilion Crow Swarm", effect: "summon", color: "#ffb19a" },
      { name: "Heavenly Guardian Manifest", effect: "summon", color: "#d5c1ff" }
    ],
    any: [
      { name: "Phantom Overdrive", effect: "wave", color: "#f4c7a1" },
      { name: "Iron Skin Body Technique", effect: "blast", color: "#ffe0b0" },
      { name: "Hollow Echo Strike", effect: "dash", color: "#e6e6ff" },
      { name: "Void Piercing Finger", effect: "pierce", color: "#fcebc0" },
      { name: "Blackflame Palm", effect: "blast", color: "#ffb08c" },
      { name: "Falling Star Kick", effect: "arc", color: "#ffe4b6" },
      { name: "Rending Sky Wheel", effect: "sweep", color: "#f7dfb8" },
      { name: "Heavenfire Sphere", effect: "fireball", color: "#ff7b4f" },
      { name: "Thunder Orb Detonation", effect: "orb", color: "#bdd7ff" }
    ]
  };

  const eliminationVerbs = [
    "is sent crashing through a stone pillar by",
    "collapses, internal energy shattered, defeated by",
    "is knocked out of the arena by",
    "yields after being cornered by",
    "is struck down by",
    "loses footing and falls to",
    "is disarmed and overwhelmed by"
  ];

  const blockVerbs = [
    "raises a guard and blocks",
    "deflects the strike from",
    "absorbs the blow and stands against",
    "locks weapons with",
    "guards at the last instant against"
  ];

  const parryVerbs = [
    "parries perfectly and counters",
    "turns the blade and outplays",
    "reads the attack and redirects",
    "breaks timing and checks",
    "snaps into a counter-parry against"
  ];

  const ambientLines = [
    "The ground trembles as energy surges through the arena.",
    "Dust and debris fill the air.",
    "A tense silence falls before the next clash.",
    "Sparks of power crackle between combatants.",
    "The crowd holds its breath.",
    "Blades flash under the moonlight.",
    "Shockwaves ripple out and carve lines in the dust.",
    "A violent energy tide sweeps across the arena floor."
  ];

  const sects = [
    "Neon Nomads", "Iron Vanguard", "Crimson Orbit",
    "Shadow Drift", "Arcline Union", "Storm Circuit"
  ];

  const robePalettes = [
    ["#aa7c33", "#6f3e1f"], ["#6282a5", "#33485f"], ["#7f4747", "#492222"],
    ["#5d7769", "#2f473e"], ["#7f5f9b", "#4a355f"], ["#a85f3f", "#5d3323"]
  ];
  const skinPalette = [
    "#f6d9bf", "#efceb0", "#e5c3a1", "#dcb48f", "#d2a37f", "#c7926c",
    "#ba845f", "#ad7755", "#9f694c", "#905d43", "#835238", "#75482f",
    "#6b3f2a", "#5f3725", "#573120", "#f1d0b2", "#e2b996", "#c48763"
  ];

  const hairStyles = ["topknot", "long", "short"];
  const weaponStyles = ["sword", "spear", "dagger", "hammer", "staff", "axe", "mace", "halberd", "chain", "dual", "fist", "bow", "gun"];
  const hatStyles = ["none", "straw", "conical", "headband", "hood"];
  const clothStyles = ["robe", "vest", "armor", "sash"];
  const pantsStyles = ["plain", "wrap", "guard"];
  const rangedWeapons = new Set(["staff", "bow", "gun"]);
  const ammoWeapons = new Set(["bow", "gun"]);

  const classProfiles = {
    BladeDancer: { blockMod: -0.01, parryMod: 0.1, ammoBonus: 0, summonCharges: 0 },
    Guardian: { blockMod: 0.12, parryMod: 0.02, ammoBonus: 0, summonCharges: 0 },
    Assassin: { blockMod: -0.03, parryMod: 0.08, ammoBonus: 0, summonCharges: 0 },
    Archer: { blockMod: -0.04, parryMod: -0.02, ammoBonus: 4, summonCharges: 0 },
    Gunner: { blockMod: -0.02, parryMod: -0.02, ammoBonus: 6, summonCharges: 0 },
    Summoner: { blockMod: -0.03, parryMod: 0.04, ammoBonus: 0, summonCharges: 3 },
    Monk: { blockMod: 0.04, parryMod: 0.05, ammoBonus: 0, summonCharges: 0 },
    Berserker: { blockMod: 0.02, parryMod: -0.05, ammoBonus: 0, summonCharges: 0 }
  };

  const clashModifiers = [
    {
      id: "frenzy",
      label: "Frenzy",
      chance: 0.08,
      apply: () => ({ forceHit: true, speedMult: 0.92 })
    },
    {
      id: "iron-guard",
      label: "Iron Guard",
      chance: 0.08,
      apply: () => ({ forceDefense: true, speedMult: 1.06 })
    },
    {
      id: "ammo-cache",
      label: "Ammo Cache",
      chance: 0.07,
      apply: (winner) => {
        if (!ammoWeapons.has(winner.look.weapon)) {
          return null;
        }
        const bonusAmmo = winner.look.weapon === "gun" ? 2 : 1;
        return { bonusAmmo, speedMult: 1, instantLog: `Ammo Cache! ${winner.name} gains +${bonusAmmo} ${winner.look.weapon === "gun" ? "bullets" : "arrows"}.` };
      }
    },
    {
      id: "summon-echo",
      label: "Summon Echo",
      chance: 0.06,
      apply: (winner) => {
        if (winner.classType !== "Summoner") {
          return null;
        }
        return { bonusSummon: 1, speedMult: 1.02, instantLog: `Summon Echo! ${winner.name} gains +1 summon charge.` };
      }
    }
  ];

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function rollClashModifier(winner) {
    for (let i = 0; i < clashModifiers.length; i += 1) {
      const modifier = clashModifiers[i];
      if (Math.random() < modifier.chance) {
        const payload = modifier.apply(winner);
        if (payload) {
          return {
            id: modifier.id,
            label: modifier.label,
            ...payload
          };
        }
      }
    }
    return null;
  }

  function withAlpha(hex, alpha) {
    const clean = hex.replace("#", "");
    const normalized = clean.length === 3
      ? clean.split("").map((ch) => ch + ch).join("")
      : clean;
    const int = Number.parseInt(normalized, 16);
    const r = (int >> 16) & 255;
    const g = (int >> 8) & 255;
    const b = int & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function chooseClassType(weapon) {
    if (weapon === "bow") {
      return Math.random() < 0.28 ? "Summoner" : "Archer";
    }
    if (weapon === "gun") {
      return Math.random() < 0.18 ? "Summoner" : "Gunner";
    }
    if (["staff", "fist"].includes(weapon)) {
      return Math.random() < 0.34 ? "Summoner" : "Monk";
    }
    if (["hammer", "axe", "mace"].includes(weapon)) {
      return Math.random() < 0.58 ? "Guardian" : "Berserker";
    }
    if (["dagger", "dual", "chain"].includes(weapon)) {
      return "Assassin";
    }
    if (["sword", "spear", "halberd"].includes(weapon)) {
      return "BladeDancer";
    }
    return "Monk";
  }

  function getClassProfile(classType) {
    return classProfiles[classType] || classProfiles.Monk;
  }

  function getInitialAmmo(weapon, classType) {
    const classBonus = getClassProfile(classType).ammoBonus || 0;
    if (weapon === "bow") {
      return 6 + classBonus;
    }
    if (weapon === "gun") {
      return 8 + classBonus;
    }
    return 0;
  }

  function getResourceLabel(fighter) {
    const tags = [];
    if (fighter.look.weapon === "bow") {
      tags.push(`Arrow ${fighter.ammo}`);
    }
    if (fighter.look.weapon === "gun") {
      tags.push(`Bullet ${fighter.ammo}`);
    }
    if (fighter.classType === "Summoner") {
      tags.push(`Summon ${fighter.summonCharges}`);
    }
    return tags.join(" | ");
  }

  function updateFighterResourceTag(fighter) {
    const node = arenaFighterNodes.get(fighter.id) || document.getElementById(`arena-fighter-${fighter.id}`);
    if (!node) {
      return;
    }
    const tag = node.querySelector(".resource-tag");
    if (!tag) {
      return;
    }
    tag.textContent = getResourceLabel(fighter);
    tag.style.display = tag.textContent ? "inline" : "none";
  }

  function chooseTechnique(fighter) {
    const weapon = fighter.look.weapon;

    if (fighter.classType === "Summoner" && fighter.summonCharges > 0 && Math.random() < 0.34) {
      return pick(techniqueDeck.summoner);
    }

    if (ammoWeapons.has(weapon) && fighter.ammo <= 0) {
      return weapon === "gun"
        ? { name: "Gunstock Crush", effect: "smash", color: "#e5d4bd", ammoCost: 0 }
        : { name: "Bow Limb Strike", effect: "dash", color: "#eedfc8", ammoCost: 0 };
    }

    const weaponPool = techniqueDeck[weapon] || [];
    const pool = [
      ...weaponPool,
      ...techniqueDeck.any
    ];

    if (ammoWeapons.has(weapon)) {
      return pick(weaponPool.length > 0 ? weaponPool : pool);
    }

    return pick(pool);
  }

  function buildCosmetics(index) {
    const hat = Math.random() < 0.72
      ? pick(hatStyles.slice(1))
      : "none";
    const cloth = clothStyles[index % clothStyles.length];
    const pants = Math.random() < 0.7
      ? pick(pantsStyles)
      : "plain";
    return { hat, cloth, pants };
  }

  function buildSkinToneSet(count) {
    const shuffled = shuffle(skinPalette);
    const tones = [];
    for (let i = 0; i < count; i += 1) {
      tones.push(shuffled[i % shuffled.length]);
    }
    return tones;
  }

  function getAttackProfile(weapon) {
    if (weapon === "gun") {
      return {
        type: "ranged",
        preferredMinDistance: 22,
        preferredMaxDistance: 42
      };
    }

    if (weapon === "bow") {
      return {
        type: "ranged",
        preferredMinDistance: 18,
        preferredMaxDistance: 38
      };
    }

    if (rangedWeapons.has(weapon)) {
      return {
        type: "ranged",
        preferredMinDistance: 15,
        preferredMaxDistance: 35
      };
    }

    return {
      type: "melee",
      preferredMinDistance: 0,
      preferredMaxDistance: 10
    };
  }

  function resolveDefenseOutcome(defenderWeapon, defenderClassType, attemptCount) {
    if (attemptCount >= 3) {
      return "hit";
    }

    const reducer = Math.max(0.2, 1 - (attemptCount * 0.36));
    let blockChance = 0.2;
    let parryChance = 0.1;

    if (["shield", "staff", "hammer", "mace"].includes(defenderWeapon)) {
      blockChance += 0.08;
    }
    if (["sword", "dagger", "dual", "halberd"].includes(defenderWeapon)) {
      parryChance += 0.08;
    }
    if (["bow"].includes(defenderWeapon)) {
      blockChance -= 0.06;
      parryChance -= 0.04;
    }

    const profile = getClassProfile(defenderClassType);
    blockChance += profile.blockMod || 0;
    parryChance += profile.parryMod || 0;

    blockChance = Math.max(0, blockChance * reducer);
    parryChance = Math.max(0, parryChance * reducer);

    const roll = Math.random();
    if (roll < parryChance) {
      return "parry";
    }
    if (roll < parryChance + blockChance) {
      return "block";
    }
    return "hit";
  }

  function getMovementBounds(fighter) {
    if (fighter?.canFly) {
      return {
        minX: 10,
        maxX: 90,
        minY: 24,
        maxY: 58
      };
    }

    return {
      minX: 8,
      maxX: 92,
      minY: 62,
      maxY: 69
    };
  }

  function getFxScale() {
    if (fighters.length >= 14) {
      return 0.5;
    }
    if (fighters.length >= 10) {
      return 0.68;
    }
    if (fighters.length >= 7) {
      return 0.82;
    }
    return 1;
  }

  function getFightQuality() {
    if (fighters.length >= 14) {
      return {
        particleMult: 0.52,
        comboMult: 0.58,
        allowAfterimage: false,
        allowGroundDust: false,
        showSkillLabel: false
      };
    }
    if (fighters.length >= 10) {
      return {
        particleMult: 0.72,
        comboMult: 0.78,
        allowAfterimage: true,
        allowGroundDust: true,
        showSkillLabel: true
      };
    }
    return {
      particleMult: 1,
      comboMult: 1,
      allowAfterimage: true,
      allowGroundDust: true,
      showSkillLabel: true
    };
  }

  function getMaxFxNodes() {
    if (fighters.length >= 14) {
      return 130;
    }
    if (fighters.length >= 10) {
      return 180;
    }
    return 260;
  }

  let fighters = [];
  let durationSeconds = 60;
  let clashDurationMs = 900;
  const activeTimers = [];
  const pausedTimers = [];
  const arenaFighterNodes = new Map();
  const activeFxNodes = new Set();
  let countdownIntervalId = null;
  let battleEndsAt = 0;
  let remainingBattleMs = 0;
  let movementIntervalId = null;
  let isBattlePaused = false;
  let soundEnabled = true;
  let soundVolume = 0.7;
  let lastWinnerId = null;
  let currentWinnerStreak = 0;
  let audioCtx = null;
  let audioMasterGain = null;
  let noiseBuffer = null;
  let lastUiSoundAt = 0;
  let lastAttackSoundAt = 0;

  const setupScreen = document.getElementById("setupScreen");
  const battleScreen = document.getElementById("battleScreen");
  const resultsScreen = document.getElementById("resultsScreen");

  const namesInput = document.getElementById("namesInput");
  const countInput = document.getElementById("countInput");
  const durationInput = document.getElementById("durationInput");
  const clashTimeInput = document.getElementById("clashTimeInput");
  const startBtn = document.getElementById("startBtn");
  const setupError = document.getElementById("setupError");
  const setupPlayerCount = document.getElementById("setupPlayerCount");
  const battleFeed = document.getElementById("battleFeed");
  const fullScreenBtn = document.getElementById("fullScreenBtn");
  const exitFullScreenBtn = document.getElementById("exitFullScreenBtn");
  const stopBattleBtn = document.getElementById("stopBattleBtn");
  const backToMenuBtn = document.getElementById("backToMenuBtn");
  const soundToggleBtn = document.getElementById("soundToggleBtn");
  const soundVolumeInput = document.getElementById("soundVolumeInput");
  const soundVolumeValue = document.getElementById("soundVolumeValue");

  const arenaFullscreenRoot = document.getElementById("arenaFullscreenRoot");
  const arenaStage = document.getElementById("arenaStage");
  const battlePlayerLeft = document.getElementById("battlePlayerLeft");
  const battleTimer = document.getElementById("battleTimer");

  const winnerBanner = document.getElementById("winnerBanner");
  const resultOrder = document.getElementById("resultOrder");
  const raceAgainBtn = document.getElementById("raceAgainBtn");
  const newRaceBtn = document.getElementById("newRaceBtn");

  function createNoiseBuffer(ctx, durationSeconds) {
    const frameCount = Math.max(1, Math.floor(ctx.sampleRate * durationSeconds));
    const buffer = ctx.createBuffer(1, frameCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < frameCount; i += 1) {
      data[i] = (Math.random() * 2) - 1;
    }
    return buffer;
  }

  function ensureAudioContext() {
    if (!AudioContextRef) {
      return null;
    }

    if (!audioCtx) {
      audioCtx = new AudioContextRef();
      audioMasterGain = audioCtx.createGain();
      audioMasterGain.gain.setValueAtTime(soundEnabled ? soundVolume : 0, audioCtx.currentTime);
      audioMasterGain.connect(audioCtx.destination);
      noiseBuffer = createNoiseBuffer(audioCtx, 0.28);
    }

    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    return audioCtx;
  }

  function clamp01(value) {
    return Math.min(1, Math.max(0, value));
  }

  function applyAudioMasterVolume() {
    if (!audioCtx || !audioMasterGain) {
      return;
    }
    const target = soundEnabled ? soundVolume : 0;
    audioMasterGain.gain.setValueAtTime(target, audioCtx.currentTime);
  }

  function playTone({
    freq = 440,
    freqEnd = freq,
    duration = 0.14,
    volume = 0.05,
    type = "sine",
    when = 0
  }) {
    if (!soundEnabled || soundVolume <= 0) {
      return;
    }

    const ctx = ensureAudioContext();
    if (!ctx) {
      return;
    }

    const now = ctx.currentTime + Math.max(0, when);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(30, freq), now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), now + Math.max(0.03, duration));

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume), now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.03, duration));

    osc.connect(gain);
    gain.connect(audioMasterGain || ctx.destination);
    osc.start(now);
    osc.stop(now + Math.max(0.04, duration + 0.02));
  }

  function playNoise({
    duration = 0.12,
    volume = 0.04,
    lowpass = 2600,
    when = 0
  }) {
    if (!soundEnabled || soundVolume <= 0) {
      return;
    }

    const ctx = ensureAudioContext();
    if (!ctx || !noiseBuffer) {
      return;
    }

    const now = ctx.currentTime + Math.max(0, when);
    const source = ctx.createBufferSource();
    source.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(lowpass, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume), now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.04, duration));

    source.connect(filter);
    filter.connect(gain);
    gain.connect(audioMasterGain || ctx.destination);
    source.start(now);
    source.stop(now + Math.max(0.05, duration + 0.02));
  }

  function playSfx(type, detail = {}) {
    if (!soundEnabled) {
      return;
    }

    const nowMs = performance.now();
    if (type === "ui-click") {
      if (nowMs - lastUiSoundAt < 45) {
        return;
      }
      lastUiSoundAt = nowMs;
      playTone({ freq: 620, freqEnd: 460, duration: 0.06, volume: 0.028, type: "triangle" });
      return;
    }

    if (type === "attack") {
      if (nowMs - lastAttackSoundAt < 90) {
        return;
      }
      lastAttackSoundAt = nowMs;
      const effect = detail.effect || "arc";
      if (effect === "fireball") {
        playTone({ freq: 170, freqEnd: 88, duration: 0.2, volume: 0.05, type: "sawtooth" });
        playNoise({ duration: 0.12, volume: 0.03, lowpass: 2200, when: 0.02 });
      } else if (effect === "bullet") {
        playTone({ freq: 980, freqEnd: 760, duration: 0.06, volume: 0.034, type: "square" });
        playNoise({ duration: 0.05, volume: 0.018, lowpass: 3000, when: 0.01 });
      } else if (effect === "orb") {
        playTone({ freq: 460, freqEnd: 300, duration: 0.2, volume: 0.04, type: "sine" });
        playTone({ freq: 720, freqEnd: 520, duration: 0.16, volume: 0.02, type: "triangle", when: 0.02 });
      } else if (effect === "summon") {
        playTone({ freq: 310, freqEnd: 190, duration: 0.18, volume: 0.032, type: "triangle" });
        playTone({ freq: 620, freqEnd: 470, duration: 0.15, volume: 0.02, type: "sine", when: 0.035 });
      } else if (effect === "pierce") {
        playTone({ freq: 780, freqEnd: 1060, duration: 0.1, volume: 0.035, type: "square" });
      } else if (effect === "dash") {
        playTone({ freq: 290, freqEnd: 650, duration: 0.1, volume: 0.03, type: "triangle" });
      } else if (effect === "smash" || effect === "blast") {
        playTone({ freq: 130, freqEnd: 70, duration: 0.18, volume: 0.045, type: "square" });
        playNoise({ duration: 0.1, volume: 0.032, lowpass: 1600, when: 0.01 });
      } else {
        playTone({ freq: 420, freqEnd: 290, duration: 0.11, volume: 0.03, type: "triangle" });
      }
      return;
    }

    if (type === "impact") {
      const heavy = Boolean(detail.heavy);
      playTone({ freq: heavy ? 120 : 180, freqEnd: heavy ? 62 : 90, duration: heavy ? 0.2 : 0.14, volume: heavy ? 0.06 : 0.042, type: "square" });
      playNoise({ duration: heavy ? 0.14 : 0.09, volume: heavy ? 0.04 : 0.026, lowpass: heavy ? 1800 : 2300 });
      return;
    }

    if (type === "block") {
      playTone({ freq: 300, freqEnd: 220, duration: 0.08, volume: 0.032, type: "triangle" });
      playTone({ freq: 520, freqEnd: 420, duration: 0.06, volume: 0.02, type: "sine", when: 0.01 });
      return;
    }

    if (type === "parry") {
      playTone({ freq: 820, freqEnd: 1160, duration: 0.07, volume: 0.03, type: "square" });
      playTone({ freq: 640, freqEnd: 820, duration: 0.08, volume: 0.018, type: "triangle", when: 0.015 });
      return;
    }

    if (type === "battle-start") {
      playTone({ freq: 294, freqEnd: 294, duration: 0.12, volume: 0.05, type: "triangle" });
      playTone({ freq: 392, freqEnd: 392, duration: 0.12, volume: 0.046, type: "triangle", when: 0.08 });
      playTone({ freq: 494, freqEnd: 494, duration: 0.16, volume: 0.05, type: "triangle", when: 0.16 });
      return;
    }

    if (type === "pause") {
      playTone({ freq: 360, freqEnd: 240, duration: 0.08, volume: 0.03, type: "sine" });
      return;
    }

    if (type === "resume") {
      playTone({ freq: 250, freqEnd: 380, duration: 0.08, volume: 0.03, type: "sine" });
      return;
    }

    if (type === "eliminated") {
      playTone({ freq: 230, freqEnd: 84, duration: 0.22, volume: 0.04, type: "triangle" });
      return;
    }

    if (type === "champion") {
      playTone({ freq: 392, freqEnd: 392, duration: 0.15, volume: 0.052, type: "triangle" });
      playTone({ freq: 494, freqEnd: 494, duration: 0.16, volume: 0.052, type: "triangle", when: 0.11 });
      playTone({ freq: 588, freqEnd: 588, duration: 0.2, volume: 0.056, type: "triangle", when: 0.23 });
      return;
    }

    if (type === "streak") {
      playTone({ freq: 510, freqEnd: 630, duration: 0.08, volume: 0.03, type: "triangle" });
      playTone({ freq: 650, freqEnd: 820, duration: 0.1, volume: 0.026, type: "triangle", when: 0.06 });
    }
  }

  function setSoundButtonState() {
    if (!soundToggleBtn) {
      return;
    }
    soundToggleBtn.textContent = soundEnabled ? "Sound: On" : "Sound: Off";
    soundToggleBtn.setAttribute("aria-pressed", soundEnabled ? "true" : "false");
    applyAudioMasterVolume();
  }

  function setSoundVolumeState() {
    const percent = Math.round(clamp01(soundVolume) * 100);
    if (soundVolumeInput) {
      soundVolumeInput.value = String(percent);
    }
    if (soundVolumeValue) {
      soundVolumeValue.textContent = `${percent}%`;
    }
  }

  function setPauseButtonState() {
    if (!stopBattleBtn) {
      return;
    }
    stopBattleBtn.textContent = isBattlePaused ? "Continue Battle" : "Pause Battle";
  }

  function setFullscreenButtonState() {
    if (!fullScreenBtn) {
      return;
    }
    const isFullscreen = Boolean(document.fullscreenElement);
    fullScreenBtn.textContent = isFullscreen ? "Exit Full Screen" : "Full Screen";
    fullScreenBtn.setAttribute("aria-pressed", isFullscreen ? "true" : "false");
  }

  async function toggleFullscreen() {
    if (!arenaFullscreenRoot) {
      return;
    }

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await arenaFullscreenRoot.requestFullscreen();
      }
    } catch {
      // Ignore failures (for example browser policy restrictions).
    } finally {
      setFullscreenButtonState();
    }
  }

  async function exitFullscreenIfActive() {
    if (!document.fullscreenElement) {
      return;
    }
    try {
      await document.exitFullscreen();
    } catch {
      // Ignore failures and continue normal flow.
    } finally {
      setFullscreenButtonState();
    }
  }

  function getDefaultNames() {
    return ["Nova", "Rex", "Mika", "Bolt", "Echo"].join("\n");
  }

  function saveSettings() {
    const durationRaw = durationInput.value.trim();
    const payload = {
      names: namesInput.value,
      count: countInput.value,
      duration: durationRaw,
      durationMode: durationRaw ? "manual" : "auto",
      clashTime: clashTimeInput.value,
      soundEnabled,
      soundVolume
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }

  function loadSettings() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      namesInput.value = getDefaultNames();
      return;
    }

    try {
      const saved = JSON.parse(raw);
      namesInput.value = saved.names || getDefaultNames();
      countInput.value = saved.count || "";
      durationInput.value = saved.durationMode === "manual" ? (saved.duration || "") : "";
      clashTimeInput.value = saved.clashTime || "0.9";
      soundEnabled = saved.soundEnabled !== false;
      if (typeof saved.soundVolume === "number") {
        soundVolume = clamp01(saved.soundVolume);
      }
    } catch {
      namesInput.value = getDefaultNames();
      soundEnabled = true;
      soundVolume = 0.7;
    }
  }

  function formatTime(seconds) {
    const total = Math.max(0, Math.ceil(seconds));
    const mm = String(Math.floor(total / 60)).padStart(2, "0");
    const ss = String(total % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function updateBattleTimer(secondsLeft) {
    if (!battleTimer) {
      return;
    }
    battleTimer.textContent = formatTime(secondsLeft);
  }

  function clearBattleTimer() {
    if (countdownIntervalId !== null) {
      clearInterval(countdownIntervalId);
      countdownIntervalId = null;
    }
    remainingBattleMs = 0;
  }

  function startBattleTimer(totalSeconds) {
    clearBattleTimer();
    battleEndsAt = Date.now() + (totalSeconds * 1000);
    remainingBattleMs = totalSeconds * 1000;
    if (!battleTimer) {
      return;
    }
    updateBattleTimer(totalSeconds);

    countdownIntervalId = setInterval(() => {
      const secondsLeft = Math.max(0, (battleEndsAt - Date.now()) / 1000);
      updateBattleTimer(secondsLeft);
      if (secondsLeft <= 0) {
        clearBattleTimer();
      }
    }, 200);
  }

  function resumeBattleTimerFromRemaining() {
    if (!battleTimer || remainingBattleMs <= 0) {
      return;
    }

    battleEndsAt = Date.now() + remainingBattleMs;
    updateBattleTimer(remainingBattleMs / 1000);

    countdownIntervalId = setInterval(() => {
      const secondsLeft = Math.max(0, (battleEndsAt - Date.now()) / 1000);
      updateBattleTimer(secondsLeft);
      if (secondsLeft <= 0) {
        clearBattleTimer();
      }
    }, 200);
  }

  function showScreen(screen) {
    [setupScreen, battleScreen, resultsScreen].forEach((node) => node.classList.remove("active"));
    screen.classList.add("active");
  }

  function readNames() {
    let names = namesInput.value
      .split("\n")
      .map((n) => n.trim())
      .filter((n) => n.length > 0);

    if (names.length === 0) {
      const count = parseInt(countInput.value, 10);
      if (!count || count < 3) {
        return null;
      }
      names = Array.from({ length: count }, (_, i) => `Fighter ${i + 1}`);
    }

    return names;
  }

  function getSyncedDurationSeconds(fighterCount) {
    const duration = fighterCount * 3;
    return clamp(duration, 4, 300);
  }

  function getDurationForFighterCount(fighterCount) {
    const manualRaw = durationInput.value.trim();
    if (manualRaw.length === 0) {
      return getSyncedDurationSeconds(fighterCount);
    }

    const manual = parseInt(manualRaw, 10);
    if (!manual) {
      return getSyncedDurationSeconds(fighterCount);
    }
    return clamp(manual, 4, 300);
  }

  function getPreviewDurationSeconds() {
    const names = readNames();
    const count = names && names.length > 0 ? names.length : 5;
    return getDurationForFighterCount(count);
  }

  function getSetupPlayerCount() {
    const typedNamesCount = namesInput.value
      .split("\n")
      .map((name) => name.trim())
      .filter((name) => name.length > 0)
      .length;

    if (typedNamesCount > 0) {
      return typedNamesCount;
    }

    const count = parseInt(countInput.value, 10);
    return Number.isFinite(count) && count > 0 ? count : 0;
  }

  function updateSetupPlayerCount() {
    if (!setupPlayerCount) {
      return;
    }
    setupPlayerCount.textContent = `Players detected: ${getSetupPlayerCount()}`;
  }

  function updateBattlePlayerLeft() {
    if (!battlePlayerLeft) {
      return;
    }
    const aliveCount = fighters.filter((fighter) => !fighter.isEliminated).length;
    battlePlayerLeft.textContent = `Left: ${aliveCount}`;
  }

  function shuffle(array) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function clearActiveTimers() {
    while (activeTimers.length > 0) {
      const timer = activeTimers.pop();
      clearTimeout(timer.id);
    }
    while (pausedTimers.length > 0) {
      pausedTimers.pop();
    }
  }

  function appendFxNode(node) {
    while (activeFxNodes.size >= getMaxFxNodes()) {
      const oldest = activeFxNodes.values().next().value;
      if (!oldest) {
        break;
      }
      activeFxNodes.delete(oldest);
      oldest.remove();
    }
    activeFxNodes.add(node);
    arenaStage.appendChild(node);
  }

  function removeFxNode(node) {
    if (!node) {
      return;
    }
    activeFxNodes.delete(node);
    node.remove();
  }

  function clearFxNodes() {
    activeFxNodes.forEach((node) => {
      node.remove();
    });
    activeFxNodes.clear();
  }

  function clearMovementLoop() {
    if (movementIntervalId !== null) {
      clearInterval(movementIntervalId);
      movementIntervalId = null;
    }
  }

  function stopBattleSimulation() {
    clearActiveTimers();
    clearBattleTimer();
    clearMovementLoop();
    clearFxNodes();
    isBattlePaused = false;
    setPauseButtonState();
    arenaStage.classList.remove("battle-paused");
    arenaStage.classList.remove("shake", "cinematic-clash", "speed-lines", "heavy-clash", "hit-stop");
    arenaStage.style.setProperty("--global-aura-boost", "1");
  }

  function pauseBattleSimulation() {
    if (isBattlePaused) {
      return;
    }

    isBattlePaused = true;
    setPauseButtonState();
    arenaStage.classList.add("battle-paused");
    playSfx("pause");

    const now = Date.now();
    remainingBattleMs = Math.max(0, battleEndsAt - now);

    while (activeTimers.length > 0) {
      const timer = activeTimers.pop();
      clearTimeout(timer.id);
      pausedTimers.push({
        fn: timer.fn,
        remainingMs: Math.max(0, timer.runAt - now)
      });
    }

    if (countdownIntervalId !== null) {
      clearInterval(countdownIntervalId);
      countdownIntervalId = null;
    }

    clearMovementLoop();
  }

  function resumeBattleSimulation() {
    if (!isBattlePaused) {
      return;
    }

    isBattlePaused = false;
    setPauseButtonState();
    arenaStage.classList.remove("battle-paused");
    playSfx("resume");

    const pending = pausedTimers.splice(0, pausedTimers.length);
    pending.forEach((timer) => {
      schedule(timer.fn, timer.remainingMs);
    });

    resumeBattleTimerFromRemaining();
    startMovementLoop();
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function applyFighterPosition(fighter) {
    const node = arenaFighterNodes.get(fighter.id) || document.getElementById(`arena-fighter-${fighter.id}`);
    if (!node || node.classList.contains("eliminated")) {
      return;
    }

    node.style.setProperty("--x", `${fighter.posX.toFixed(2)}%`);
    node.style.setProperty("--y", `${fighter.posY.toFixed(2)}%`);
  }

  function prepareAttackPosition(attackerFighter, defenderFighter, profile) {
    if (!attackerFighter || !defenderFighter || !profile) {
      return 0;
    }

    const dx = defenderFighter.posX - attackerFighter.posX;
    const dy = defenderFighter.posY - attackerFighter.posY;
    const distance = Math.max(0.001, Math.hypot(dx, dy));

    const bounds = getMovementBounds(attackerFighter);
    let travel = 0;
    if (profile.type === "melee" && distance > profile.preferredMaxDistance) {
      travel = distance - profile.preferredMaxDistance;
      const ratio = travel / distance;
      attackerFighter.posX = clamp(attackerFighter.posX + (dx * ratio), bounds.minX, bounds.maxX);
      attackerFighter.posY = clamp(attackerFighter.posY + (dy * ratio), bounds.minY, bounds.maxY);
      applyFighterPosition(attackerFighter);
    }

    if (profile.type === "ranged" && distance < profile.preferredMinDistance) {
      travel = profile.preferredMinDistance - distance;
      const ratio = travel / distance;
      attackerFighter.posX = clamp(attackerFighter.posX - (dx * ratio), bounds.minX, bounds.maxX);
      attackerFighter.posY = clamp(attackerFighter.posY - (dy * ratio), bounds.minY, bounds.maxY);
      applyFighterPosition(attackerFighter);
    }

    if (travel <= 0.35) {
      return 0;
    }

    return Math.min(340, 130 + Math.floor(travel * 28));
  }

  function moveAliveFighters() {
    const alive = fighters.filter((fighter) => !fighter.isEliminated);
    if (alive.length <= 1) {
      return;
    }

    const used = alive.map((fighter) => ({ x: fighter.posX, y: fighter.posY }));

    alive.forEach((fighter, index) => {
      if (Math.random() < 0.24) {
        return;
      }

      const bounds = getMovementBounds(fighter);
      const horizontalStep = fighter.canFly ? 8 : 6;
      const verticalStep = fighter.canFly ? 6 : 2;

      let nextX = clamp(fighter.posX + ((Math.random() * horizontalStep) - (horizontalStep / 2)), bounds.minX, bounds.maxX);
      let nextY = clamp(fighter.posY + ((Math.random() * verticalStep) - (verticalStep / 2)), bounds.minY, bounds.maxY);

      for (let attempt = 0; attempt < 4; attempt += 1) {
        const tooClose = used.some((pt, ptIndex) => {
          if (ptIndex === index) {
            return false;
          }
          return Math.hypot(nextX - pt.x, nextY - pt.y) < 8.2;
        });
        if (!tooClose) {
          break;
        }
        nextX = clamp(nextX + ((Math.random() * 10) - 5), bounds.minX, bounds.maxX);
        nextY = clamp(nextY + ((Math.random() * 8) - 4), bounds.minY, bounds.maxY);
      }

      fighter.posX = nextX;
      fighter.posY = nextY;
      used[index] = { x: nextX, y: nextY };
      applyFighterPosition(fighter);
    });
  }

  function startMovementLoop() {
    clearMovementLoop();
    const interval = fighters.length >= 12 ? 620 : fighters.length >= 8 ? 540 : 460;
    movementIntervalId = setInterval(moveAliveFighters, interval);
  }

  function schedule(fn, delayMs) {
    if (isBattlePaused) {
      pausedTimers.push({
        fn,
        remainingMs: Math.max(0, delayMs)
      });
      return null;
    }

    const entry = {
      id: null,
      fn,
      runAt: Date.now() + delayMs
    };

    entry.id = setTimeout(() => {
      const idx = activeTimers.indexOf(entry);
      if (idx >= 0) {
        activeTimers.splice(idx, 1);
      }
      fn();
    }, delayMs);

    activeTimers.push(entry);
    return entry.id;
  }

  function startBattle() {
    stopBattleSimulation();
    isBattlePaused = false;
    setPauseButtonState();
    lastWinnerId = null;
    currentWinnerStreak = 0;

    if (battleFeed) {
      battleFeed.innerHTML = "";
    }

    const shuffled = shuffle(fighters);
    shuffled.forEach((fighter, index) => {
      fighter.finishRank = fighters.length - index;
      fighter.isEliminated = false;
      fighter.ammo = getInitialAmmo(fighter.look.weapon, fighter.classType);
      fighter.summonCharges = getClassProfile(fighter.classType).summonCharges || 0;
      const pos = placePosition(index, fighters.length, fighter);
      fighter.posX = pos.x;
      fighter.posY = pos.y;
    });

    renderArenaFighters();
    startMovementLoop();
    showScreen(battleScreen);
    playSfx("battle-start");
    updateBattlePlayerLeft();
    startBattleTimer(durationSeconds);
    logLine(`Arena gates open. ${fighters.length} fighters step onto the battlefield.`, "final");

    const eliminationOrder = fighters
      .filter((f) => f.finishRank > 1)
      .sort((a, b) => b.finishRank - a.finishRank);

    const totalEvents = eliminationOrder.length;
    const baseIntervalMs = Math.max((durationSeconds * 1000) / (totalEvents + 1), 420);
    const intervalMs = Math.max(baseIntervalMs, clashDurationMs + 220);
    const defenseAttemptCounts = new Map();
    let eventIndex = 0;
    let alive = fighters.slice();

    const runEvent = () => {
      if (eventIndex >= totalEvents) {
        const champion = fighters.find((f) => f.finishRank === 1);
        const championNode = document.getElementById(`arena-fighter-${champion.id}`);
        if (championNode) {
          championNode.classList.add("champion");
        }
        clearBattleTimer();
        clearMovementLoop();
        createVictoryCelebration(champion);
        playSfx("champion");
        logLine(`${champion.name} stands alone as the arena falls silent. Ultimate battle champion.`, "final");
        schedule(showResults, 1000);
        return;
      }

      const eliminated = eliminationOrder[eventIndex];
      alive = alive.filter((f) => f.id !== eliminated.id);

      const possibleWinners = alive.length > 0 ? alive : [fighters.find((f) => f.finishRank === 1)];
      const winner = pick(possibleWinners);
      const defenseAttempts = defenseAttemptCounts.get(eliminated.id) || 0;
      const clashModifier = rollClashModifier(winner);
      const chosenTechnique = chooseTechnique(winner);
      const classProfile = getClassProfile(winner.classType);
      if (ammoWeapons.has(winner.look.weapon)) {
        const ammoCost = Math.max(0, chosenTechnique?.ammoCost || 0);
        winner.ammo = Math.max(0, winner.ammo - ammoCost);
      }
      if (chosenTechnique?.effect === "summon" && winner.classType === "Summoner" && winner.summonCharges > 0) {
        winner.summonCharges = Math.max(0, winner.summonCharges - 1);
      }

      if (clashModifier?.bonusAmmo) {
        winner.ammo += clashModifier.bonusAmmo;
      }

      if (clashModifier?.bonusSummon && winner.classType === "Summoner") {
        winner.summonCharges += clashModifier.bonusSummon;
      }

      updateFighterResourceTag(winner);

      let defenseOutcome = resolveDefenseOutcome(eliminated.look.weapon, eliminated.classType, defenseAttempts);
      if (clashModifier?.forceHit) {
        defenseOutcome = "hit";
      } else if (clashModifier?.forceDefense && defenseOutcome === "hit") {
        defenseOutcome = Math.random() < 0.54 ? "block" : "parry";
      }

      const summonerGuardBreak = chosenTechnique?.effect === "summon"
        && winner.classType === "Summoner"
        && Math.random() < (0.42 + (classProfile.parryMod || 0));
      if (summonerGuardBreak && defenseOutcome !== "hit") {
        defenseOutcome = "hit";
      }

      const profileWeapon = ammoWeapons.has(winner.look.weapon) && (chosenTechnique?.ammoCost || 0) <= 0
        ? "fist"
        : winner.look.weapon;
      const attackProfile = getAttackProfile(profileWeapon);
      const clashTimeline = animateClash(
        winner.id,
        eliminated.id,
        Math.max(320, Math.floor(clashDurationMs * (clashModifier?.speedMult || 1))),
        chosenTechnique,
        attackProfile,
        defenseOutcome
      );
      const resolutionDelay = Math.max(220, Math.floor(clashTimeline.impactMs));

      schedule(() => {
        if (clashModifier?.label) {
          logLine(`Modifier: ${clashModifier.label}`, "final");
        }
        if (clashModifier?.instantLog) {
          logLine(clashModifier.instantLog);
        }

        if (clashTimeline.outcome === "block") {
          defenseAttemptCounts.set(eliminated.id, defenseAttempts + 1);
          logLine(`${eliminated.name} ${pick(blockVerbs)} ${winner.name}'s ${chosenTechnique.name}.`);
          schedule(runEvent, Math.max(180, Math.floor(intervalMs * 0.55)));
          return;
        }

        if (clashTimeline.outcome === "parry") {
          defenseAttemptCounts.set(eliminated.id, defenseAttempts + 1);
          logLine(`${eliminated.name} ${pick(parryVerbs)} ${winner.name}'s ${chosenTechnique.name}.`);
          schedule(runEvent, Math.max(180, Math.floor(intervalMs * 0.52)));
          return;
        }

        defenseAttemptCounts.delete(eliminated.id);
        if (summonerGuardBreak) {
          logLine(`${winner.name}'s summon breaks through and catches ${eliminated.name} off guard.`);
        }

        if (lastWinnerId === winner.id) {
          currentWinnerStreak += 1;
        } else {
          lastWinnerId = winner.id;
          currentWinnerStreak = 1;
        }

        if (currentWinnerStreak >= 2) {
          playSfx("streak");
          logLine(`${winner.name} is on a streak x${currentWinnerStreak}!`, "final");
        }

        logLine(
          `${eliminated.name} ${pick(eliminationVerbs)} ${winner.name}'s ${chosenTechnique.name}.`,
          "elim"
        );

        if (Math.random() < 0.34 && eventIndex < totalEvents - 1) {
          logLine(pick(ambientLines));
        }

        markEliminated(eliminated.id);
        eventIndex += 1;
        schedule(runEvent, Math.max(180, intervalMs - Math.floor(clashDurationMs * 0.45)));
      }, resolutionDelay);
    };

    runEvent();
  }

  function markEliminated(id) {
    const fighter = fighters.find((item) => item.id === id);
    if (fighter) {
      fighter.isEliminated = true;
    }
    playSfx("eliminated");
    updateBattlePlayerLeft();

    const arenaItem = document.getElementById(`arena-fighter-${id}`);
    if (arenaItem) {
      arenaItem.classList.add("dying");
      schedule(() => {
        arenaFighterNodes.delete(id);
        arenaItem.remove();
      }, 680);
    }
  }

  function placePosition(index, total, fighter) {
    const spread = Math.max(total - 1, 1);
    const baseX = 12 + ((index / spread) * 76);
    const jitterX = (Math.random() * 6) - 3;
    const bounds = getMovementBounds(fighter);
    const x = clamp(baseX + jitterX, bounds.minX, bounds.maxX);

    if (fighter?.canFly) {
      const flyBand = bounds.maxY - bounds.minY;
      const y = bounds.minY + ((index % 3) / 3) * flyBand + (Math.random() * 5);
      return { x, y: clamp(y, bounds.minY, bounds.maxY) };
    }

    const y = bounds.minY + (Math.random() * (bounds.maxY - bounds.minY));
    return { x, y };
  }

  function renderArenaFighters() {
    arenaStage.innerHTML = "";
    arenaFighterNodes.clear();
    clearFxNodes();
    const environment = document.createElement("div");
    environment.className = "arena-environment";
    environment.setAttribute("aria-hidden", "true");
    environment.innerHTML = `
      <span class="env-layer env-clouds"></span>
      <span class="env-layer env-wind"></span>
      <span class="env-layer env-fortress"></span>
      <span class="env-layer env-temples"></span>
      <span class="env-layer env-water"></span>
      <span class="env-layer env-banners"></span>
      <span class="env-layer env-embers"></span>
      <span class="env-layer env-foreground"></span>
    `;
    arenaStage.appendChild(environment);

    const fragment = document.createDocumentFragment();
    fighters.forEach((fighter, index) => {
      const pos = {
        x: Number.isFinite(fighter.posX) ? fighter.posX : placePosition(index, fighters.length, fighter).x,
        y: Number.isFinite(fighter.posY) ? fighter.posY : placePosition(index, fighters.length, fighter).y
      };
      const node = document.createElement("div");
      node.className = `arena-fighter style-${fighter.look.weapon} class-${fighter.classType.toLowerCase()} ${fighter.canFly ? "flying" : "grounded"} ${fighter.look.hasAura ? "has-aura" : "no-aura"} ${fighter.look.hasWings ? "has-wings" : ""} hat-${fighter.look.hat} cloth-${fighter.look.cloth} pants-${fighter.look.pants}`;
      node.id = `arena-fighter-${fighter.id}`;
      node.style.setProperty("--x", `${pos.x}%`);
      node.style.setProperty("--y", `${pos.y}%`);
      node.style.setProperty("--robe-light", fighter.look.robeLight);
      node.style.setProperty("--robe-dark", fighter.look.robeDark);
      node.style.setProperty("--cloth-main", withAlpha(fighter.look.robeLight, 0.96));
      node.style.setProperty("--cloth-shadow", withAlpha(fighter.look.robeDark, 0.92));
      node.style.setProperty("--cloth-trim", withAlpha(fighter.look.robeLight, 0.72));
      node.style.setProperty("--skin", fighter.look.skin);
      const auraBase = fighter.look.aura || "#8ca2c8";
      node.style.setProperty("--aura-color", withAlpha(auraBase, 0.85));
      node.style.setProperty("--aura-soft", withAlpha(auraBase, 0.28));
      node.style.setProperty("--aura-core", withAlpha(auraBase, 0.94));
      node.style.setProperty("--aura-delay", `${(Math.random() * 0.65).toFixed(3)}s`);
      node.style.setProperty("--aura-tilt", `${(-7 + Math.random() * 14).toFixed(2)}deg`);

      node.innerHTML = `
        <span class="name-tag">${fighter.name}</span>
        <span class="resource-tag">${getResourceLabel(fighter)}</span>
        ${fighter.look.hasAura ? '<span class="aura"></span>' : ""}
        <span class="sprite">
          ${fighter.look.hasWings ? '<span class="wing wing-left"></span><span class="wing wing-right"></span>' : ""}
          <span class="cosmetic hat"></span>
          <span class="cosmetic cloth"></span>
          <span class="cosmetic pants"></span>
          <span class="stick-head"></span>
          <span class="stick-body"></span>
          <span class="stick-arm arm-left"></span>
          <span class="stick-arm arm-right"></span>
          <span class="stick-leg leg-left"></span>
          <span class="stick-leg leg-right"></span>
          <span class="weapon"></span>
        </span>
      `;
      arenaFighterNodes.set(fighter.id, node);
      updateFighterResourceTag(fighter);
      fragment.appendChild(node);
    });
    arenaStage.appendChild(fragment);
  }

  function animateClash(attackerId, defenderId, durationMs, technique, attackProfile, defenseOutcome) {
    const attacker = document.getElementById(`arena-fighter-${attackerId}`);
    const defender = document.getElementById(`arena-fighter-${defenderId}`);
    if (!attacker || !defender) {
      return { impactMs: Math.floor(durationMs * 0.55), totalMs: durationMs };
    }

    const attackerFighter = fighters.find((fighter) => fighter.id === attackerId);
    const defenderFighter = fighters.find((fighter) => fighter.id === defenderId);
    const approachDelay = prepareAttackPosition(attackerFighter, defenderFighter, attackProfile);

    const runStrike = () => {
      const stageRect = arenaStage.getBoundingClientRect();
      const aRect = attacker.getBoundingClientRect();
      const dRect = defender.getBoundingClientRect();
      const ax = aRect.left + aRect.width / 2 - stageRect.left;
      const ay = aRect.top + aRect.height / 2 - stageRect.top;
      const dx = dRect.left + dRect.width / 2 - stageRect.left;
      const dy = dRect.top + dRect.height / 2 - stageRect.top;
      const vecX = dx - ax;
      const vecY = dy - ay;
      const mag = Math.max(1, Math.hypot(vecX, vecY));
      const lungeScale = attackProfile?.type === "ranged" ? 0.2 : 0.35;
      const lungeDist = Math.min(34, mag * lungeScale);
      const angle = Math.atan2(vecY, vecX);
      const nx = (vecX / mag) * lungeDist;
      const ny = (vecY / mag) * lungeDist;
      const effectColor = technique?.color || "#ffd8a6";
      const isDash = technique?.effect === "dash" || technique?.effect === "chain";
      const isHeavy = technique?.effect === "blast"
        || technique?.effect === "pierce"
        || technique?.effect === "smash";
      const fxScale = getFxScale();
      const quality = getFightQuality();
      const startParticleCount = Math.max(3, Math.round(7 * fxScale * quality.particleMult));
      const hitParticleCount = Math.max(3, Math.round(8 * fxScale * quality.particleMult));
      const afterimageCount = quality.allowAfterimage
        ? Math.max(1, Math.round((isDash ? 4 : 2) * fxScale * quality.comboMult))
        : 0;
      const skillTier = isHeavy && Math.random() < 0.32 ? "ultimate" : "normal";
      playSfx("attack", { effect: technique?.effect, heavy: isHeavy });
      const didBlock = defenseOutcome === "block";
      const didParry = defenseOutcome === "parry";

      attacker.classList.remove("charging", "attacking", "hit", "parrying");
      defender.classList.remove("hit", "blocking", "parrying");
      void attacker.offsetWidth;
      attacker.classList.add("charging");

      schedule(() => {
        attacker.classList.remove("charging");
        attacker.classList.add("attacking");
      }, Math.min(180, Math.floor(durationMs * 0.2)));

      schedule(() => {
        attacker.classList.add("vanish");
      }, Math.max(80, Math.floor(durationMs * 0.15)));

      schedule(() => {
        attacker.classList.remove("vanish");
      }, Math.max(220, Math.floor(durationMs * 0.34)));

      if (didParry) {
        defender.classList.add("parrying");
      } else if (didBlock) {
        defender.classList.add("blocking");
      } else {
        defender.classList.add("hit");
      }

      createSkillCastAnimation(ax, ay, technique, effectColor, durationMs, skillTier, fxScale, quality.showSkillLabel);
      createQiRing(ax, ay, effectColor, Math.floor(durationMs * 0.66));
      spawnQiParticles(ax, ay, effectColor, startParticleCount, 26, Math.floor(durationMs * 0.8));
      if (afterimageCount > 0) {
        createAfterimages(ax, ay, nx, ny, effectColor, afterimageCount, durationMs);
      }

      if (technique?.effect === "fireball") {
        createProjectileOrb(ax, ay, vecX, vecY, effectColor, durationMs, "fire");
      } else if (technique?.effect === "bullet") {
        createProjectileOrb(ax, ay, vecX, vecY, effectColor, durationMs, "bullet");
      } else if (technique?.effect === "orb") {
        createProjectileOrb(ax, ay, vecX, vecY, effectColor, durationMs, "arcane");
      } else if (technique?.effect === "summon") {
        createSummonStrike(ax, ay, vecX, vecY, effectColor, durationMs);
      } else if (technique?.effect === "arc") {
        createSlashArc(ax + vecX * 0.45, ay + vecY * 0.45, angle, effectColor, durationMs);
      } else if (technique?.effect === "wave") {
        createSkillWave(ax, ay, vecX, vecY, effectColor, durationMs);
      } else if (technique?.effect === "dash") {
        createDashTrail(ax, ay, vecX, vecY, effectColor, durationMs);
      } else if (technique?.effect === "pierce") {
        createPierceLine(ax, ay, vecX, vecY, effectColor, durationMs);
      } else if (technique?.effect === "sweep") {
        createSkillWave(ax, ay, vecX * 0.9, vecY * 0.9, effectColor, durationMs);
        createSlashArc(ax + vecX * 0.5, ay + vecY * 0.5, angle + 0.35, effectColor, durationMs);
      } else if (technique?.effect === "smash") {
        createImpactFlare(ax + vecX * 0.62, ay + vecY * 0.62, effectColor, Math.floor(durationMs * 0.92));
      } else if (technique?.effect === "chain") {
        createChainWhipTrail(ax, ay, vecX, vecY, effectColor, durationMs);
        createPierceLine(ax + vecX * 0.18, ay + vecY * 0.18, vecX * 0.85, vecY * 0.85, effectColor, durationMs);
      } else if (technique?.effect === "blast") {
        createImpactFlare(ax + vecX * 0.58, ay + vecY * 0.58, effectColor, durationMs);
      }

      attacker.animate(
        [
          { transform: "translate(-50%, -50%) scale(1)", offset: 0 },
          {
            transform: `translate(calc(-50% + ${(-nx * 0.28).toFixed(2)}px), calc(-50% + ${(-ny * 0.28).toFixed(2)}px)) scale(0.96)`,
            offset: 0.18
          },
          {
            transform: `translate(calc(-50% + ${nx * (didParry ? 0.72 : 1)}px), calc(-50% + ${ny * (didParry ? 0.72 : 1)}px)) scale(1.08)`,
            offset: 0.58
          },
          { transform: "translate(-50%, -50%)" }
        ],
        {
          duration: durationMs,
          easing: "cubic-bezier(0.22, 0.85, 0.22, 1)"
        }
      );

      defender.animate(
        [
          { transform: "translate(-50%, -50%)", offset: 0 },
          {
            transform: `translate(calc(-50% + ${(-nx * 0.12).toFixed(2)}px), calc(-50% + ${(-ny * 0.12).toFixed(2)}px)) rotate(-3deg)`,
            offset: 0.22
          },
          {
            transform: `translate(calc(-50% + ${(-nx * (didBlock ? 0.18 : didParry ? 0.12 : (isHeavy ? 0.46 : 0.34))).toFixed(2)}px), calc(-50% + ${(-ny * (didBlock ? 0.18 : didParry ? 0.12 : (isHeavy ? 0.46 : 0.34))).toFixed(2)}px)) rotate(${didParry ? "-2deg" : isHeavy ? "-12deg" : "-8deg"})`,
            offset: 0.56
          },
          { transform: "translate(-50%, -50%)" }
        ],
        {
          duration: Math.floor(durationMs * (isHeavy ? 0.9 : 0.82)),
          easing: "ease-out"
        }
      );

      const impactX = ax + vecX * (didBlock ? 0.48 : didParry ? 0.42 : 0.58);
      const impactY = ay + vecY * (didBlock ? 0.48 : didParry ? 0.42 : 0.58);
      createImpactBurst(impactX, impactY, durationMs);
      spawnQiParticles(
        impactX,
        impactY,
        effectColor,
        didParry ? Math.max(3, Math.floor(hitParticleCount * 0.72)) : hitParticleCount,
        24,
        Math.floor(durationMs * 0.82)
      );
      if (quality.allowGroundDust) {
        createGroundDust(impactX, impactY, effectColor, durationMs);
      }
      if (didParry) {
        playSfx("parry");
      } else if (didBlock) {
        playSfx("block");
      } else {
        playSfx("impact", { heavy: isHeavy });
      }

      if (didParry) {
        schedule(() => {
          attacker.classList.add("hit");
        }, 40);
      }

      schedule(() => {
        defender.classList.remove("hit", "blocking", "parrying");
        attacker.classList.remove("hit");
      }, Math.floor(durationMs * 0.78));

      schedule(() => {
        attacker.classList.remove("charging", "attacking");
      }, durationMs + 20);
    };

    if (approachDelay > 0) {
      schedule(runStrike, approachDelay);
    } else {
      runStrike();
    }

    return {
      outcome: defenseOutcome || "hit",
      impactMs: approachDelay + Math.floor(durationMs * 0.55),
      totalMs: approachDelay + durationMs
    };
  }

  function createSkillCastAnimation(x, y, technique, color, durationMs, tier, fxScale, showLabel) {
    const ring = document.createElement("span");
    const label = document.createElement("span");
    const burst = document.createElement("span");

    ring.className = `skill-cast-ring ${tier}`;
    label.className = `skill-cast-label ${tier}`;
    burst.className = `skill-cast-burst ${tier}`;

    ring.style.setProperty("--ix", `${x}px`);
    ring.style.setProperty("--iy", `${y}px`);
    ring.style.setProperty("--qi-color", color);

    label.style.setProperty("--ix", `${x}px`);
    label.style.setProperty("--iy", `${y - 34}px`);
    label.style.setProperty("--qi-color", color);
    label.textContent = technique?.name || "Secret Art";

    burst.style.setProperty("--ix", `${x}px`);
    burst.style.setProperty("--iy", `${y}px`);
    burst.style.setProperty("--qi-color", color);

    const baseDuration = Math.max(320, Math.floor(durationMs * 0.58));
    ring.style.animationDuration = `${baseDuration}ms`;
    label.style.animationDuration = `${Math.max(420, Math.floor(durationMs * 0.74))}ms`;
    burst.style.animationDuration = `${Math.max(300, Math.floor(durationMs * 0.5))}ms`;

    if (tier === "ultimate") {
      ring.style.setProperty("--cast-scale", `${(1.15 + fxScale * 0.6).toFixed(2)}`);
      burst.style.setProperty("--cast-scale", `${(1.25 + fxScale * 0.65).toFixed(2)}`);
    } else {
      ring.style.setProperty("--cast-scale", `${(0.95 + fxScale * 0.45).toFixed(2)}`);
      burst.style.setProperty("--cast-scale", `${(1 + fxScale * 0.38).toFixed(2)}`);
    }

    appendFxNode(ring);
    appendFxNode(burst);
    if (showLabel) {
      appendFxNode(label);
    }

    schedule(() => {
      removeFxNode(ring);
      removeFxNode(burst);
      removeFxNode(label);
    }, Math.max(520, Math.floor(durationMs * 0.82)));
  }

  function getComboHitCount(effect, fxScale) {
    const base = effect === "dash" || effect === "chain"
      ? 4
      : effect === "dual" || effect === "sweep"
        ? 3
        : effect === "smash"
          ? 2
          : 3;
    return Math.max(2, Math.round(base * (0.86 + fxScale * 0.32)));
  }

  function runComboFlurry(ax, ay, vecX, vecY, color, hits, durationMs, fxScale, heavy, defenderNode) {
    const startAt = Math.max(120, Math.floor(durationMs * 0.22));
    const finishAt = Math.max(startAt + 80, Math.floor(durationMs * 0.74));
    const span = finishAt - startAt;

    for (let i = 0; i < hits; i += 1) {
      const progress = (i + 1) / (hits + 1);
      const delay = startAt + Math.floor(span * progress);
      schedule(() => {
        const sweep = 0.28 + (0.48 * progress);
        const jitter = (Math.random() - 0.5) * 12;
        const perpX = -vecY;
        const perpY = vecX;
        const mag = Math.max(1, Math.hypot(perpX, perpY));
        const jx = (perpX / mag) * jitter;
        const jy = (perpY / mag) * jitter;
        const hx = ax + (vecX * sweep) + jx;
        const hy = ay + (vecY * sweep) + jy;

        createImpactBurst(hx, hy, Math.floor(durationMs * 0.52));
        spawnQiParticles(
          hx,
          hy,
          color,
          Math.max(3, Math.round((heavy ? 7 : 5) * fxScale)),
          Math.max(16, Math.round(24 * fxScale)),
          Math.floor(durationMs * 0.42)
        );
        if (i % 2 === 0) {
          createDashTrail(hx - vecX * 0.18, hy - vecY * 0.18, vecX * 0.38, vecY * 0.38, color, Math.floor(durationMs * 0.4));
        }

        arenaStage.classList.remove("hit-stop");
        void arenaStage.offsetWidth;
        arenaStage.classList.add("hit-stop");
        schedule(() => {
          arenaStage.classList.remove("hit-stop");
        }, 70);

        defenderNode.animate(
          [
            { transform: "translate(-50%, -50%)" },
            { transform: `translate(calc(-50% + ${(-vecX * 0.05).toFixed(2)}px), calc(-50% + ${(-vecY * 0.05).toFixed(2)}px)) rotate(-4deg)` },
            { transform: "translate(-50%, -50%)" }
          ],
          {
            duration: Math.max(120, Math.floor(durationMs * 0.22)),
            easing: "cubic-bezier(0.3, 0.9, 0.2, 1)"
          }
        );
      }, delay);
    }
  }

  function triggerStageCinematic(durationMs, heavy) {
    arenaStage.style.setProperty("--global-aura-boost", heavy ? "1.24" : "1.14");
    arenaStage.classList.add("cinematic-clash", "speed-lines");
    arenaStage.classList.toggle("heavy-clash", Boolean(heavy));

    schedule(() => {
      arenaStage.classList.remove("speed-lines");
    }, Math.max(220, Math.floor(durationMs * 0.5)));

    schedule(() => {
      arenaStage.classList.remove("cinematic-clash", "heavy-clash");
      arenaStage.style.setProperty("--global-aura-boost", "1");
    }, Math.max(320, Math.floor(durationMs * 0.85)));
  }

  function createImpactBurst(x, y, durationMs) {
    const burst = document.createElement("span");
    burst.className = "impact-burst";
    burst.style.setProperty("--ix", `${x}px`);
    burst.style.setProperty("--iy", `${y}px`);
    burst.style.setProperty("--burst-duration", `${Math.max(420, Math.floor(durationMs * 0.9))}ms`);
    appendFxNode(burst);
    schedule(() => {
      removeFxNode(burst);
    }, Math.max(450, Math.floor(durationMs * 0.95)));
  }

  function createQiRing(x, y, color, durationMs) {
    const ring = document.createElement("span");
    ring.className = "qi-ring";
    ring.style.setProperty("--ix", `${x}px`);
    ring.style.setProperty("--iy", `${y}px`);
    ring.style.setProperty("--qi-color", color);
    ring.style.setProperty("--ring-duration", `${Math.max(320, durationMs)}ms`);
    appendFxNode(ring);

    schedule(() => {
      removeFxNode(ring);
    }, Math.max(360, durationMs + 50));
  }

  function spawnQiParticles(x, y, color, count, travelPx, durationMs) {
    for (let i = 0; i < count; i += 1) {
      const p = document.createElement("span");
      const theta = (Math.PI * 2 * i) / count + (Math.random() * 0.35);
      const distance = travelPx * (0.45 + Math.random() * 0.7);
      const tx = Math.cos(theta) * distance;
      const ty = Math.sin(theta) * distance;

      p.className = "qi-particle";
      p.style.setProperty("--ix", `${x}px`);
      p.style.setProperty("--iy", `${y}px`);
      p.style.setProperty("--tx", `${tx.toFixed(1)}px`);
      p.style.setProperty("--ty", `${ty.toFixed(1)}px`);
      p.style.setProperty("--qi-color", color);
      p.style.animationDuration = `${Math.max(260, Math.floor(durationMs * (0.65 + Math.random() * 0.45)))}ms`;
      appendFxNode(p);

      schedule(() => {
        removeFxNode(p);
      }, durationMs + 120);
    }
  }

  function createSlashArc(x, y, angle, color, durationMs) {
    const arc = document.createElement("span");
    arc.className = "slash-arc";
    arc.style.setProperty("--ix", `${x}px`);
    arc.style.setProperty("--iy", `${y}px`);
    arc.style.setProperty("--qi-color", color);
    arc.style.setProperty("--rot", `${angle * (180 / Math.PI)}deg`);
    arc.style.animationDuration = `${Math.max(320, Math.floor(durationMs * 0.72))}ms`;
    appendFxNode(arc);

    schedule(() => {
      removeFxNode(arc);
    }, durationMs);
  }

  function createSkillWave(x, y, vecX, vecY, color, durationMs) {
    const wave = document.createElement("span");
    const width = Math.max(40, Math.floor(Math.hypot(vecX, vecY) * 0.85));
    wave.className = "skill-wave";
    wave.style.setProperty("--ix", `${x}px`);
    wave.style.setProperty("--iy", `${y}px`);
    wave.style.setProperty("--tx", `${Math.floor(vecX * 0.72)}px`);
    wave.style.setProperty("--ty", `${Math.floor(vecY * 0.72)}px`);
    wave.style.setProperty("--qi-color", color);
    wave.style.width = `${width}px`;
    wave.style.animationDuration = `${Math.max(360, Math.floor(durationMs * 0.82))}ms`;
    appendFxNode(wave);

    schedule(() => {
      removeFxNode(wave);
    }, durationMs + 40);
  }

  function createProjectileOrb(x, y, vecX, vecY, color, durationMs, kind) {
    const orb = document.createElement("span");
    const travelX = Math.floor(vecX * 0.84);
    const travelY = Math.floor(vecY * 0.84);
    const orbClass = kind === "fire"
      ? "projectile-orb fire"
      : kind === "bullet"
        ? "projectile-orb bullet"
        : "projectile-orb arcane";
    orb.className = orbClass;
    orb.style.setProperty("--ix", `${x}px`);
    orb.style.setProperty("--iy", `${y}px`);
    orb.style.setProperty("--tx", `${travelX}px`);
    orb.style.setProperty("--ty", `${travelY}px`);
    orb.style.setProperty("--qi-color", color);
    orb.style.animationDuration = `${Math.max(340, Math.floor(durationMs * 0.68))}ms`;
    appendFxNode(orb);

    schedule(() => {
      removeFxNode(orb);
    }, Math.max(360, Math.floor(durationMs * 0.76)));
  }

  function createSummonStrike(x, y, vecX, vecY, color, durationMs) {
    createQiRing(x, y, withAlpha(color, 0.9), Math.floor(durationMs * 0.6));
    createImpactFlare(x + vecX * 0.54, y + vecY * 0.54, withAlpha(color, 0.95), Math.floor(durationMs * 0.9));
    spawnQiParticles(
      x + vecX * 0.54,
      y + vecY * 0.54,
      withAlpha(color, 0.92),
      9,
      30,
      Math.floor(durationMs * 0.8)
    );
  }

  function createDashTrail(x, y, vecX, vecY, color, durationMs) {
    const trail = document.createElement("span");
    const angle = Math.atan2(vecY, vecX) * (180 / Math.PI);
    trail.className = "skill-trail";
    trail.style.setProperty("--ix", `${x}px`);
    trail.style.setProperty("--iy", `${y}px`);
    trail.style.setProperty("--qi-color", color);
    trail.style.setProperty("--rot", `${angle}deg`);
    trail.style.width = `${Math.max(36, Math.floor(Math.hypot(vecX, vecY) * 0.78))}px`;
    trail.style.animationDuration = `${Math.max(260, Math.floor(durationMs * 0.6))}ms`;
    appendFxNode(trail);

    schedule(() => {
      removeFxNode(trail);
    }, Math.max(280, Math.floor(durationMs * 0.72)));
  }

  function createPierceLine(x, y, vecX, vecY, color, durationMs) {
    const line = document.createElement("span");
    const angle = Math.atan2(vecY, vecX) * (180 / Math.PI);
    const pierceLen = Math.max(18, Math.floor(Math.hypot(vecX, vecY) * 0.82));
    line.className = "pierce-line";
    line.style.setProperty("--ix", `${x}px`);
    line.style.setProperty("--iy", `${y}px`);
    line.style.setProperty("--tx", `${Math.floor(vecX * 0.8)}px`);
    line.style.setProperty("--ty", `${Math.floor(vecY * 0.8)}px`);
    line.style.setProperty("--rot", `${angle}deg`);
    line.style.setProperty("--pierce-len", `${pierceLen}px`);
    line.style.setProperty("--qi-color", color);
    line.style.animationDuration = `${Math.max(300, Math.floor(durationMs * 0.7))}ms`;
    appendFxNode(line);

    schedule(() => {
      removeFxNode(line);
    }, durationMs);
  }

  function createImpactFlare(x, y, color, durationMs) {
    const flare = document.createElement("span");
    flare.className = "impact-flare";
    flare.style.setProperty("--ix", `${x}px`);
    flare.style.setProperty("--iy", `${y}px`);
    flare.style.setProperty("--qi-color", color);
    flare.style.animationDuration = `${Math.max(300, Math.floor(durationMs * 0.64))}ms`;
    appendFxNode(flare);

    schedule(() => {
      removeFxNode(flare);
    }, durationMs);
  }

  function createAfterimages(x, y, nx, ny, color, count, durationMs) {
    for (let i = 0; i < count; i += 1) {
      const ratio = (i + 1) / (count + 1);
      const echo = document.createElement("span");
      echo.className = "afterimage";
      echo.style.setProperty("--ix", `${x + nx * ratio * 0.85}px`);
      echo.style.setProperty("--iy", `${y + ny * ratio * 0.85}px`);
      echo.style.setProperty("--qi-color", withAlpha(color, 0.85 - ratio * 0.4));
      echo.style.animationDelay = `${Math.floor(ratio * 80)}ms`;
      echo.style.animationDuration = `${Math.max(220, Math.floor(durationMs * 0.46))}ms`;
      appendFxNode(echo);

      schedule(() => {
        removeFxNode(echo);
      }, durationMs);
    }
  }

  function createGroundDust(x, y, color, durationMs) {
    const dust = document.createElement("span");
    dust.className = "ground-dust";
    dust.style.setProperty("--ix", `${x}px`);
    dust.style.setProperty("--iy", `${y + 10}px`);
    dust.style.setProperty("--qi-color", withAlpha(color, 0.65));
    dust.style.animationDuration = `${Math.max(300, Math.floor(durationMs * 0.62))}ms`;
    appendFxNode(dust);

    schedule(() => {
      removeFxNode(dust);
    }, durationMs + 60);
  }

  function createChainWhipTrail(x, y, vecX, vecY, color, durationMs) {
    const linkCount = 6;
    for (let i = 0; i < linkCount; i += 1) {
      const ratio = (i + 1) / (linkCount + 1);
      const link = document.createElement("span");
      link.className = i === linkCount - 1 ? "chain-link chain-tip" : "chain-link";
      link.style.setProperty("--ix", `${x + vecX * ratio * 0.9}px`);
      link.style.setProperty("--iy", `${y + vecY * ratio * 0.9}px`);
      link.style.setProperty("--qi-color", withAlpha(color, 0.9 - ratio * 0.4));
      link.style.animationDelay = `${Math.floor(ratio * 75)}ms`;
      link.style.animationDuration = `${Math.max(220, Math.floor(durationMs * 0.5))}ms`;
      appendFxNode(link);

      schedule(() => {
        removeFxNode(link);
      }, durationMs + 40);
    }
  }

  function createVictoryCelebration(champion) {
    if (!champion) {
      return;
    }

    const node = arenaFighterNodes.get(champion.id) || document.getElementById(`arena-fighter-${champion.id}`);
    if (!node) {
      return;
    }

    const stageRect = arenaStage.getBoundingClientRect();
    const rect = node.getBoundingClientRect();
    const x = rect.left + rect.width / 2 - stageRect.left;
    const y = rect.top + rect.height / 2 - stageRect.top;
    createImpactFlare(x, y, "#ffe6a9", 760);
    createQiRing(x, y, "#ffe6a9", 700);
    spawnQiParticles(x, y, "#ffd37e", 20, 62, 820);
    schedule(() => {
      spawnQiParticles(x, y - 6, "#a7e9ff", 16, 58, 760);
    }, 130);
  }

  function logLine(text, cls) {
    if (!battleFeed) {
      return;
    }

    const entry = document.createElement("p");
    entry.textContent = text;
    if (cls) {
      entry.className = cls;
    }
    battleFeed.appendChild(entry);

    while (battleFeed.children.length > 7) {
      battleFeed.removeChild(battleFeed.firstElementChild);
    }

    battleFeed.scrollTop = battleFeed.scrollHeight;
  }

  function showResults() {
    clearBattleTimer();
    clearMovementLoop();
    updateBattlePlayerLeft();
    const ordered = fighters.slice().sort((a, b) => a.finishRank - b.finishRank);
    const champion = ordered[0];
    winnerBanner.textContent = `${champion.name} - Ultimate Battle Champion`;

    resultOrder.innerHTML = "";
    ordered.forEach((fighter) => {
      const li = document.createElement("li");
      li.textContent = fighter.name;
      resultOrder.appendChild(li);
    });

    showScreen(resultsScreen);
  }

  startBtn.addEventListener("click", () => {
    ensureAudioContext();
    playSfx("ui-click");
    setupError.textContent = "";

    const names = readNames();
    if (!names || names.length < 3) {
      setupError.textContent = "Enter at least 3 names, or use a fighter count of 3 or more.";
      return;
    }

    durationSeconds = getDurationForFighterCount(names.length);
    clashDurationMs = Math.round((parseFloat(clashTimeInput.value) || 0.9) * 1000);
    clashDurationMs = Math.min(5000, Math.max(300, clashDurationMs));
    saveSettings();
    const skinTones = buildSkinToneSet(names.length);
    fighters = names.map((name, i) => {
      const palette = robePalettes[i % robePalettes.length];
      const hasAura = Math.random() < 0.28;
      const hasWings = !hasAura && Math.random() < 0.12;
      const cosmetics = buildCosmetics(i);
      const weapon = weaponStyles[i % weaponStyles.length];
      const classType = chooseClassType(weapon);
      return {
        id: i,
        name,
        finishRank: null,
        sect: pick(sects),
        classType,
        ammo: getInitialAmmo(weapon, classType),
        summonCharges: getClassProfile(classType).summonCharges || 0,
        canFly: hasAura || hasWings,
        look: {
          robeLight: palette[0],
          robeDark: palette[1],
          aura: hasAura ? palette[0] : null,
          hasAura,
          hasWings,
          hat: cosmetics.hat,
          cloth: cosmetics.cloth,
          pants: cosmetics.pants,
          skin: skinTones[i],
          hair: hairStyles[i % hairStyles.length],
          weapon
        }
      };
    });
    startBattle();
  });

  raceAgainBtn.addEventListener("click", () => {
    playSfx("ui-click");
    fighters.forEach((fighter) => {
      fighter.finishRank = null;
      fighter.sect = pick(sects);
      fighter.look.weapon = pick(weaponStyles);
      fighter.classType = chooseClassType(fighter.look.weapon);
      fighter.ammo = getInitialAmmo(fighter.look.weapon, fighter.classType);
      fighter.summonCharges = getClassProfile(fighter.classType).summonCharges || 0;
    });
    startBattle();
  });

  stopBattleBtn.addEventListener("click", () => {
    playSfx("ui-click");
    if (!battleScreen.classList.contains("active")) {
      return;
    }

    if (isBattlePaused) {
      resumeBattleSimulation();
    } else {
      pauseBattleSimulation();
    }
  });

  if (fullScreenBtn) {
    fullScreenBtn.addEventListener("click", () => {
      playSfx("ui-click");
      toggleFullscreen();
    });
  }

  document.addEventListener("fullscreenchange", setFullscreenButtonState);

  backToMenuBtn.addEventListener("click", () => {
    playSfx("ui-click");
    exitFullscreenIfActive();
    stopBattleSimulation();
    updateBattleTimer(getPreviewDurationSeconds());
    updateSetupPlayerCount();
    showScreen(setupScreen);
  });

  newRaceBtn.addEventListener("click", () => {
    playSfx("ui-click");
    exitFullscreenIfActive();
    stopBattleSimulation();
    updateBattleTimer(getPreviewDurationSeconds());
    updateSetupPlayerCount();
    showScreen(setupScreen);
  });

  if (exitFullScreenBtn) {
    exitFullScreenBtn.addEventListener("click", () => {
      playSfx("ui-click");
      exitFullscreenIfActive();
    });
  }

  if (soundToggleBtn) {
    soundToggleBtn.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      if (soundEnabled) {
        ensureAudioContext();
        playSfx("ui-click");
      }
      setSoundButtonState();
      saveSettings();
    });
  }

  if (soundVolumeInput) {
    soundVolumeInput.addEventListener("input", () => {
      const value = Number.parseInt(soundVolumeInput.value, 10);
      const normalized = Number.isFinite(value) ? value / 100 : 0.7;
      soundVolume = clamp01(normalized);
      setSoundVolumeState();
      applyAudioMasterVolume();
      saveSettings();
    });

    soundVolumeInput.addEventListener("change", () => {
      if (soundEnabled && soundVolume > 0) {
        ensureAudioContext();
        playSfx("ui-click");
      }
    });
  }

  [namesInput, countInput, durationInput, clashTimeInput].forEach((el) => {
    el.addEventListener("input", () => {
      saveSettings();
      updateSetupPlayerCount();
      updateBattleTimer(getPreviewDurationSeconds());
    });
    el.addEventListener("change", () => {
      saveSettings();
      updateSetupPlayerCount();
      updateBattleTimer(getPreviewDurationSeconds());
    });
  });

  loadSettings();
  setSoundVolumeState();
  setSoundButtonState();
  setFullscreenButtonState();
  setPauseButtonState();
  updateSetupPlayerCount();
  updateBattlePlayerLeft();
  updateBattleTimer(getPreviewDurationSeconds());
})();
