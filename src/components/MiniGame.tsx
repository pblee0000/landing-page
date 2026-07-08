/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect, useState } from "react";
import { Play, RotateCcw, Shield, Swords, Zap, Trophy, Flame } from "lucide-react";
import { GameScore } from "../types";

interface MiniGameProps {
  theme: "cyberpunk" | "fantasy" | "retro";
  characterName: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  radius: number;
  alpha: number;
  life: number;
}

interface Enemy {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  hp: number;
  maxHp: number;
  color: string;
  type: string;
}

interface DamageText {
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
  alpha: number;
  vy: number;
}

export default function MiniGame({ theme, characterName }: MiniGameProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [maxCombo, setMaxCombo] = useState<number>(0);
  const [coreHp, setCoreHp] = useState<number>(100);
  const [level, setLevel] = useState<number>(1);
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [highScores, setHighScores] = useState<GameScore[]>([]);
  const [playerName, setPlayerName] = useState<string>("");
  const [scoreSubmitted, setScoreSubmitted] = useState<boolean>(false);

  // References for mutable game loop state to avoid react state lagging
  const gameStateRef = useRef({
    enemies: [] as Enemy[],
    particles: [] as Particle[],
    damageTexts: [] as DamageText[],
    score: 0,
    combo: 0,
    maxCombo: 0,
    coreHp: 100,
    level: 1,
    spawnTimer: 0,
    spawnInterval: 120, // frames
    frameId: 0,
    mouseX: 0,
    mouseY: 0,
  });

  // Theme-specific config
  const getThemeConfig = () => {
    switch (theme) {
      case "fantasy":
        return {
          coreName: "艾爾之光水晶 (Aether Nexus)",
          enemyTypes: ["闇影爪牙", "石像魔偶", "虛空領主"],
          bgColors: ["#120B24", "#1E123B"],
          coreColor: "#A855F7", // Purple
          enemyColors: ["#EF4444", "#F59E0B", "#EC4899"],
          particleColors: ["#C084FC", "#F472B6", "#60A5FA"],
          slashColor: "#A855F7",
          strikeSound: "✨",
        };
      case "retro":
        return {
          coreName: "復古街機主板 (8-Bit CPU)",
          enemyTypes: ["畫素像素", "Bug 漏洞", "紅幕死機"],
          bgColors: ["#020617", "#0F172A"],
          coreColor: "#22C55E", // Green
          enemyColors: ["#E11D48", "#D97706", "#2563EB"],
          particleColors: ["#4ADE80", "#F472B6", "#60A5FA"],
          slashColor: "#22C55E",
          strikeSound: "👾",
        };
      case "cyberpunk":
      default:
        return {
          coreName: "量子主機核心 (Quantum Core)",
          enemyTypes: ["入侵病毒", "格網木馬", "AI 追獵者"],
          bgColors: ["#090514", "#110727"],
          coreColor: "#06B6D4", // Cyan
          enemyColors: ["#F43F5E", "#E11D48", "#EC4899"],
          particleColors: ["#06B6D4", "#F43F5E", "#A855F7"],
          slashColor: "#06B6D4",
          strikeSound: "⚡",
        };
    }
  };

  const themeConfig = getThemeConfig();

  // Load high scores
  useEffect(() => {
    const scores = localStorage.getItem("web_game_high_scores");
    if (scores) {
      try {
        setHighScores(JSON.parse(scores));
      } catch (e) {
        setHighScores([]);
      }
    } else {
      // Default high scores
      const defaults = [
        { name: "Hacker_Zero", score: 2500, date: "2026-07-06" },
        { name: "AetherKnight", score: 1800, date: "2026-07-05" },
        { name: "RetroGamer", score: 1200, date: "2026-07-07" },
      ];
      localStorage.setItem("web_game_high_scores", JSON.stringify(defaults));
      setHighScores(defaults);
    }
  }, []);

  // Sync React states with Game state ref on game state changes (throttled/periodic)
  const syncReactStates = () => {
    setScore(gameStateRef.current.score);
    setCombo(gameStateRef.current.combo);
    setMaxCombo(gameStateRef.current.maxCombo);
    setCoreHp(gameStateRef.current.coreHp);
    setLevel(gameStateRef.current.level);
  };

  // Main Canvas Setup and Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Resize handler
    const resizeCanvas = () => {
      if (containerRef.current && canvas) {
        canvas.width = containerRef.current.clientWidth;
        canvas.height = 360;
      }
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Track mouse move for background hover glow
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      gameStateRef.current.mouseX = e.clientX - rect.left;
      gameStateRef.current.mouseY = e.clientY - rect.top;
    };
    canvas.addEventListener("mousemove", handleMouseMove);

    // Game loop
    let lastTime = 0;
    const gameLoop = (timestamp: number) => {
      if (!ctx || !canvas) return;

      // Background Rendering
      const grad = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        10,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width
      );
      grad.addColorStop(0, themeConfig.bgColors[1]);
      grad.addColorStop(1, themeConfig.bgColors[0]);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Cyber Grid Background Lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.02)";
      ctx.lineWidth = 1;
      const gridSize = 30;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Render Mouse Light Glow
      if (isPlaying && !gameOver) {
        const glowGrad = ctx.createRadialGradient(
          gameStateRef.current.mouseX,
          gameStateRef.current.mouseY,
          5,
          gameStateRef.current.mouseX,
          gameStateRef.current.mouseY,
          80
        );
        glowGrad.addColorStop(0, `${themeConfig.coreColor}15`);
        glowGrad.addColorStop(1, "transparent");
        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(gameStateRef.current.mouseX, gameStateRef.current.mouseY, 80, 0, Math.PI * 2);
        ctx.fill();
      }

      const coreX = 60;
      const coreY = canvas.height / 2;
      const coreRadius = 25 + Math.sin(timestamp / 200) * 3;

      // Draw Main Core Defense Shield Arc
      if (isPlaying && !gameOver) {
        ctx.strokeStyle = `${themeConfig.coreColor}44`;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(coreX, coreY, coreRadius + 20, -Math.PI / 2, Math.PI / 2);
        ctx.stroke();

        // Animated Shield Pulse
        const shieldPulse = (timestamp / 10) % 100;
        ctx.strokeStyle = `${themeConfig.coreColor}${Math.max(0, Math.floor((100 - shieldPulse) * 1.5)).toString(16).padStart(2, "0")}`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(coreX, coreY, coreRadius + 20 + shieldPulse / 2, -Math.PI / 2, Math.PI / 2);
        ctx.stroke();
      }

      // Draw Main Core
      ctx.shadowBlur = 20;
      ctx.shadowColor = themeConfig.coreColor;
      ctx.fillStyle = themeConfig.coreColor;
      ctx.beginPath();
      ctx.arc(coreX, coreY, coreRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0; // Reset shadow

      // Core details
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(coreX, coreY, coreRadius * 0.4, 0, Math.PI * 2);
      ctx.fill();

      if (isPlaying && !gameOver) {
        const state = gameStateRef.current;

        // Enemy Spawning
        state.spawnTimer++;
        if (state.spawnTimer >= state.spawnInterval) {
          state.spawnTimer = 0;
          // Speed up spawns as score increases
          state.spawnInterval = Math.max(40, 120 - state.level * 8);

          // Spawn new enemy
          const enemyTypeIndex = Math.floor(Math.random() * themeConfig.enemyTypes.length);
          const size = 16 + Math.random() * 12;
          const speed = (1.2 + Math.random() * 1.5) * (1 + state.level * 0.1);
          const maxHp = Math.ceil(1 + state.level * 0.8);

          state.enemies.push({
            id: Date.now() + Math.random(),
            x: canvas.width + 20,
            y: 40 + Math.random() * (canvas.height - 80),
            size,
            speed,
            hp: maxHp,
            maxHp,
            color: themeConfig.enemyColors[enemyTypeIndex % themeConfig.enemyColors.length],
            type: themeConfig.enemyTypes[enemyTypeIndex],
          });
        }

        // Move and Render Enemies
        for (let i = state.enemies.length - 1; i >= 0; i--) {
          const enemy = state.enemies[i];
          enemy.x -= enemy.speed;

          // Check if enemy hit core shield/body
          if (enemy.x <= coreX + coreRadius + 15) {
            // Damage core
            const damage = Math.ceil(enemy.hp * 10);
            state.coreHp = Math.max(0, state.coreHp - damage);

            // Red screen shake / Particle burst
            createExplosion(enemy.x, enemy.y, enemy.color, 12);
            state.enemies.splice(i, 1);
            state.combo = 0; // Break combo

            // Float damage text for core
            state.damageTexts.push({
              id: Date.now() + Math.random(),
              x: coreX + 30,
              y: coreY - 20,
              text: `-${damage} HP`,
              color: "#EF4444",
              alpha: 1,
              vy: -1.5,
            });

            syncReactStates();

            if (state.coreHp <= 0) {
              setGameOver(true);
              setIsPlaying(false);
              // Save High Score Check
              checkAndSetHighScore(state.score);
            }
            continue;
          }

          // Draw Enemy Outer Glow
          ctx.shadowBlur = 10;
          ctx.shadowColor = enemy.color;
          ctx.fillStyle = enemy.color;
          ctx.beginPath();
          // Draw polygon or circle depending on index
          if (enemy.id % 2 === 0) {
            ctx.arc(enemy.x, enemy.y, enemy.size, 0, Math.PI * 2);
          } else {
            // Draw square
            ctx.rect(enemy.x - enemy.size, enemy.y - enemy.size, enemy.size * 2, enemy.size * 2);
          }
          ctx.fill();
          ctx.shadowBlur = 0;

          // Enemy HP bar
          if (enemy.maxHp > 1) {
            const barW = enemy.size * 1.5;
            ctx.fillStyle = "rgba(0,0,0,0.5)";
            ctx.fillRect(enemy.x - barW / 2, enemy.y - enemy.size - 10, barW, 4);

            ctx.fillStyle = "#10B981";
            ctx.fillRect(
              enemy.x - barW / 2,
              enemy.y - enemy.size - 10,
              barW * (enemy.hp / enemy.maxHp),
              4
            );
          }

          // Label text for gameplay lore
          ctx.fillStyle = "rgba(255,255,255,0.7)";
          ctx.font = "8px monospace";
          ctx.textAlign = "center";
          ctx.fillText(enemy.type, enemy.x, enemy.y + enemy.size + 12);
        }

        // Particles
        for (let i = state.particles.length - 1; i >= 0; i--) {
          const p = state.particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.05; // slight gravity
          p.life--;
          p.alpha = p.life / 60;

          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.alpha;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();

          if (p.life <= 0) {
            state.particles.splice(i, 1);
          }
        }
        ctx.globalAlpha = 1.0; // reset alpha

        // Damage text animations
        for (let i = state.damageTexts.length - 1; i >= 0; i--) {
          const t = state.damageTexts[i];
          t.y += t.vy;
          t.alpha -= 0.02;

          ctx.fillStyle = t.color;
          ctx.globalAlpha = t.alpha;
          ctx.font = "bold 14px monospace";
          ctx.textAlign = "center";
          ctx.fillText(t.text, t.x, t.y);

          if (t.alpha <= 0) {
            state.damageTexts.splice(i, 1);
          }
        }
        ctx.globalAlpha = 1.0; // reset alpha
      } else if (!isPlaying && !gameOver) {
        // Main Standby text when not started
        ctx.fillStyle = "rgba(255,255,255,0.9)";
        ctx.font = "15px monospace";
        ctx.textAlign = "center";
        ctx.fillText("模擬戰鬥晶片已就緒...", canvas.width / 2, canvas.height / 2 + 50);
      }

      gameStateRef.current.frameId = requestAnimationFrame(gameLoop);
    };

    stateRefInit();
    gameStateRef.current.frameId = requestAnimationFrame(gameLoop);

    return () => {
      cancelAnimationFrame(gameStateRef.current.frameId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [theme]);

  const stateRefInit = () => {
    gameStateRef.current.enemies = [];
    gameStateRef.current.particles = [];
    gameStateRef.current.damageTexts = [];
    gameStateRef.current.score = 0;
    gameStateRef.current.combo = 0;
    gameStateRef.current.maxCombo = 0;
    gameStateRef.current.coreHp = 100;
    gameStateRef.current.level = 1;
    gameStateRef.current.spawnTimer = 0;
    gameStateRef.current.spawnInterval = 120;
    syncReactStates();
  };

  // Click on canvas to attack enemies
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isPlaying || gameOver) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    let hitSomething = false;
    const state = gameStateRef.current;

    // Trigger hit slash visual at click
    createExplosion(clickX, clickY, themeConfig.slashColor, 8);

    // Filter enemies to see who is within attack range
    for (let i = state.enemies.length - 1; i >= 0; i--) {
      const enemy = state.enemies[i];
      const dist = Math.hypot(enemy.x - clickX, enemy.y - clickY);

      if (dist <= enemy.size + 25) {
        hitSomething = true;
        enemy.hp -= 1;

        // Flash/Push-back slightly
        enemy.x += 10;

        if (enemy.hp <= 0) {
          // Kill enemy
          const scoreGained = 10 * (state.combo > 0 ? Math.ceil(state.combo / 5) : 1);
          state.score += scoreGained;
          state.combo += 1;
          state.maxCombo = Math.max(state.maxCombo, state.combo);

          createExplosion(enemy.x, enemy.y, enemy.color, 20);

          // floating score text
          state.damageTexts.push({
            id: Date.now() + Math.random(),
            x: enemy.x,
            y: enemy.y - 10,
            text: `+${scoreGained} ${state.combo > 1 ? `${state.combo}連擊!` : ""}`,
            color: themeConfig.coreColor,
            alpha: 1,
            vy: -1.2,
          });

          state.enemies.splice(i, 1);
        } else {
          // Normal hit floating damage
          state.damageTexts.push({
            id: Date.now() + Math.random(),
            x: enemy.x,
            y: enemy.y - 15,
            text: themeConfig.strikeSound,
            color: "#ffffff",
            alpha: 1,
            vy: -2,
          });
        }
      }
    }

    if (!hitSomething) {
      // Clicked on empty space, combo slightly breaks or registers click spark
      state.damageTexts.push({
        id: Date.now() + Math.random(),
        x: clickX,
        y: clickY - 10,
        text: "MISS",
        color: "rgba(255,255,255,0.3)",
        alpha: 0.8,
        vy: -0.8,
      });
      state.combo = Math.max(0, state.combo - 1);
    }

    // Dynamic levelling based on score
    const newLevel = Math.floor(state.score / 150) + 1;
    if (newLevel > state.level) {
      state.level = newLevel;
      state.damageTexts.push({
        id: Date.now() + Math.random(),
        x: canvas.width / 2,
        y: 80,
        text: `LEVEL UP: 等級 ${newLevel} 敵人襲來加速!`,
        color: "#F59E0B",
        alpha: 1,
        vy: -0.5,
      });
    }

    syncReactStates();
  };

  const createExplosion = (x: number, y: number, color: string, count: number) => {
    const state = gameStateRef.current;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1 + Math.random() * 4;
      state.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1, // initial upward lift
        color,
        radius: 1 + Math.random() * 3,
        alpha: 1,
        life: 30 + Math.random() * 30,
      });
    }
  };

  const startGame = () => {
    stateRefInit();
    setIsPlaying(true);
    setGameOver(false);
    setScoreSubmitted(false);
  };

  const checkAndSetHighScore = (finalScore: number) => {
    // Check if score is worthy of being saved
    const scoresStr = localStorage.getItem("web_game_high_scores");
    let currentScores: GameScore[] = [];
    if (scoresStr) {
      currentScores = JSON.parse(scoresStr);
    }
    // Just save score, let name input handle addition
  };

  const handleScoreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playerName.trim()) return;

    const newScoreItem: GameScore = {
      name: playerName.trim(),
      score: score,
      date: new Date().toISOString().split("T")[0],
    };

    const updated = [...highScores, newScoreItem]
      .sort((a, b) => b.score - a.score)
      .slice(0, 5); // Keep top 5

    localStorage.setItem("web_game_high_scores", JSON.stringify(updated));
    setHighScores(updated);
    setScoreSubmitted(true);
    setPlayerName("");
  };

  const resetHighScores = () => {
    const defaults = [
      { name: "Hacker_Zero", score: 2500, date: "2026-07-06" },
      { name: "AetherKnight", score: 1800, date: "2026-07-05" },
      { name: "RetroGamer", score: 1200, date: "2026-07-07" },
    ];
    localStorage.setItem("web_game_high_scores", JSON.stringify(defaults));
    setHighScores(defaults);
  };

  return (
    <div id="instant-play" className="relative bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      {/* HUD Header */}
      <div className="flex flex-wrap justify-between items-center bg-slate-950 px-6 py-4 border-b border-slate-800 gap-4">
        <div className="flex items-center gap-3">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-slate-100 tracking-wider">即時極速體驗</h4>
            <p className="text-xs text-slate-400 font-mono">
              主機：{themeConfig.coreName}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-4 sm:gap-8 font-mono text-xs">
          <div>
            <span className="text-slate-500 block text-[10px] uppercase">Score</span>
            <span className="text-amber-400 font-bold text-lg">{score}</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px] uppercase">Combo</span>
            <span className="text-pink-500 font-bold text-lg flex items-center gap-1">
              {combo} <Flame className="w-4 h-4 text-orange-500 fill-orange-500 inline" />
            </span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px] uppercase">Core Integrity</span>
            <span className={`font-bold text-lg ${coreHp > 40 ? "text-emerald-400" : "text-rose-500 animate-pulse"}`}>
              {coreHp}%
            </span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px] uppercase">Danger Lv</span>
            <span className="text-purple-400 font-bold text-lg">{level}</span>
          </div>
        </div>
      </div>

      {/* Main Canvas and View */}
      <div ref={containerRef} className="relative w-full bg-slate-950 h-[360px]">
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          className={`w-full h-full block cursor-crosshair transition-opacity duration-300 ${
            isPlaying ? "opacity-100" : "opacity-45"
          }`}
        />

        {/* Start Game overlay */}
        {!isPlaying && !gameOver && (
          <div className="absolute inset-0 flex flex-col justify-center items-center bg-slate-950/80 backdrop-blur-sm p-6 text-center">
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-full mb-4 shadow-lg shadow-purple-500/10">
              <Swords className="w-12 h-12 text-cyan-400 animate-bounce" />
            </div>
            <h3 className="text-2xl font-bold font-sans text-slate-100 mb-2">
              極限守護者：即刻開戰！
            </h3>
            <p className="text-slate-400 text-sm max-w-md mb-6 leading-relaxed">
              點擊迎面而來的威脅，阻止它們撞擊左側的防禦核心！
              連擊（Combo）越高分數加成越多。看看你能守護多久？
            </p>
            <button
              id="btn-play-game"
              onClick={startGame}
              className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-semibold rounded-full shadow-lg hover:shadow-cyan-500/20 active:scale-95 transition-all cursor-pointer"
            >
              <Play className="w-5 h-5 fill-white" /> 立即在線試玩
            </button>
          </div>
        )}

        {/* Game Over overlay */}
        {gameOver && (
          <div className="absolute inset-0 flex flex-col justify-center items-center bg-slate-950/90 backdrop-blur-sm p-6 text-center">
            <h3 className="text-3xl font-extrabold font-mono text-rose-500 tracking-wider mb-2 animate-pulse">
              CORE COLLAPSED
            </h3>
            <p className="text-slate-300 text-sm mb-4">
              核心能量耗盡。你的最終防守分數：
              <span className="text-amber-400 font-bold font-mono text-2xl ml-2">{score}</span>
            </p>

            {/* Score submit form */}
            {!scoreSubmitted ? (
              <form onSubmit={handleScoreSubmit} className="w-full max-w-sm flex gap-2 mb-6">
                <input
                  id="game-player-name"
                  type="text"
                  maxLength={12}
                  required
                  placeholder="輸入你的防守官名稱..."
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="flex-1 bg-slate-900 border border-slate-700 text-white px-4 py-2 rounded-lg text-sm focus:outline-none focus:border-cyan-500 font-sans"
                />
                <button
                  id="btn-submit-score"
                  type="submit"
                  className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-4 py-2 rounded-lg text-sm transition-all"
                >
                  登入排行榜
                </button>
              </form>
            ) : (
              <div className="text-emerald-400 text-sm font-semibold mb-6 flex items-center gap-2">
                ✓ 守護分數已成功寫入排行榜！
              </div>
            )}

            <button
              id="btn-retry-game"
              onClick={startGame}
              className="flex items-center gap-2 px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-semibold transition-all shadow-md active:scale-95"
            >
              <RotateCcw className="w-4 h-4" /> 重新發動防守
            </button>
          </div>
        )}
      </div>

      {/* Footer scoreboard */}
      <div className="bg-slate-950/90 px-6 py-4 border-t border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Instructions */}
        <div className="flex flex-col justify-center text-xs text-slate-400 font-sans border-r border-slate-800/50 pr-4">
          <h5 className="font-semibold text-slate-200 mb-2 flex items-center gap-1">
            <Zap className="w-4 h-4 text-cyan-400" />
            目前的戰鬥角色: <span className="text-purple-400 font-bold">{characterName}</span>
          </h5>
          <p className="mb-1">⚡ 點擊怪物直接施放角色主要技能造成擊退與傷害。</p>
          <p className="mb-1">⚡ 連續點擊擊殺不落空，可堆疊無限 Combo，獲得巨大加成！</p>
          <p>⚡ 怪物撞擊核心會折損核心的完整度，降至 0% 即判定核心淪陷。</p>
        </div>

        {/* Score Board */}
        <div className="text-xs">
          <div className="flex justify-between items-center mb-2">
            <h5 className="font-semibold text-slate-200 flex items-center gap-1">
              <Trophy className="w-4 h-4 text-amber-400" /> 頂尖守護者殿堂 (五大高分榜)
            </h5>
            <button
              id="btn-reset-scores"
              onClick={resetHighScores}
              className="text-[10px] text-slate-500 hover:text-rose-400 font-mono transition-colors"
            >
              重置
            </button>
          </div>
          <div className="space-y-1 font-mono">
            {highScores.map((hs, idx) => (
              <div
                key={idx}
                className="flex justify-between items-center bg-slate-900/50 px-3 py-1 rounded"
              >
                <span className="text-slate-300">
                  <span className="text-slate-500 mr-2">#{idx + 1}</span>
                  {hs.name}
                </span>
                <span className="text-amber-400 font-bold">{hs.score} Pts</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
