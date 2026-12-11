(() => {
  "use strict";

  // =========================================================================
  // DOM REFERENCES
  // =========================================================================
  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  const scoreValue = document.getElementById("scoreValue");
  const levelValue = document.getElementById("levelValue");
  const timerValue = document.getElementById("timerValue");
  const comboValue = document.getElementById("comboValue");
  const isotopeValue = document.getElementById("isotopeValue");
  const elixirValue = document.getElementById("elixirValue");
  const heatValue = document.getElementById("heatValue");
  const heatMeter = document.getElementById("heatMeter");
  const heatMeterTrack = document.getElementById("heatMeterTrack");
  const halfLifeValue = document.getElementById("halfLifeValue");
  const halfLifeMeter = document.getElementById("halfLifeMeter");
  const halfLifeTrack = document.getElementById("halfLifeTrack");
  const healthValue = document.getElementById("healthValue");
  const objectiveValue = document.getElementById("objectiveValue");
  const sectorLabel = document.getElementById("sectorLabel");
  const labStatusText = document.getElementById("labStatusText");
  const trailWarningBadge = document.getElementById("trailWarningBadge");
  const feedbackValue = document.getElementById("feedbackValue");

  // Control Deck Buttons
  const startButton = document.getElementById("startButton");
  const coolButton = document.getElementById("coolButton");
  const pauseButton = document.getElementById("pauseButton");
  const resumeButton = document.getElementById("resumeButton");
  const restartButton = document.getElementById("restartButton");
  const menuButton = document.getElementById("menuButton");
  const soundButton = document.getElementById("soundButton");

  // Overlay Screens & Controls
  const screenOverlay = document.getElementById("screenOverlay");
  const menuScreen = document.getElementById("menuScreen");
  const levelSelectScreen = document.getElementById("levelSelectScreen");
  const instructionsScreen = document.getElementById("instructionsScreen");
  const settingsScreen = document.getElementById("settingsScreen");
  const pauseScreen = document.getElementById("pauseScreen");
  const levelCompleteScreen = document.getElementById("levelCompleteScreen");
  const gameOverScreen = document.getElementById("gameOverScreen");
  const victoryScreen = document.getElementById("victoryScreen");

  const menuPlayBtn = document.getElementById("menuPlayBtn");
  const menuLevelsBtn = document.getElementById("menuLevelsBtn");
  const menuInstructionsBtn = document.getElementById("menuInstructionsBtn");
  const menuSettingsBtn = document.getElementById("menuSettingsBtn");
  const menuSoundBtn = document.getElementById("menuSoundBtn");
  const bestTotalReadout = document.getElementById("bestTotalReadout");

  const levelGrid = document.getElementById("levelGrid");
  const levelBackBtn = document.getElementById("levelBackBtn");
  const instructionsBackBtn = document.getElementById("instructionsBackBtn");
  const settingsBackBtn = document.getElementById("settingsBackBtn");
  const settingSfxBtn = document.getElementById("settingSfxBtn");
  const settingMusicBtn = document.getElementById("settingMusicBtn");
  const settingMouseBtn = document.getElementById("settingMouseBtn");
  const settingResetSaveBtn = document.getElementById("settingResetSaveBtn");

  const pauseResumeBtn = document.getElementById("pauseResumeBtn");
  const pauseRestartBtn = document.getElementById("pauseRestartBtn");
  const pauseLevelsBtn = document.getElementById("pauseLevelsBtn");
  const pauseMenuBtn = document.getElementById("pauseMenuBtn");

  const levelCompleteTitle = document.getElementById("levelCompleteTitle");
  const levelCompleteStats = document.getElementById("levelCompleteStats");
  const nextLevelBtn = document.getElementById("nextLevelBtn");
  const levelCompleteRestartBtn = document.getElementById("levelCompleteRestartBtn");
  const levelCompleteMenuBtn = document.getElementById("levelCompleteMenuBtn");

  const gameOverReason = document.getElementById("gameOverReason");
  const gameOverStats = document.getElementById("gameOverStats");
  const gameOverRestartBtn = document.getElementById("gameOverRestartBtn");
  const gameOverLevelsBtn = document.getElementById("gameOverLevelsBtn");
  const gameOverMenuBtn = document.getElementById("gameOverMenuBtn");

  const victoryStats = document.getElementById("victoryStats");
  const victoryReplayBtn = document.getElementById("victoryReplayBtn");
  const victoryLevelsBtn = document.getElementById("victoryLevelsBtn");
  const victoryMenuBtn = document.getElementById("victoryMenuBtn");

  // =========================================================================
  // CONSTANTS & LEVEL CONFIGURATIONS
  // =========================================================================
  const WIDTH = canvas.width;
  const HEIGHT = canvas.height;
  const FLASK_MIN_X = 88;
  const FLASK_MAX_X = WIDTH - 88;
  const FLASK_MIN_Y = 175;
  const FLASK_MAX_Y = 538;
  const SAVE_KEY = "g1274_isotope_alembic_v2";

  const STATES = {
    MENU: "MENU",
    LEVEL_SELECT: "LEVEL_SELECT",
    PLAYING: "PLAYING",
    PAUSED: "PAUSED",
    LEVEL_COMPLETE: "LEVEL_COMPLETE",
    GAME_OVER: "GAME_OVER",
    VICTORY: "VICTORY"
  };

  const ISOTOPES = {
    ISO12: { code: "ISO-12", name: "Azure Vapor", color: "#58e3dd", glow: "#68e9e1", halfLife: 13.0, points: 16 },
    ISO24: { code: "ISO-24", name: "Violet Ether", color: "#b77bff", glow: "#c99bff", halfLife: 9.0, points: 22 },
    ISO88: { code: "ISO-88", name: "Magenta Core", color: "#ff4fa3", glow: "#ff7bc0", halfLife: 6.5, points: 30 }
  };

  const LEVELS = [
    {
      id: 1,
      name: "First Distillation",
      sector: "SECTOR 01 / TUTORIAL CHAMBER",
      description: "Single alembic unit & slow vapor. Learn alignment, cooling, and pure elixir distillation.",
      targetScore: 90,
      targetElixirs: 2,
      seconds: 65,
      lives: 3,
      spawnEvery: 1.05,
      hazardChance: 0,
      contaminatedChance: 0.22,
      speed: 44,
      heatPerCondense: 4,
      passiveCool: 4.5,
      movingTrails: false,
      trailSpeed: 0,
      minComboRequired: 0,
      isotopes: ["ISO12"],
      rings: [{ cx: 500, cy: 300, rx: 145, ry: 90, color: "#58e3dd", speed: 0.08 }],
      alembics: [{ x: 500, y: 202, label: "ALEMBIC ALPHA", color: "#58e3dd" }]
    },
    {
      id: 2,
      name: "Isotope Chain",
      sector: "SECTOR 02 / DUAL FRACTIONATION",
      description: "Two alembic units, half-life timers, combo chaining, and basic decaying particle trails.",
      targetScore: 140,
      targetElixirs: 3,
      seconds: 60,
      lives: 3,
      spawnEvery: 0.9,
      hazardChance: 0.13,
      contaminatedChance: 0.25,
      speed: 52,
      heatPerCondense: 6,
      passiveCool: 3.8,
      movingTrails: false,
      trailSpeed: 0,
      minComboRequired: 1,
      isotopes: ["ISO12", "ISO24"],
      rings: [
        { cx: 500, cy: 298, rx: 185, ry: 112, color: "#58e3dd", speed: 0.09 },
        { cx: 500, cy: 298, rx: 260, ry: 152, color: "#b77bff", speed: -0.06 }
      ],
      alembics: [
        { x: 340, y: 206, label: "ALEMBIC WEST", color: "#58e3dd" },
        { x: 660, y: 206, label: "ALEMBIC EAST", color: "#b77bff" }
      ]
    },
    {
      id: 3,
      name: "Cycling Reactor",
      sector: "SECTOR 03 / TRI-CHAMBER CORE",
      description: "Three alembic units, faster vapor, moving decay trails, and consecutive clean passes.",
      targetScore: 190,
      targetElixirs: 4,
      seconds: 58,
      lives: 3,
      spawnEvery: 0.78,
      hazardChance: 0.18,
      contaminatedChance: 0.27,
      speed: 62,
      heatPerCondense: 7.5,
      passiveCool: 3.3,
      movingTrails: true,
      trailSpeed: 42,
      minComboRequired: 2,
      isotopes: ["ISO12", "ISO24"],
      rings: [
        { cx: 500, cy: 296, rx: 140, ry: 85, color: "#58e3dd", speed: 0.11 },
        { cx: 500, cy: 296, rx: 225, ry: 132, color: "#b77bff", speed: -0.09 },
        { cx: 500, cy: 296, rx: 315, ry: 178, color: "#ff4fa3", speed: 0.06 }
      ],
      alembics: [
        { x: 265, y: 226, label: "ALEMBIC I", color: "#58e3dd" },
        { x: 500, y: 184, label: "ALEMBIC II", color: "#b77bff" },
        { x: 735, y: 226, label: "ALEMBIC III", color: "#ff4fa3" }
      ]
    },
    {
      id: 4,
      name: "Decay Overdrive",
      sector: "SECTOR 04 / CRITICAL CONTAINMENT",
      description: "Rapidly decaying isotopes, fast moving trails, high thermal risk, and 2 integrity pips.",
      targetScore: 240,
      targetElixirs: 5,
      seconds: 56,
      lives: 2,
      spawnEvery: 0.66,
      hazardChance: 0.23,
      contaminatedChance: 0.28,
      speed: 71,
      heatPerCondense: 9.5,
      passiveCool: 2.8,
      movingTrails: true,
      trailSpeed: 68,
      minComboRequired: 3,
      isotopes: ["ISO24", "ISO88"],
      rings: [
        { cx: 360, cy: 295, rx: 165, ry: 105, color: "#b77bff", speed: 0.13 },
        { cx: 640, cy: 295, rx: 165, ry: 105, color: "#ff4fa3", speed: -0.13 },
        { cx: 500, cy: 295, rx: 340, ry: 188, color: "#58e3dd", speed: 0.07 }
      ],
      alembics: [
        { x: 260, y: 218, label: "NODE A", color: "#b77bff" },
        { x: 500, y: 204, label: "NODE B", color: "#58e3dd" },
        { x: 740, y: 218, label: "NODE C", color: "#ff4fa3" }
      ]
    },
    {
      id: 5,
      name: "Pure Elixir Master",
      sector: "SECTOR 05 / MASTER CYCLOTRON",
      description: "Interconnected alembics, rapid decay, route-blocking trails, and final elixir isolation.",
      targetScore: 300,
      targetElixirs: 6,
      seconds: 55,
      lives: 2,
      spawnEvery: 0.56,
      hazardChance: 0.27,
      contaminatedChance: 0.28,
      speed: 80,
      heatPerCondense: 11,
      passiveCool: 2.4,
      movingTrails: true,
      trailSpeed: 88,
      minComboRequired: 3,
      isotopes: ["ISO12", "ISO24", "ISO88"],
      rings: [
        { cx: 500, cy: 295, rx: 120, ry: 74, color: "#ff4fa3", speed: 0.16 },
        { cx: 500, cy: 295, rx: 205, ry: 120, color: "#b77bff", speed: -0.12 },
        { cx: 500, cy: 295, rx: 295, ry: 166, color: "#58e3dd", speed: 0.09 },
        { cx: 500, cy: 295, rx: 380, ry: 206, color: "#ffba68", speed: -0.05 }
      ],
      alembics: [
        { x: 225, y: 242, label: "CHAMBER 1", color: "#58e3dd" },
        { x: 405, y: 184, label: "CHAMBER 2", color: "#b77bff" },
        { x: 595, y: 184, label: "CHAMBER 3", color: "#ff4fa3" },
        { x: 775, y: 242, label: "CHAMBER 4", color: "#ffba68" }
      ]
    }
  ];

  // =========================================================================
  // REUSABLE GAME CLASSES
  // =========================================================================
  class CyclotronRing {
    constructor({ cx, cy, rx, ry, color, speed }) {
      this.cx = cx;
      this.cy = cy;
      this.rx = rx;
      this.ry = ry;
      this.color = color;
      this.speed = speed;
    }

    draw(ctx, elapsed) {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(this.cx, this.cy, this.rx, this.ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = this.color;
      ctx.globalAlpha = 0.26;
      ctx.lineWidth = 1.6;
      ctx.shadowBlur = 14;
      ctx.shadowColor = this.color;
      ctx.stroke();

      ctx.globalAlpha = 0.9;
      for (let i = 0; i < 5; i += 1) {
        const theta = elapsed * this.speed * 4 + i * (Math.PI * 2 / 5);
        const bx = this.cx + Math.cos(theta) * this.rx;
        const by = this.cy + Math.sin(theta) * this.ry;
        ctx.beginPath();
        ctx.arc(bx, by, 2.7, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
      ctx.restore();
    }
  }

  class Alembic {
    constructor({ x, y, label, color }) {
      this.x = x;
      this.y = y;
      this.label = label;
      this.color = color;
      this.alignment = 0; // -1 to 1 visual resonance
      this.pressure = 0.65; // 0.2 to 1.0
      this.pulse = 0;
    }

    isAligned(px, py) {
      return Math.hypot(px - this.x, py - this.y) <= 78;
    }

    draw(ctx, elapsed, isDocked, isHighlighted) {
      ctx.save();
      // Downpipe & glowing chamber
      ctx.fillStyle = "rgba(12, 34, 48, .85)";
      ctx.strokeStyle = isDocked ? "#b4f16c" : this.color;
      ctx.lineWidth = isDocked ? 2.5 : 1.7;
      ctx.shadowBlur = isDocked ? 18 : 8;
      ctx.shadowColor = isDocked ? "#b4f16c" : this.color;
      ctx.beginPath();
      ctx.roundRect(this.x - 56, this.y - 86, 112, 66, 12);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Glass bulb
      ctx.beginPath();
      ctx.ellipse(this.x, this.y - 52, 36, 18, 0, 0, Math.PI * 2);
      ctx.fillStyle = isDocked ? "rgba(180, 241, 108, .18)" : "rgba(88, 227, 221, .12)";
      ctx.fill();

      // Label
      ctx.textAlign = "center";
      ctx.font = "9px monospace";
      ctx.fillStyle = isDocked ? "#b4f16c" : "rgba(188, 232, 232, .75)";
      ctx.fillText(this.label, this.x, this.y - 94);

      // Docking ring
      const ringAlpha = isDocked ? 0.72 + Math.sin(elapsed * 7) * 0.18 : isHighlighted ? 0.55 : 0.24;
      ctx.strokeStyle = isDocked ? `rgba(180, 241, 108, ${ringAlpha})` : this.color;
      ctx.globalAlpha = isDocked ? 1 : ringAlpha + 0.2;
      ctx.lineWidth = isDocked ? 2.2 : 1.2;
      ctx.setLineDash([5, 6]);
      ctx.beginPath();
      ctx.ellipse(this.x, this.y, 74, 46, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.globalAlpha = 1;
      ctx.font = "8px monospace";
      ctx.fillStyle = isDocked ? "#b4f16c" : "rgba(165, 208, 210, .62)";
      ctx.fillText(isDocked ? "ALIGNED · SPACE TO CONDENSE" : "DOCK ZONE", this.x, this.y + 58);

      // Pressure bar when docked
      if (isDocked) {
        const barW = 76;
        ctx.fillStyle = "rgba(8, 20, 30, .85)";
        ctx.fillRect(this.x - barW / 2, this.y + 64, barW, 6);
        const sweet = this.pressure >= 0.45 && this.pressure <= 0.85;
        ctx.fillStyle = sweet ? "#b4f16c" : "#ffba68";
        ctx.fillRect(this.x - barW / 2, this.y + 64, barW * this.pressure, 6);
        ctx.font = "8px monospace";
        ctx.fillStyle = sweet ? "#b4f16c" : "#ffba68";
        ctx.fillText(`PRESSURE ${Math.round(this.pressure * 100)}%`, this.x, this.y + 81);
      }
      ctx.restore();
    }
  }

  class Isotope {
    constructor(isoKey, type) {
      this.isoKey = isoKey;
      this.spec = ISOTOPES[isoKey] || ISOTOPES.ISO12;
      this.type = type; // "pure" | "contaminated"
      this.halfLife = this.spec.halfLife;
      this.remaining = this.spec.halfLife;
      this.decayed = false;
    }

    tick(dt) {
      if (this.type !== "pure") return false;
      this.remaining -= dt;
      if (this.remaining <= 0) {
        this.remaining = 0;
        this.type = "contaminated";
        this.decayed = true;
        return true; // just decayed
      }
      return false;
    }

    get ratio() {
      return Math.max(0, Math.min(1, this.remaining / this.halfLife));
    }
  }

  class Flask {
    constructor() {
      this.capacity = 7;
      this.heat = 18;
      this.coolCooldown = 0;
      this.cargo = [];
    }

    reset() {
      this.heat = 18;
      this.coolCooldown = 0;
      this.cargo = [];
    }

    addHeat(amount) {
      this.heat = Math.min(100, this.heat + amount);
    }

    cool(amount = 18) {
      if (this.coolCooldown > 0 || this.heat <= 18) return false;
      this.heat = Math.max(18, this.heat - amount);
      this.coolCooldown = 1.4;
      return true;
    }

    isCritical() {
      return this.heat >= 85;
    }

    isWarning() {
      return this.heat >= 60 && this.heat < 85;
    }

    minHalfLifeRatio() {
      const pure = this.cargo.filter((item) => item.type === "pure");
      if (!pure.length) return null;
      return Math.min(...pure.map((item) => item.ratio));
    }
  }

  class Player {
    constructor() {
      this.x = WIDTH / 2;
      this.y = 468;
      this.flask = new Flask();
      this.invulnerable = 0;
      this.shake = 0;
    }

    reset() {
      this.x = WIDTH / 2;
      this.y = 468;
      this.flask.reset();
      this.invulnerable = 0;
      this.shake = 0;
    }

    draw(ctx, elapsed) {
      const x = this.x;
      const y = this.y;
      const shaking = this.shake > 0 ? Math.sin(elapsed * 80) * 4 * (this.shake / 0.4) : 0;
      ctx.save();
      ctx.translate(shaking, 0);
      if (this.invulnerable > 0 && Math.floor(elapsed * 14) % 2 === 0) ctx.globalAlpha = 0.42;

      // Magnetic capture scoop
      ctx.strokeStyle = "rgba(104, 232, 220, .72)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x - 29, y - 38);
      ctx.quadraticCurveTo(x, y - 20, x + 29, y - 38);
      ctx.stroke();
      ctx.fillStyle = "rgba(91, 232, 219, .09)";
      ctx.beginPath();
      ctx.ellipse(x, y - 34, 29, 8, 0, 0, Math.PI);
      ctx.fill();

      const heatRatio = Math.min(1, this.flask.heat / 100);
      const borderColor = this.flask.isCritical() ? "#ff4fa3" : this.flask.isWarning() ? "#ffba68" : "#72e8dc";
      const liquidColor = heatRatio > 0.8 ? "rgba(255, 79, 163, .82)" : heatRatio > 0.58 ? "rgba(255, 186, 104, .74)" : "rgba(88, 227, 221, .75)";

      ctx.shadowBlur = this.flask.isCritical() ? 18 : 10;
      ctx.shadowColor = borderColor;
      ctx.fillStyle = "rgba(18, 44, 58, .85)";
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(x - 11, y - 30);
      ctx.lineTo(x - 17, y - 19);
      ctx.lineTo(x - 22, y + 18);
      ctx.quadraticCurveTo(x - 22, y + 28, x - 12, y + 31);
      ctx.lineTo(x + 12, y + 31);
      ctx.quadraticCurveTo(x + 22, y + 28, x + 22, y + 18);
      ctx.lineTo(x + 17, y - 19);
      ctx.lineTo(x + 11, y - 30);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;

      const fillHeight = Math.min(26, this.flask.cargo.length * 3.7);
      if (fillHeight > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(x - 17, y - 15);
        ctx.lineTo(x - 21, y + 18);
        ctx.quadraticCurveTo(x - 21, y + 25, x - 12, y + 26);
        ctx.lineTo(x + 12, y + 26);
        ctx.quadraticCurveTo(x + 21, y + 25, x + 21, y + 18);
        ctx.lineTo(x + 17, y - 15);
        ctx.closePath();
        ctx.clip();
        ctx.fillStyle = liquidColor;
        ctx.fillRect(x - 23, y + 25 - fillHeight, 46, fillHeight + 10);
        ctx.fillStyle = "rgba(235, 255, 250, .5)";
        ctx.fillRect(x - 11, y - 10, 2, 20);
        ctx.restore();
      }

      ctx.strokeStyle = "rgba(179, 252, 235, .85)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x - 13, y - 31);
      ctx.lineTo(x + 13, y - 31);
      ctx.stroke();

      ctx.fillStyle = "rgba(220, 248, 240, .82)";
      ctx.font = "9px monospace";
      ctx.textAlign = "center";
      ctx.fillText(`${this.flask.cargo.length}/${this.flask.capacity}`, x, y + 44);
      ctx.fillStyle = "rgba(148, 194, 200, .62)";
      ctx.font = "8px monospace";
      ctx.fillText(this.flask.isCritical() ? "OVERHEAT RISK!" : "ALEMBIC FLASK", x, y + 57);

      if (this.flask.heat > 52) {
        ctx.strokeStyle = `rgba(255, 140, 95, ${0.25 + heatRatio * 0.4})`;
        ctx.lineWidth = 1.6;
        for (let i = 0; i < 3; i += 1) {
          const offset = Math.sin(elapsed * 3.4 + i) * 5;
          ctx.beginPath();
          ctx.moveTo(x - 9 + i * 8, y - 37);
          ctx.quadraticCurveTo(x - 16 + i * 8 + offset, y - 51, x - 8 + i * 8, y - 58);
          ctx.stroke();
        }
      }
      ctx.restore();
    }
  }

  class Vapor {
    constructor({ x, y, type, isoKey, speed, drift }) {
      this.x = x;
      this.y = y;
      this.baseX = x;
      this.type = type; // "pure" | "contaminated" | "decay"
      this.isoKey = isoKey;
      this.spec = ISOTOPES[isoKey] || ISOTOPES.ISO12;
      this.speed = speed;
      this.drift = drift;
      this.phase = Math.random() * Math.PI * 2;
      this.age = 0;
      this.halfLife = this.spec.halfLife;
      this.remaining = this.spec.halfLife;
      this.radius = type === "decay" ? 8 : type === "contaminated" ? 6.5 : 6;
      this.color = type === "decay" ? "#ff647c" : type === "contaminated" ? "#ffba68" : this.spec.color;
      this.trailClock = 0;
      this.trailX = x;
      this.trailY = y;
    }

    update(dt) {
      this.age += dt;
      this.y += this.speed * dt;
      this.x = this.baseX + Math.sin(this.age * 1.55 + this.phase) * this.drift;
      if (this.type === "pure") {
        this.remaining -= dt;
        if (this.remaining <= 0) {
          // Half-life expired in mid-air -> decays to contaminated
          this.type = "contaminated";
          this.color = "#ffba68";
          this.radius = 6.5;
          return "decayed";
        }
      }
      return null;
    }

    draw(ctx, elapsed) {
      const pulse = 0.78 + Math.sin(elapsed * 5 + this.phase) * 0.2;
      ctx.save();
      ctx.globalAlpha = pulse;
      ctx.shadowBlur = this.type === "decay" ? 16 : 13;
      ctx.shadowColor = this.color;
      ctx.fillStyle = this.color;
      ctx.beginPath();
      if (this.type === "decay") {
        const a = this.age * 2.1;
        ctx.moveTo(this.x + Math.cos(a) * this.radius, this.y + Math.sin(a) * this.radius);
        ctx.lineTo(this.x + Math.cos(a + 2.1) * this.radius, this.y + Math.sin(a + 2.1) * this.radius);
        ctx.lineTo(this.x + Math.cos(a + 4.2) * this.radius, this.y + Math.sin(a + 4.2) * this.radius);
        ctx.closePath();
      } else if (this.type === "contaminated") {
        ctx.moveTo(this.x, this.y - this.radius);
        ctx.lineTo(this.x + this.radius, this.y);
        ctx.lineTo(this.x, this.y + this.radius);
        ctx.lineTo(this.x - this.radius, this.y);
        ctx.closePath();
      } else {
        ctx.arc(this.x, this.y, this.radius * pulse, 0, Math.PI * 2);
      }
      ctx.fill();

      // Half-life ring for pure isotopes
      if (this.type === "pure") {
        const ratio = Math.max(0, this.remaining / this.halfLife);
        ctx.shadowBlur = 0;
        ctx.strokeStyle = ratio < 0.35 ? "#ff4fa3" : "#e7ffff";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius + 4, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio);
        ctx.stroke();
      }

      ctx.shadowBlur = 0;
      ctx.fillStyle = "#e7ffff";
      ctx.beginPath();
      ctx.arc(this.x, this.y, 1.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  class ParticleTrail {
    constructor({ x, y, fromX, fromY, radius = 14, life = 12, vx = 0, vy = 0 }) {
      this.x = x;
      this.y = y;
      this.fromX = fromX;
      this.fromY = fromY;
      this.radius = radius;
      this.life = life;
      this.maxLife = life;
      this.vx = vx;
      this.vy = vy;
    }

    update(dt) {
      this.life -= dt;
      if (this.vx !== 0 || this.vy !== 0) {
        this.x += this.vx * dt;
        this.y += this.vy * dt;
        this.fromX += this.vx * dt;
        this.fromY += this.vy * dt;
        if (this.x < 90 || this.x > WIDTH - 90) this.vx *= -1;
        if (this.y < 185 || this.y > 515) this.vy *= -1;
      }
      return this.life > 0;
    }

    draw(ctx) {
      const alpha = Math.min(0.58, (this.life / this.maxLife) * 0.58);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = "#ff4fa3";
      ctx.shadowBlur = 12;
      ctx.shadowColor = "#ff4fa3";
      ctx.lineWidth = this.radius * 1.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(this.fromX, this.fromY);
      ctx.lineTo(this.x, this.y);
      ctx.stroke();

      ctx.fillStyle = "rgba(255, 79, 163, .65)";
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  class ParticleSystem {
    constructor() {
      this.effects = [];
    }

    emit(x, y, color, count = 12) {
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 35 + Math.random() * 135;
        this.effects.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0.35 + Math.random() * 0.5,
          maxLife: 0.85,
          radius: 1.5 + Math.random() * 2.6,
          color
        });
      }
    }

    update(dt) {
      for (let i = this.effects.length - 1; i >= 0; i -= 1) {
        const e = this.effects[i];
        e.life -= dt;
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        e.vx *= 0.96;
        e.vy *= 0.96;
        if (e.life <= 0) this.effects.splice(i, 1);
      }
    }

    draw(ctx) {
      ctx.save();
      for (const e of this.effects) {
        ctx.globalAlpha = Math.max(0, e.life / e.maxLife);
        ctx.fillStyle = e.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = e.color;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  // =========================================================================
  // PERSISTENCE (localStorage)
  // =========================================================================
  function loadSave() {
    const defaults = {
      unlockedLevel: 1,
      bestScores: [0, 0, 0, 0, 0],
      settings: { sfx: true, music: true, mouseControl: true }
    };
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return {
        unlockedLevel: Math.max(1, Math.min(5, Number(parsed.unlockedLevel) || 1)),
        bestScores: Array.isArray(parsed.bestScores) && parsed.bestScores.length === 5
          ? parsed.bestScores.map((n) => Math.max(0, Number(n) || 0))
          : defaults.bestScores,
        settings: {
          sfx: parsed.settings?.sfx !== false,
          music: parsed.settings?.music !== false,
          mouseControl: parsed.settings?.mouseControl !== false
        }
      };
    } catch {
      return defaults;
    }
  }

  function writeSave(data) {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota / private mode errors
    }
  }

  let saveData = loadSave();

  // =========================================================================
  // AUDIO ENGINE (Web Audio API SFX + Ambient Synth Music)
  // =========================================================================
  let audioContext = null;
  let soundAvailable = Boolean(window.AudioContext || window.webkitAudioContext);
  let musicTimer = null;
  let musicStep = 0;

  function ensureAudio() {
    if (!soundAvailable) return null;
    try {
      const AudioContextType = window.AudioContext || window.webkitAudioContext;
      audioContext = audioContext || new AudioContextType();
      if (audioContext.state === "suspended") {
        audioContext.resume().catch(() => {});
      }
      return audioContext;
    } catch {
      soundAvailable = false;
      return null;
    }
  }

  function playSound(kind) {
    if (!saveData.settings.sfx || !soundAvailable) return;
    const ctxAudio = ensureAudio();
    if (!ctxAudio) return;

    const patterns = {
      start: [[392, 0.09, "sine"], [523, 0.11, "sine"], [659, 0.15, "sine"]],
      collect: [[680, 0.07, "sine"]],
      contaminate: [[230, 0.12, "sawtooth"], [180, 0.15, "triangle"]],
      dock: [[440, 0.07, "triangle"], [660, 0.11, "sine"]],
      cool: [[580, 0.08, "sine"], [420, 0.12, "triangle"]],
      blocked: [[155, 0.06, "square"]],
      decay: [[310, 0.08, "triangle"], [210, 0.12, "sine"]],
      collision: [[180, 0.14, "sawtooth"], [105, 0.22, "triangle"]],
      condense: [[440, 0.08, "sine"], [660, 0.11, "sine"], [880, 0.17, "sine"]],
      combo: [[523, 0.07, "sine"], [659, 0.07, "sine"], [784, 0.1, "sine"], [1046, 0.17, "sine"]],
      warning: [[320, 0.08, "square"], [280, 0.08, "square"]],
      overheat: [[160, 0.18, "sawtooth"], [115, 0.2, "sawtooth"], [82, 0.3, "triangle"]],
      victory: [[523, 0.12, "sine"], [659, 0.12, "sine"], [784, 0.12, "sine"], [1046, 0.28, "sine"]]
    };

    let offset = 0;
    for (const [freq, dur, wave] of patterns[kind] || []) {
      const osc = ctxAudio.createOscillator();
      const gain = ctxAudio.createGain();
      const start = ctxAudio.currentTime + offset;
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.045, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      osc.connect(gain);
      gain.connect(ctxAudio.destination);
      osc.start(start);
      osc.stop(start + dur);
      offset += dur * 0.72;
    }
  }

  function startMusicLoop() {
    if (musicTimer || !saveData.settings.music || !soundAvailable) return;
    const notes = [130.81, 164.81, 196.0, 246.94, 196.0, 164.81];
    musicTimer = window.setInterval(() => {
      if (!saveData.settings.music || game.state !== STATES.PLAYING) return;
      const ctxAudio = ensureAudio();
      if (!ctxAudio || ctxAudio.state !== "running") return;
      const freq = notes[musicStep % notes.length];
      musicStep += 1;
      const osc = ctxAudio.createOscillator();
      const gain = ctxAudio.createGain();
      const now = ctxAudio.currentTime;
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.016, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      osc.connect(gain);
      gain.connect(ctxAudio.destination);
      osc.start(now);
      osc.stop(now + 0.46);
    }, 520);
  }

  function stopMusicLoop() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  // =========================================================================
  // GAME ENGINE STATE
  // =========================================================================
  const player = new Player();
  const particleSystem = new ParticleSystem();

  const game = {
    state: STATES.MENU,
    subScreen: null, // "INSTRUCTIONS" | "SETTINGS" | null
    levelIndex: 0,
    levelTime: LEVELS[0].seconds,
    levelScore: 0,
    score: 0,
    elixirsCollected: 0,
    combo: 0,
    maxCombo: 0,
    lives: 3,
    activeIsoKey: "ISO12",
    rings: [],
    alembics: [],
    dockedAlembic: null,
    particles: [],
    trails: [],
    keys: new Set(),
    mouseX: WIDTH / 2,
    mouseY: 468,
    mouseControl: false,
    spawnClock: 0,
    trailSpawnClock: 0,
    blockedClock: 0,
    warningClock: 0,
    toast: "",
    toastTime: 0,
    feedback: "Select Play or a level to begin isotope distillation.",
    endReason: "",
    elapsed: 0,
    hudClock: 0,
    lastFrame: 0
  };

  const stars = Array.from({ length: 72 }, (_, idx) => ({
    x: (idx * 197 + 31) % WIDTH,
    y: (idx * 113 + 17) % HEIGHT,
    size: idx % 7 === 0 ? 2 : 1,
    phase: idx * 0.71
  }));

  function currentLevel() {
    return LEVELS[game.levelIndex];
  }

  function setFeedback(msg) {
    game.feedback = msg;
    feedbackValue.textContent = msg;
  }

  // =========================================================================
  // UI SCREENS & NAVIGATION
  // =========================================================================
  function hideAllScreens() {
    [
      menuScreen,
      levelSelectScreen,
      instructionsScreen,
      settingsScreen,
      pauseScreen,
      levelCompleteScreen,
      gameOverScreen,
      victoryScreen
    ].forEach((el) => el.classList.add("hidden"));
  }

  function renderLevelGrid() {
    levelGrid.replaceChildren();
    LEVELS.forEach((lvl, idx) => {
      const unlocked = idx + 1 <= saveData.unlockedLevel;
      const best = saveData.bestScores[idx] || 0;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "level-tile";
      btn.disabled = !unlocked;
      btn.innerHTML = `
        <div class="level-tile-head">
          <span>LEVEL 0${lvl.id}</span>
          <span>${unlocked ? "UNLOCKED" : "LOCKED"}</span>
        </div>
        <h3>${lvl.name}</h3>
        <p>${lvl.description}</p>
        <div class="level-tile-meta">TARGET ${lvl.targetScore} PTS · ${lvl.targetElixirs} ELIXIRS · BEST ${String(best).padStart(5, "0")}</div>
      `;
      btn.addEventListener("click", () => {
        startLevel(idx, true);
      });
      levelGrid.append(btn);
    });
  }

  function syncSettingsUI() {
    const { sfx, music, mouseControl } = saveData.settings;
    settingSfxBtn.innerHTML = `${sfx ? "Enabled" : "Muted"} <span>${sfx ? "♪" : "×"}</span>`;
    settingSfxBtn.setAttribute("aria-pressed", String(sfx));
    settingMusicBtn.innerHTML = `${music ? "Enabled" : "Muted"} <span>${music ? "♫" : "×"}</span>`;
    settingMusicBtn.setAttribute("aria-pressed", String(music));
    settingMouseBtn.innerHTML = `${mouseControl ? "Enabled" : "Disabled"} <span>⌖</span>`;
    settingMouseBtn.setAttribute("aria-pressed", String(mouseControl));

    soundButton.disabled = !soundAvailable;
    soundButton.setAttribute("aria-pressed", String(sfx));
    soundButton.innerHTML = `${sfx ? "Sound on" : "Sound off"} <span>${sfx ? "♪" : "×"}</span>`;
    menuSoundBtn.innerHTML = `Sound: ${sfx ? "On" : "Off"} <span>${sfx ? "♪" : "×"}</span>`;
    menuSoundBtn.setAttribute("aria-pressed", String(sfx));

    const totalBest = saveData.bestScores.reduce((a, b) => a + b, 0);
    bestTotalReadout.textContent = `BEST TOTAL SCORE: ${String(totalBest).padStart(5, "0")} · UNLOCKED: ${saveData.unlockedLevel} / 5`;
  }

  function showScreen(state, subScreen = null) {
    game.state = state;
    game.subScreen = subScreen;
    hideAllScreens();

    if (state === STATES.PLAYING) {
      screenOverlay.classList.add("hidden");
    } else {
      screenOverlay.classList.remove("hidden");
      if (subScreen === "INSTRUCTIONS") {
        instructionsScreen.classList.remove("hidden");
      } else if (subScreen === "SETTINGS") {
        syncSettingsUI();
        settingsScreen.classList.remove("hidden");
      } else if (state === STATES.MENU) {
        syncSettingsUI();
        menuScreen.classList.remove("hidden");
      } else if (state === STATES.LEVEL_SELECT) {
        renderLevelGrid();
        levelSelectScreen.classList.remove("hidden");
      } else if (state === STATES.PAUSED) {
        pauseScreen.classList.remove("hidden");
      } else if (state === STATES.LEVEL_COMPLETE) {
        levelCompleteScreen.classList.remove("hidden");
      } else if (state === STATES.GAME_OVER) {
        gameOverScreen.classList.remove("hidden");
      } else if (state === STATES.VICTORY) {
        victoryScreen.classList.remove("hidden");
      }
    }
    updateHud();
  }

  // =========================================================================
  // LEVEL INITIALIZATION & PROGRESSION
  // =========================================================================
  function startLevel(levelIdx, resetTotalScore = false) {
    game.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, levelIdx));
    const lvl = currentLevel();
    if (resetTotalScore) game.score = 0;

    game.levelTime = lvl.seconds;
    game.levelScore = 0;
    game.elixirsCollected = 0;
    game.combo = 0;
    game.maxCombo = 0;
    game.lives = lvl.lives;
    game.activeIsoKey = lvl.isotopes[0];

    player.reset();
    game.rings = lvl.rings.map((r) => new CyclotronRing(r));
    game.alembics = lvl.alembics.map((a) => new Alembic(a));
    game.dockedAlembic = null;
    game.particles = [];
    game.trails = [];
    particleSystem.effects = [];
    game.keys.clear();
    game.mouseControl = false;
    game.spawnClock = 0;
    game.trailSpawnClock = 0;
    game.blockedClock = 0;
    game.warningClock = 0;
    game.endReason = "";
    game.toast = `LEVEL ${lvl.id} · ${lvl.name.toUpperCase()}`;
    game.toastTime = 2.2;

    sectorLabel.textContent = lvl.sector;
    setFeedback(`Level ${lvl.id}: Collect pure vapor, dock at an alembic, and press Space.`);
    showScreen(STATES.PLAYING);
    canvas.focus();
    playSound("start");
    startMusicLoop();
  }

  function updateHud() {
    const lvl = currentLevel();
    scoreValue.textContent = String(game.score).padStart(5, "0");
    levelValue.innerHTML = `${String(lvl.id).padStart(2, "0")} <small>/ 05</small>`;
    timerValue.innerHTML = `${Math.max(0, game.levelTime).toFixed(1)}<span>s</span>`;
    timerValue.style.color = game.levelTime <= 12 ? "var(--red)" : "";

    comboValue.textContent = `× ${game.combo}`;
    comboValue.style.color = game.combo >= 2 ? "var(--green)" : "";

    const iso = ISOTOPES[game.activeIsoKey] || ISOTOPES.ISO12;
    isotopeValue.textContent = iso.code;
    isotopeValue.style.color = iso.color;

    elixirValue.innerHTML = `${game.elixirsCollected} <small>/ ${lvl.targetElixirs}</small>`;

    const heat = Math.round(player.flask.heat);
    heatValue.textContent = `${heat}%`;
    heatMeter.style.width = `${Math.min(100, Math.max(0, heat))}%`;
    heatMeterTrack.setAttribute("aria-valuenow", String(heat));
    const heatColor = heat >= 85 ? "var(--magenta)" : heat >= 60 ? "var(--amber)" : "var(--cyan)";
    heatMeter.style.background = heatColor;
    heatMeter.style.color = heatColor;
    heatValue.style.color = heatColor;

    const hlRatio = player.flask.minHalfLifeRatio();
    if (hlRatio === null) {
      halfLifeValue.textContent = "--";
      halfLifeMeter.style.width = "100%";
      halfLifeMeter.style.background = "var(--cyan)";
      halfLifeTrack.setAttribute("aria-valuenow", "100");
    } else {
      const pct = Math.round(hlRatio * 100);
      halfLifeValue.textContent = `${pct}%`;
      halfLifeMeter.style.width = `${pct}%`;
      halfLifeMeter.style.background = pct < 35 ? "var(--magenta)" : pct < 65 ? "var(--amber)" : "var(--green)";
      halfLifeTrack.setAttribute("aria-valuenow", String(pct));
    }

    healthValue.replaceChildren();
    for (let i = 0; i < lvl.lives; i += 1) {
      const pip = document.createElement("span");
      pip.className = `health-pip${i < game.lives ? " active" : ""}`;
      pip.setAttribute("aria-hidden", "true");
      healthValue.append(pip);
    }
    healthValue.setAttribute("aria-label", `${game.lives} of ${lvl.lives} integrity`);

    // Trail warning badge
    if (game.trails.length > 0 && game.state === STATES.PLAYING) {
      trailWarningBadge.classList.remove("hidden");
    } else {
      trailWarningBadge.classList.add("hidden");
    }

    // Lab status
    if (player.flask.isCritical()) {
      labStatusText.textContent = "THERMAL CRITICAL";
      labStatusText.style.color = "var(--magenta)";
    } else {
      labStatusText.textContent = game.state === STATES.PAUSED ? "CYCLE SUSPENDED" : "CONTAINMENT ONLINE";
      labStatusText.style.color = "#a4c6c3";
    }

    if (game.state === STATES.PLAYING) {
      const dockTag = game.dockedAlembic ? ` · DOCKED (${game.dockedAlembic.label})` : "";
      objectiveValue.textContent = `${lvl.name.toUpperCase()} · ${game.levelScore}/${lvl.targetScore} PTS${dockTag}`;
    } else {
      objectiveValue.textContent = game.state;
    }

    // Control deck button states
    startButton.disabled = game.state === STATES.PLAYING || game.state === STATES.PAUSED;
    coolButton.disabled = game.state !== STATES.PLAYING || player.flask.coolCooldown > 0 || player.flask.heat <= 18;
    pauseButton.disabled = game.state !== STATES.PLAYING;
    resumeButton.disabled = game.state !== STATES.PAUSED;
    syncSettingsUI();
  }

  // =========================================================================
  // GAMEPLAY MECHANICS
  // =========================================================================
  function spawnVapor() {
    const lvl = currentLevel();
    const roll = Math.random();
    const type = roll < lvl.hazardChance
      ? "decay"
      : roll < lvl.hazardChance + lvl.contaminatedChance
        ? "contaminated"
        : "pure";

    const isoKey = lvl.isotopes[Math.floor(Math.random() * lvl.isotopes.length)];
    const x = 180 + Math.random() * (WIDTH - 360);
    game.particles.push(new Vapor({
      x,
      y: 120 + Math.random() * 36,
      type,
      isoKey,
      speed: lvl.speed * (0.76 + Math.random() * 0.56),
      drift: (Math.random() - 0.5) * 92
    }));
  }

  function spawnMovingTrail() {
    const lvl = currentLevel();
    if (!lvl.movingTrails || game.trails.length > 140) return;
    const fromLeft = Math.random() < 0.5;
    const y = 260 + Math.random() * 210;
    const x = fromLeft ? 105 : WIDTH - 105;
    const vx = (fromLeft ? 1 : -1) * lvl.trailSpeed;
    game.trails.push(new ParticleTrail({
      x,
      y,
      fromX: x - Math.sign(vx) * 26,
      fromY: y,
      radius: 13,
      life: 10,
      vx,
      vy: (Math.random() - 0.5) * 18
    }));
  }

  function collectVapor(vapor) {
    if (player.flask.cargo.length >= player.flask.capacity) return false;
    if (vapor.type === "contaminated") {
      player.flask.cargo.push(new Isotope(vapor.isoKey, "contaminated"));
      player.flask.addHeat(12);
      setFeedback(`Contaminant captured · flask temperature ${Math.round(player.flask.heat)}%`);
      game.toast = "CONTAMINATION · HEAT RISING";
      playSound("contaminate");
      particleSystem.emit(vapor.x, vapor.y, "#ffba68", 10);
    } else {
      const iso = new Isotope(vapor.isoKey, "pure");
      player.flask.cargo.push(iso);
      game.activeIsoKey = vapor.isoKey;
      player.flask.addHeat(1.5);
      setFeedback(game.dockedAlembic
        ? `${iso.spec.code} secured · press Space to condense.`
        : `${iso.spec.code} secured · dock at an alembic before half-life expires.`);
      game.toast = `${iso.spec.code} CAPTURED`;
      playSound("collect");
      particleSystem.emit(vapor.x, vapor.y, iso.spec.color, 9);
    }
    game.toastTime = 1.0;
    return true;
  }

  function triggerCoolFlask() {
    if (game.state !== STATES.PLAYING) return;
    if (player.flask.cool(18)) {
      playSound("cool");
      particleSystem.emit(player.x, player.y - 10, "#58e3dd", 14);
      game.toast = "FLASK COOLED -18%";
      game.toastTime = 0.9;
      setFeedback(`Cooling vent activated · flask temperature ${Math.round(player.flask.heat)}%.`);
      updateHud();
    } else if (player.flask.coolCooldown > 0) {
      setFeedback("Cooling vent recharging...");
    }
  }

  function takeHit(reason) {
    if (player.invulnerable > 0 || game.state !== STATES.PLAYING) return;
    game.lives = Math.max(0, game.lives - 1);
    player.invulnerable = 1.3;
    player.shake = 0.38;
    game.combo = 0;
    player.flask.addHeat(8);
    game.toast = reason;
    game.toastTime = 1.4;
    setFeedback(`${reason} · integrity ${game.lives}/${currentLevel().lives}`);
    particleSystem.emit(player.x, player.y - 20, "#ff4fa3", 20);
    playSound("collision");

    if (game.lives === 0) {
      triggerGameOver("REACTOR INTEGRITY DEPLETED");
    } else if (player.flask.heat >= 100) {
      handleOverheat();
    }
    updateHud();
  }

  function handleOverheat() {
    if (game.state !== STATES.PLAYING) return;
    game.lives = Math.max(0, game.lives - 1);
    player.flask.heat = 72;
    player.flask.cargo = [];
    game.combo = 0;
    player.invulnerable = 1.2;
    player.shake = 0.55;
    particleSystem.emit(player.x, player.y, "#ff4fa3", 32);
    playSound("overheat");

    if (game.lives === 0) {
      triggerGameOver("FLASK OVERHEATED AT 100%");
    } else {
      game.toast = "OVERHEAT PENALTY · INTEGRITY -1";
      game.toastTime = 2.0;
      setFeedback("Flask overheated! Cargo vented and integrity lost. Press E to cool.");
    }
    updateHud();
  }

  function condense() {
    if (game.state !== STATES.PLAYING) return;
    const alembic = game.dockedAlembic;
    if (!alembic) {
      setFeedback("Dock inside an Alembic Chamber before condensing.");
      game.toast = "DOCK AT AN ALEMBIC CHAMBER";
      game.toastTime = 1.1;
      return;
    }
    if (player.flask.heat >= 95) {
      setFeedback("CRITICAL TEMPERATURE! Press E to cool flask before condensing.");
      game.toast = "TOO HOT · COOL FLASK FIRST (E)";
      game.toastTime = 1.3;
      playSound("warning");
      return;
    }
    if (player.flask.cargo.length === 0) {
      setFeedback("Chamber aligned · collect vapor before condensing.");
      game.toast = "FLASK IS EMPTY";
      game.toastTime = 0.8;
      return;
    }

    const lvl = currentLevel();
    const batch = player.flask.cargo.splice(0, player.flask.cargo.length);
    const pureItems = batch.filter((item) => item.type === "pure");
    const contaminatedCount = batch.length - pureItems.length;
    const clean = pureItems.length > 0 && contaminatedCount === 0;

    // Pressure sweet spot bonus (45% - 85%)
    const pressureBonus = alembic.pressure >= 0.45 && alembic.pressure <= 0.85 ? 1.2 : 0.9;

    if (clean) {
      game.combo += 1;
      game.maxCombo = Math.max(game.maxCombo, game.combo);
      game.elixirsCollected += 1;
    } else {
      game.combo = 0;
    }

    const basePoints = pureItems.reduce((sum, item) => sum + item.spec.points, 0);
    const comboMult = 1 + Math.min(Math.max(0, game.combo - 1), 8) * 0.2;
    const tempBonus = player.flask.heat < 60 ? 5 : 0;
    const points = Math.round(basePoints * comboMult * pressureBonus) + (clean ? tempBonus : 0);

    game.score += points;
    game.levelScore += points;
    player.flask.addHeat(lvl.heatPerCondense + batch.length * 1.4);

    particleSystem.emit(alembic.x, alembic.y - 30, clean ? "#b4f16c" : "#ffba68", 24);

    if (player.flask.heat >= 100) {
      handleOverheat();
      return;
    }

    if (clean) {
      const timeBonus = 3.5 + Math.min(game.combo - 1, 4);
      game.levelTime += timeBonus;
      game.toast = `PURE ELIXIR ×${game.combo} · +${points} PTS · +${timeBonus.toFixed(1)}s`;
      setFeedback(`Pure elixir distilled! Combo ×${game.combo} · +${points} pts · +${timeBonus.toFixed(1)}s`);
      playSound(game.combo > 1 ? "combo" : "condense");
    } else {
      game.toast = contaminatedCount
        ? `CONTAMINATED BATCH · COMBO RESET · +${points} PTS`
        : "DECAYED CARGO · NO PURE ELIXIR";
      setFeedback(`${contaminatedCount} contaminant(s) reduced efficiency. Keep pure cargo fresh!`);
      playSound("condense");
    }
    game.toastTime = 1.6;

    // Check level win condition
    if (
      game.levelScore >= lvl.targetScore &&
      game.elixirsCollected >= lvl.targetElixirs &&
      game.maxCombo >= lvl.minComboRequired
    ) {
      completeLevel();
    } else if (game.levelScore >= lvl.targetScore && game.elixirsCollected >= lvl.targetElixirs) {
      setFeedback(`Target score met! Achieve a ×${lvl.minComboRequired} clean combo to stabilize.`);
    }
    updateHud();
  }

  function completeLevel() {
    const lvl = currentLevel();
    const timeBonus = Math.round(game.levelTime * 2);
    const tempBonus = player.flask.heat < 60 ? 25 : 0;
    game.score += timeBonus + tempBonus;
    game.levelScore += timeBonus + tempBonus;

    // Save progress
    if (game.levelScore > saveData.bestScores[game.levelIndex]) {
      saveData.bestScores[game.levelIndex] = game.levelScore;
    }
    if (lvl.id < LEVELS.length && saveData.unlockedLevel < lvl.id + 1) {
      saveData.unlockedLevel = lvl.id + 1;
    }
    writeSave(saveData);

    if (game.levelIndex === LEVELS.length - 1) {
      playSound("victory");
      victoryStats.innerHTML = `
        <div class="stat-box"><span>FINAL SCORE</span><strong>${String(game.score).padStart(5, "0")}</strong></div>
        <div class="stat-box"><span>MAX COMBO</span><strong>× ${game.maxCombo}</strong></div>
        <div class="stat-box"><span>ELIXIRS ISOLATED</span><strong>${game.elixirsCollected}</strong></div>
        <div class="stat-box"><span>TIME BONUS</span><strong>+${timeBonus} PTS</strong></div>
      `;
      showScreen(STATES.VICTORY);
    } else {
      playSound("combo");
      levelCompleteTitle.textContent = `${lvl.name} Stabilized`;
      levelCompleteStats.innerHTML = `
        <div class="stat-box"><span>LEVEL SCORE</span><strong>${game.levelScore} PTS</strong></div>
        <div class="stat-box"><span>PURE ELIXIRS</span><strong>${game.elixirsCollected} / ${lvl.targetElixirs}</strong></div>
        <div class="stat-box"><span>TIME &amp; TEMP BONUS</span><strong>+${timeBonus + tempBonus} PTS</strong></div>
        <div class="stat-box"><span>MAX COMBO</span><strong>× ${game.maxCombo}</strong></div>
      `;
      showScreen(STATES.LEVEL_COMPLETE);
    }
  }

  function triggerGameOver(reason) {
    game.endReason = reason;
    playSound("overheat");
    gameOverReason.textContent = reason;
    gameOverStats.innerHTML = `
      <div class="stat-box"><span>LEVEL</span><strong>0${currentLevel().id} / 05</strong></div>
      <div class="stat-box"><span>SCORE</span><strong>${String(game.score).padStart(5, "0")}</strong></div>
      <div class="stat-box"><span>ELIXIRS</span><strong>${game.elixirsCollected} / ${currentLevel().targetElixirs}</strong></div>
      <div class="stat-box"><span>MAX COMBO</span><strong>× ${game.maxCombo}</strong></div>
    `;
    showScreen(STATES.GAME_OVER);
  }

  // =========================================================================
  // MOVEMENT & COLLISION
  // =========================================================================
  function canOccupy(x, y, fromX = player.x, fromY = player.y) {
    if (x < FLASK_MIN_X || x > FLASK_MAX_X || y < FLASK_MIN_Y || y > FLASK_MAX_Y) return false;
    return !game.trails.some((trail) => {
      const clearance = trail.radius + 21;
      const nextGap = Math.hypot(x - trail.x, y - trail.y);
      if (nextGap >= clearance) return false;
      const currentGap = Math.hypot(fromX - trail.x, fromY - trail.y);
      return currentGap >= clearance || nextGap < currentGap - 0.1;
    });
  }

  function movePlayer(dx, dy) {
    const fromX = player.x;
    const fromY = player.y;
    const nextX = fromX + dx;
    const nextY = fromY + dy;
    let blocked = false;
    if (canOccupy(nextX, nextY, fromX, fromY)) {
      player.x = nextX;
      player.y = nextY;
    } else {
      blocked = true;
      if (canOccupy(nextX, fromY, fromX, fromY)) player.x = nextX;
      if (canOccupy(player.x, nextY, player.x, player.y)) player.y = nextY;
    }
    if (blocked && game.blockedClock <= 0) {
      game.blockedClock = 0.45;
      setFeedback("Decay trail blocks this route · steer around the magenta path.");
      game.toast = "DECAY TRAIL · PATH BLOCKED";
      game.toastTime = 0.8;
      particleSystem.emit(fromX, fromY - 20, "#ff4fa3", 6);
      playSound("blocked");
    }
  }

  // =========================================================================
  // UPDATE & RENDER LOOP
  // =========================================================================
  function update(dt) {
    game.elapsed += dt;
    game.toastTime = Math.max(0, game.toastTime - dt);
    player.invulnerable = Math.max(0, player.invulnerable - dt);
    player.shake = Math.max(0, player.shake - dt);
    player.flask.coolCooldown = Math.max(0, player.flask.coolCooldown - dt);
    game.blockedClock = Math.max(0, game.blockedClock - dt);
    game.warningClock = Math.max(0, game.warningClock - dt);

    particleSystem.update(dt);
    if (game.state !== STATES.PLAYING) return;

    const lvl = currentLevel();

    // Update trails
    for (let i = game.trails.length - 1; i >= 0; i -= 1) {
      if (!game.trails[i].update(dt)) game.trails.splice(i, 1);
    }

    // Player movement (Keyboard or Mouse)
    const moveLeft = game.keys.has("ArrowLeft") || game.keys.has("a") || game.keys.has("A");
    const moveRight = game.keys.has("ArrowRight") || game.keys.has("d") || game.keys.has("D");
    const moveUp = game.keys.has("ArrowUp") || game.keys.has("w") || game.keys.has("W");
    const moveDown = game.keys.has("ArrowDown") || game.keys.has("s") || game.keys.has("S");

    if (moveLeft || moveRight || moveUp || moveDown) {
      game.mouseControl = false;
      const dx = Number(moveRight) - Number(moveLeft);
      const dy = Number(moveDown) - Number(moveUp);
      const mag = Math.hypot(dx, dy) || 1;
      movePlayer((dx / mag) * 355 * dt, (dy / mag) * 355 * dt);
    } else if (game.mouseControl && saveData.settings.mouseControl) {
      const dx = game.mouseX - player.x;
      const dy = game.mouseY - player.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 2) {
        const step = Math.min(dist, 385 * dt);
        movePlayer((dx / dist) * step, (dy / dist) * step);
      }
    }

    // Check docking at any Alembic
    const docked = game.alembics.find((a) => a.isAligned(player.x, player.y)) || null;
    if (docked !== game.dockedAlembic) {
      game.dockedAlembic = docked;
      if (docked) {
        playSound("dock");
        setFeedback(player.flask.cargo.length
          ? `Docked at ${docked.label} · Space or click to condense.`
          : `Docked at ${docked.label} · collect vapor first.`);
      }
    }
    if (docked) {
      if (moveUp) docked.pressure = Math.min(1, docked.pressure + 0.5 * dt);
      if (moveDown) docked.pressure = Math.max(0.2, docked.pressure - 0.5 * dt);
    }

    // Half-life decay for cargo inside the flask
    let anyDecayed = false;
    for (const item of player.flask.cargo) {
      if (item.tick(dt)) anyDecayed = true;
    }
    if (anyDecayed) {
      playSound("decay");
      game.toast = "ISOTOPE DECAYED IN FLASK!";
      game.toastTime = 1.1;
      setFeedback("An isotope in your flask decayed! Dock faster next cycle.");
      particleSystem.emit(player.x, player.y - 12, "#ffba68", 8);
    }

    // Timer & passive flask cooling
    game.levelTime -= dt;
    player.flask.heat = Math.max(18, player.flask.heat - lvl.passiveCool * dt);

    if (player.flask.isCritical() && game.warningClock <= 0) {
      game.warningClock = 1.8;
      playSound("warning");
    }
    if (player.flask.heat >= 100) {
      handleOverheat();
      return;
    }
    if (game.levelTime <= 0) {
      game.levelTime = 0;
      triggerGameOver("CYCLE TIMER EXPIRED");
      return;
    }

    // Spawning vapor & moving trails
    game.spawnClock += dt;
    if (game.spawnClock >= lvl.spawnEvery) {
      game.spawnClock -= lvl.spawnEvery;
      spawnVapor();
    }
    if (lvl.movingTrails) {
      game.trailSpawnClock += dt;
      if (game.trailSpawnClock >= 2.6) {
        game.trailSpawnClock = 0;
        spawnMovingTrail();
      }
    }

    // Update falling vapor & collisions
    for (let i = game.particles.length - 1; i >= 0; i -= 1) {
      const v = game.particles[i];
      const event = v.update(dt);
      if (event === "decayed") {
        particleSystem.emit(v.x, v.y, "#ffba68", 5);
      }

      if (v.type === "decay") {
        v.trailClock += dt;
        if (v.trailClock >= 0.14) {
          v.trailClock -= 0.14;
          game.trails.push(new ParticleTrail({
            x: v.x,
            y: v.y,
            fromX: v.trailX,
            fromY: v.trailY,
            radius: 13,
            life: 11
          }));
          v.trailX = v.x;
          v.trailY = v.y;
          if (game.trails.length > 220) game.trails.shift();
        }
      }

      const gap = Math.hypot(v.x - player.x, v.y - (player.y - 20));
      if (v.type === "decay" && gap < 30) {
        game.particles.splice(i, 1);
        takeHit("DECAY COLLISION · INTEGRITY -1");
        if (game.state !== STATES.PLAYING) return;
        continue;
      }
      if (v.type !== "decay" && gap < 32 && collectVapor(v)) {
        game.particles.splice(i, 1);
        if (player.flask.heat >= 100) {
          handleOverheat();
          return;
        }
        continue;
      }
      if (v.y > HEIGHT + 18) game.particles.splice(i, 1);
    }

    game.hudClock += dt;
    if (game.hudClock >= 0.08) {
      game.hudClock = 0;
      updateHud();
    }
  }

  function drawBackground() {
    const grad = ctx.createLinearGradient(0, 0, 0, HEIGHT);
    grad.addColorStop(0, "#091624");
    grad.addColorStop(0.55, "#07121e");
    grad.addColorStop(1, "#040a12");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    const glow = ctx.createRadialGradient(500, 295, 20, 500, 295, 420);
    glow.addColorStop(0, "rgba(88, 227, 221, .11)");
    glow.addColorStop(0.55, "rgba(183, 123, 255, .07)");
    glow.addColorStop(1, "rgba(10, 22, 36, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    ctx.save();
    ctx.strokeStyle = "rgba(119, 178, 191, .05)";
    ctx.lineWidth = 1;
    for (let x = 20; x < WIDTH; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, HEIGHT); ctx.stroke();
    }
    for (let y = 16; y < HEIGHT; y += 40) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(WIDTH, y); ctx.stroke();
    }
    for (const star of stars) {
      const alpha = 0.16 + (Math.sin(game.elapsed * 1.4 + star.phase) + 1) * 0.18;
      ctx.fillStyle = `rgba(146, 225, 222, ${alpha})`;
      ctx.fillRect(star.x, star.y, star.size, star.size);
    }
    ctx.restore();
  }

  function drawCargoHUDOnCanvas() {
    if (game.state !== STATES.PLAYING) return;
    const x = 26;
    ctx.save();
    ctx.fillStyle = "rgba(8, 21, 31, .78)";
    ctx.beginPath();
    ctx.roundRect(x, 20, 178, 62, 8);
    ctx.fill();
    ctx.strokeStyle = "rgba(117, 202, 205, .24)";
    ctx.stroke();

    const pureCount = player.flask.cargo.filter((c) => c.type === "pure").length;
    const contamCount = player.flask.cargo.length - pureCount;
    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(180, 218, 222, .8)";
    ctx.font = "9px monospace";
    ctx.fillText(`PURE ${pureCount} · CONTAM ${contamCount}`, x + 12, 40);

    for (let i = 0; i < player.flask.capacity; i += 1) {
      const item = player.flask.cargo[i];
      ctx.beginPath();
      ctx.arc(x + 18 + i * 22, 62, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = !item
        ? "rgba(135, 170, 179, .18)"
        : item.type === "contaminated"
          ? "#ffba68"
          : item.spec.color;
      ctx.shadowBlur = item ? 9 : 0;
      ctx.shadowColor = ctx.fillStyle;
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    // Right-hand target readout
    const lvl = currentLevel();
    ctx.textAlign = "right";
    ctx.fillStyle = game.dockedAlembic ? "#b4f16c" : "rgba(163, 197, 197, .65)";
    ctx.font = "9px monospace";
    ctx.fillText(game.dockedAlembic ? "DOCKED · SPACE / CLICK" : "DOCK TO CONDENSE", WIDTH - 26, 38);
    ctx.fillStyle = "#b4f16c";
    ctx.font = "12px monospace";
    ctx.fillText(`${game.levelScore} / ${lvl.targetScore} PTS`, WIDTH - 26, 58);
    if (lvl.minComboRequired > 0) {
      ctx.fillStyle = game.maxCombo >= lvl.minComboRequired ? "#b4f16c" : "#ffba68";
      ctx.font = "9px monospace";
      ctx.fillText(`MIN COMBO: ×${game.maxCombo} / ×${lvl.minComboRequired}`, WIDTH - 26, 75);
    }
    ctx.restore();
  }

  function drawToast() {
    if (game.state !== STATES.PLAYING || game.toastTime <= 0) return;
    ctx.save();
    ctx.globalAlpha = Math.min(1, game.toastTime * 2);
    ctx.fillStyle = "rgba(5, 18, 28, .85)";
    ctx.beginPath();
    ctx.roundRect(WIDTH / 2 - 195, 22, 390, 32, 8);
    ctx.fill();
    ctx.strokeStyle = "rgba(88, 227, 221, .35)";
    ctx.stroke();
    ctx.fillStyle = "#d9fff5";
    ctx.font = "500 11px monospace";
    ctx.textAlign = "center";
    ctx.fillText(game.toast, WIDTH / 2, 42);
    ctx.restore();
  }

  function render() {
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
    drawBackground();
    for (const ring of game.rings) ring.draw(ctx, game.elapsed);
    for (const alembic of game.alembics) {
      alembic.draw(ctx, game.elapsed, game.dockedAlembic === alembic, player.flask.cargo.length > 0);
    }
    for (const trail of game.trails) trail.draw(ctx);
    for (const vapor of game.particles) vapor.draw(ctx, game.elapsed);
    particleSystem.draw(ctx);
    if (game.state === STATES.PLAYING || game.state === STATES.PAUSED) {
      player.draw(ctx, game.elapsed);
    }
    drawCargoHUDOnCanvas();
    drawToast();
  }

  function frame(timestamp) {
    if (!game.lastFrame) game.lastFrame = timestamp;
    const dt = Math.min(0.05, (timestamp - game.lastFrame) / 1000);
    game.lastFrame = timestamp;
    update(dt);
    render();
    requestAnimationFrame(frame);
  }

  // =========================================================================
  // INPUT HANDLERS
  // =========================================================================
  function pointerToGameX(event) {
    const rect = canvas.getBoundingClientRect();
    return ((event.clientX - rect.left) / rect.width) * WIDTH;
  }

  function pointerToGameY(event) {
    const rect = canvas.getBoundingClientRect();
    return ((event.clientY - rect.top) / rect.height) * HEIGHT;
  }

  canvas.addEventListener("pointermove", (event) => {
    if (!saveData.settings.mouseControl || game.state !== STATES.PLAYING) return;
    game.mouseX = Math.max(FLASK_MIN_X, Math.min(FLASK_MAX_X, pointerToGameX(event)));
    game.mouseY = Math.max(FLASK_MIN_Y, Math.min(FLASK_MAX_Y, pointerToGameY(event)));
    game.mouseControl = true;
  });

  canvas.addEventListener("pointerdown", (event) => {
    if (game.state !== STATES.PLAYING) return;
    if (saveData.settings.mouseControl) {
      game.mouseX = Math.max(FLASK_MIN_X, Math.min(FLASK_MAX_X, pointerToGameX(event)));
      game.mouseY = Math.max(FLASK_MIN_Y, Math.min(FLASK_MAX_Y, pointerToGameY(event)));
      game.mouseControl = true;
    }
    condense();
  });

  window.addEventListener("keydown", (event) => {
    const key = event.key;
    if (key === " " && event.target instanceof Element && event.target.closest("button")) return;
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " "].includes(key)) event.preventDefault();

    if (key === " " && !event.repeat && game.state === STATES.PLAYING) {
      condense();
    } else if ((key === "e" || key === "E") && !event.repeat && game.state === STATES.PLAYING) {
      triggerCoolFlask();
    } else if ((key === "Escape" || key.toLowerCase() === "p") && !event.repeat) {
      if (game.state === STATES.PLAYING) {
        setFeedback("Synthesis paused.");
        showScreen(STATES.PAUSED);
      } else if (game.state === STATES.PAUSED) {
        setFeedback("Synthesis resumed.");
        showScreen(STATES.PLAYING);
      }
    }
    game.keys.add(key);
  });

  window.addEventListener("keyup", (event) => game.keys.delete(event.key));
  window.addEventListener("blur", () => game.keys.clear());

  // Control Deck Buttons
  startButton.addEventListener("click", () => startLevel(0, true));
  coolButton.addEventListener("click", triggerCoolFlask);
  pauseButton.addEventListener("click", () => {
    if (game.state === STATES.PLAYING) showScreen(STATES.PAUSED);
  });
  resumeButton.addEventListener("click", () => {
    if (game.state === STATES.PAUSED) showScreen(STATES.PLAYING);
  });
  restartButton.addEventListener("click", () => startLevel(game.levelIndex, game.levelIndex === 0));
  menuButton.addEventListener("click", () => {
    stopMusicLoop();
    showScreen(STATES.MENU);
  });
  soundButton.addEventListener("click", () => {
    saveData.settings.sfx = !saveData.settings.sfx;
    writeSave(saveData);
    syncSettingsUI();
    if (saveData.settings.sfx) playSound("collect");
  });

  // Menu & Overlay Buttons
  menuPlayBtn.addEventListener("click", () => startLevel(0, true));
  menuLevelsBtn.addEventListener("click", () => showScreen(STATES.LEVEL_SELECT));
  menuInstructionsBtn.addEventListener("click", () => showScreen(STATES.MENU, "INSTRUCTIONS"));
  menuSettingsBtn.addEventListener("click", () => showScreen(STATES.MENU, "SETTINGS"));
  menuSoundBtn.addEventListener("click", () => {
    saveData.settings.sfx = !saveData.settings.sfx;
    writeSave(saveData);
    syncSettingsUI();
    if (saveData.settings.sfx) playSound("collect");
  });

  levelBackBtn.addEventListener("click", () => showScreen(STATES.MENU));
  instructionsBackBtn.addEventListener("click", () => showScreen(STATES.MENU));
  settingsBackBtn.addEventListener("click", () => showScreen(STATES.MENU));

  settingSfxBtn.addEventListener("click", () => {
    saveData.settings.sfx = !saveData.settings.sfx;
    writeSave(saveData);
    syncSettingsUI();
    if (saveData.settings.sfx) playSound("collect");
  });
  settingMusicBtn.addEventListener("click", () => {
    saveData.settings.music = !saveData.settings.music;
    writeSave(saveData);
    if (!saveData.settings.music) stopMusicLoop();
    syncSettingsUI();
  });
  settingMouseBtn.addEventListener("click", () => {
    saveData.settings.mouseControl = !saveData.settings.mouseControl;
    writeSave(saveData);
    syncSettingsUI();
  });
  settingResetSaveBtn.addEventListener("click", () => {
    saveData = {
      unlockedLevel: 1,
      bestScores: [0, 0, 0, 0, 0],
      settings: { ...saveData.settings }
    };
    writeSave(saveData);
    syncSettingsUI();
    setFeedback("Saved progression cleared.");
  });

  pauseResumeBtn.addEventListener("click", () => showScreen(STATES.PLAYING));
  pauseRestartBtn.addEventListener("click", () => startLevel(game.levelIndex, false));
  pauseLevelsBtn.addEventListener("click", () => showScreen(STATES.LEVEL_SELECT));
  pauseMenuBtn.addEventListener("click", () => showScreen(STATES.MENU));

  nextLevelBtn.addEventListener("click", () => startLevel(game.levelIndex + 1, false));
  levelCompleteRestartBtn.addEventListener("click", () => startLevel(game.levelIndex, false));
  levelCompleteMenuBtn.addEventListener("click", () => showScreen(STATES.MENU));

  gameOverRestartBtn.addEventListener("click", () => startLevel(game.levelIndex, false));
  gameOverLevelsBtn.addEventListener("click", () => showScreen(STATES.LEVEL_SELECT));
  gameOverMenuBtn.addEventListener("click", () => showScreen(STATES.MENU));

  victoryReplayBtn.addEventListener("click", () => startLevel(0, true));
  victoryLevelsBtn.addEventListener("click", () => showScreen(STATES.LEVEL_SELECT));
  victoryMenuBtn.addEventListener("click", () => showScreen(STATES.MENU));

  // =========================================================================
  // BOOTSTRAP
  // =========================================================================
  game.rings = LEVELS[0].rings.map((r) => new CyclotronRing(r));
  game.alembics = LEVELS[0].alembics.map((a) => new Alembic(a));
  showScreen(STATES.MENU);
  requestAnimationFrame(frame);
})();
