/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import {
  Gamepad2,
  Cpu,
  Sparkles,
  Layers,
  Sword,
  Compass,
  Coins,
  ShieldCheck,
  ChevronRight,
  TrendingUp,
  Server,
  Users,
  ShieldAlert,
  Menu,
  X,
  Play,
  Flame,
  ArrowRight,
  Monitor,
  Smartphone,
  Tablet,
} from "lucide-react";
import { GameConfig, Character } from "./types";
import MiniGame from "./components/MiniGame";
import CharacterCard from "./components/CharacterCard";
import Newsletter from "./components/Newsletter";
import BentoFeatures from "./components/BentoFeatures";
import GameCustomizer from "./components/GameCustomizer";

// Initial config for Cyberpunk theme (Default)
const DEFAULT_CONFIG: GameConfig = {
  gameTitle: "NEON REBELLION",
  gameSubtitle: "2026 年度超人氣・即時指尖防守 Roguelike 網頁神作",
  gameDescription: "在霓虹閃爍的賽博都市「新星界」中，扮演被反抗勢力選中的精英戰士。無須下載、網頁即開即玩，利用高度自訂的晶片系統、千變萬化的技能組合，與上萬名玩家一同粉碎壟斷集團的虛擬陰謀！",
  theme: "cyberpunk",
  playBtnText: "登入新星界 (即開即玩)",
  preRegisterTitle: "事前預約進行中",
  preRegisterPlaceholder: "輸入您的電郵，領取星界先鋒禮包...",
  features: [
    {
      id: "feat-1",
      title: "網頁多端，即開即玩",
      description: "基於最先進的 WebGL 與 Canvas 渲染技術研發，無須下載任何軟體或外掛。不管是桌上型電腦、平板還是手機，開啟瀏覽器 3 秒內即刻跨端連線開戰！",
      iconName: "Gamepad2",
      imageUrl: "",
    },
    {
      id: "feat-2",
      title: "無盡隨機，連擊快感",
      description: "主打 Roguelike 隨機關卡與極速戰鬥體驗。每次開局都是全新的威脅波次與晶片掉落，百種核心天賦任意搭配，連擊不落空更能帶來成倍的分數加成！",
      iconName: "Cpu",
      imageUrl: "",
    },
    {
      id: "feat-3",
      title: "多人協同，公會共鬥",
      description: "支援高並發 Socket 即時網絡同步。與公會好友在同一個防線上聯手抗敵，觸發「超載共鳴」全屏連鎖元素傷害，徹底粉碎任何高科技木馬程序！",
      iconName: "Layers",
      imageUrl: "",
    },
    {
      id: "feat-4",
      title: "公平競技，榮耀排行",
      description: "不賣數值、全憑操作！遊戲內置實時全球防守積分天梯，每週發放限定稱號與特殊裝甲塗裝。用你最得心應手的流派在名人堂刻下大名！",
      iconName: "Sparkles",
      imageUrl: "",
    },
  ],
};

const DEFAULT_CHARACTERS: Character[] = [
  {
    id: "char-samurai",
    name: "雷刃・櫻 (Raijin Sakura)",
    role: "近戰斬擊 • 瞬步爆發",
    avatar: "/src/assets/images/cyber_samurai_1783475781134.jpg",
    bio: "前壟斷企業高階安保總隊長，因拒絕執行虛擬網絡清洗任務而叛逃。手持特製「等離子電核 Katana」，能瞬間切開最堅固的物理裝甲與虛擬網絡防火牆。",
    stats: { attack: 95, defense: 50, speed: 85, difficulty: 4 },
    skills: [
      { name: "櫻落瞬閃", description: "瞬間突擊敵陣，對路徑上所有病毒程序造成 350% 電流斬擊傷害。(CD: 4s)", cooldown: "4s" },
      { name: "超載等離子", description: "注入超載能量，接下來 8 秒內普攻均附帶散射電弧傷害。(CD: 12s)", cooldown: "12s" },
      { name: "雷之防護", description: "釋放靜電磁場，抵擋接下來的兩次致死判定，並使周遭敵人麻痺。(CD: 20s)", cooldown: "20s" },
    ],
  },
  {
    id: "char-hacker",
    name: "密碼守望者・零 (C0DE_ZERO)",
    role: "遠程干擾 • 控場大師",
    avatar: "/src/assets/images/female_hacker_1783475792913.jpg",
    bio: "出身於新星界最深處地下貧民窟的傳奇駭客。精通源碼注入與虛擬網絡信號干擾，能在極遠距離將敵方單位的防禦系統改寫，對整條電路造成連鎖爆裂。",
    stats: { attack: 80, defense: 40, speed: 95, difficulty: 3 },
    skills: [
      { name: "源碼崩潰", description: "向敵群注入惡意垃圾代碼，使其移動速度降低 60% 並持續流失生命值。(CD: 5s)", cooldown: "5s" },
      { name: "暗碼超頻", description: "開啟黑客超頻核心，使自己與全隊的冷卻時間縮減 40%，持續 6 秒。(CD: 15s)", cooldown: "15s" },
      { name: "防護矩陣", description: "在指定區域布置動態虛擬防火牆，使進入其中的敵方彈道全數轉化為能量回復。(CD: 18s)", cooldown: "18s" },
    ],
  },
  {
    id: "char-mage",
    name: "高階導師・奧利安 (Archon Orion)",
    role: "能量爆裂 • 大範圍毀滅",
    avatar: "/src/assets/images/tech_mage_1783475804510.jpg",
    bio: "星界科技神教的異端大導師。將古老的盧恩能量符文與量子引力科技完美結合，能隨意召喚量子爆裂風暴粉碎成群結隊的惡意入侵程序。",
    stats: { attack: 99, defense: 30, speed: 60, difficulty: 5 },
    skills: [
      { name: "量子爆縮", description: "撕裂空間引發微型黑洞爆縮，將大範圍敵人強行拉扯至中心並引爆造成巨量傷害。(CD: 6s)", cooldown: "6s" },
      { name: "星塵符文", description: "召喚三個圍繞旋轉的量子光輝法球，自動反擊並消滅任何靠近的威脅。(CD: 10s)", cooldown: "10s" },
      { name: "星界重組", description: "重組自身周遭數據，瞬間回覆 40% 的防禦核心完整度，並震退周邊所有單位。(CD: 22s)", cooldown: "22s" },
    ],
  },
];

export default function App() {
  const [config, setConfig] = useState<GameConfig>(DEFAULT_CONFIG);
  const [characters, setCharacters] = useState<Character[]>(DEFAULT_CHARACTERS);
  const [selectedCharId, setSelectedCharId] = useState<string>("char-samurai");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  
  // Simulated dynamic players statistics
  const [onlinePlayers, setOnlinePlayers] = useState<number>(14291);
  const [totalPlays, setTotalPlays] = useState<number>(3184910);

  // Load custom configuration from local storage if available
  useEffect(() => {
    const savedConfig = localStorage.getItem("game_landing_page_config");
    if (savedConfig) {
      try {
        setConfig(JSON.parse(savedConfig));
      } catch (e) {
        console.error("Failed to load saved config, using default");
      }
    }

    // Tick stats to simulate high-active live gameplay
    const statsInterval = setInterval(() => {
      setOnlinePlayers((prev) => prev + Math.floor(Math.random() * 9) - 4);
      setTotalPlays((prev) => prev + 1);
    }, 4000);

    return () => clearInterval(statsInterval);
  }, []);

  const handleConfigChange = (newConfig: GameConfig) => {
    setConfig(newConfig);
    localStorage.setItem("game_landing_page_config", JSON.stringify(newConfig));

    // Dynamic adaptation of character bios or features according to customizer themes
    let updatedChars = [...DEFAULT_CHARACTERS];
    if (newConfig.theme === "fantasy") {
      updatedChars = DEFAULT_CHARACTERS.map((c) => {
        if (c.id === "char-samurai") {
          return {
            ...c,
            name: "雷之劍豪・櫻 (Sakura, Thunder Blade)",
            role: "雷系元素劍士 • 單體極致輸出",
            bio: "神聖同盟的傳奇御林劍士，雷神血脈的覺醒者。能召喚天界電擊灌注劍刃，擊穿最厚重的地獄惡魔之鱗。",
          };
        }
        if (c.id === "char-hacker") {
          return {
            ...c,
            name: "自然大祭司・零 (Priestess Zero)",
            role: "自然元素之靈 • 超強輔助治療",
            bio: "隱居星界古老森林的白精靈祭司。精通生命精華汲取與神聖封印法術，能在呼吸間淨化大批虛空幽靈。",
          };
        }
        return c; // Mage remains mage
      });
    } else if (newConfig.theme === "retro") {
      updatedChars = DEFAULT_CHARACTERS.map((c) => {
        if (c.id === "char-samurai") {
          return {
            ...c,
            name: "畫素英雄・櫻 (Pixel Samurai)",
            role: "近戰砍殺 • 16-Bit 街機連段",
            bio: "來自經典 1995 街機遊戲的勇者。手持不滅鋼劍，擅長使用連擊取消與上挑擊空，是無盡防守的破關主力！",
          };
        }
        if (c.id === "char-hacker") {
          return {
            ...c,
            name: "漏洞追獵者・零 (C0DE_ZERO)",
            role: "高頻遠程彈幕 • 程序控場",
            bio: "穿梭在 8-Bit 遊戲機卡帶中的漏洞修復專家。手持代碼槍，能在電光石火間抹消一切不符邏輯的錯誤代碼。",
          };
        }
        return c;
      });
    }
    setCharacters(updatedChars);
  };

  const handleResetConfig = () => {
    setConfig(DEFAULT_CONFIG);
    setCharacters(DEFAULT_CHARACTERS);
    localStorage.removeItem("game_landing_page_config");
  };

  const selectedChar = characters.find((c) => c.id === selectedCharId) || characters[0];

  // Theme-specific CSS classes
  const getThemeClasses = () => {
    switch (config.theme) {
      case "fantasy":
        return {
          bg: "bg-slate-950 text-purple-100",
          accentColor: "text-purple-400",
          glowBtn: "bg-purple-600 hover:bg-purple-500 shadow-purple-500/30 text-white border-purple-500/20",
          glowText: "drop-shadow-[0_0_15px_rgba(168,85,247,0.4)] text-purple-400",
          navBorder: "border-purple-900/30",
          sectionGlow: "bg-purple-600/5",
          highlightBorder: "border-purple-500/20",
        };
      case "retro":
        return {
          bg: "bg-slate-950 text-emerald-100",
          accentColor: "text-emerald-400",
          glowBtn: "bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/30 text-white border-emerald-500/20",
          glowText: "drop-shadow-[0_0_15px_rgba(34,197,94,0.4)] text-emerald-400",
          navBorder: "border-emerald-900/30",
          sectionGlow: "bg-emerald-600/5",
          highlightBorder: "border-emerald-500/20",
        };
      case "cyberpunk":
      default:
        return {
          bg: "bg-slate-950 text-slate-100",
          accentColor: "text-cyan-400",
          glowBtn: "bg-cyan-500 hover:bg-cyan-400 shadow-cyan-500/30 text-slate-950 border-cyan-400/20",
          glowText: "drop-shadow-[0_0_15px_rgba(6,182,212,0.4)] text-cyan-400",
          navBorder: "border-slate-900",
          sectionGlow: "bg-cyan-500/5",
          highlightBorder: "border-cyan-500/20",
        };
    }
  };

  const themeClasses = getThemeClasses();

  return (
    <div className={`min-h-screen ${themeClasses.bg} font-sans selection:bg-cyan-500 selection:text-slate-950 relative overflow-x-hidden pb-12`}>
      {/* Background Decorative Neon Spheres */}
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
      <div className="absolute top-[45%] right-[-10%] w-[600px] h-[600px] rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />
      <div className="absolute top-[80%] left-[20%] w-[500px] h-[500px] rounded-full bg-pink-500/5 blur-3xl pointer-events-none" />

      {/* Navigation Header */}
      <nav className={`sticky top-0 z-40 backdrop-blur-md bg-slate-950/80 border-b ${themeClasses.navBorder} transition-all duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo area */}
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center shadow-lg group-hover:scale-105 transition-all">
                <Gamepad2 className="w-5.5 h-5.5 text-white animate-pulse" />
              </div>
              <div>
                <span className={`text-xl font-extrabold tracking-tight font-sans text-slate-100 group-hover:text-white transition-colors`}>
                  {config.gameTitle}
                </span>
                <span className="block text-[9px] font-mono tracking-widest text-slate-500">// HTML5 WEB GAME</span>
              </div>
            </a>

            {/* Desktop Anchors */}
            <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-400">
              <a href="#features-section" className="hover:text-slate-200 transition-colors">遊戲特色</a>
              <a href="#characters-section" className="hover:text-slate-200 transition-colors">戰鬥先鋒</a>
              <a href="#play-section" className="hover:text-slate-200 transition-colors">即時試玩</a>
              <a href="#pre-register-section" className="hover:text-slate-200 transition-colors">事前預約</a>
            </div>

            {/* CTA Play Button */}
            <div className="hidden md:flex items-center gap-4">
              <a
                id="nav-play-cta"
                href="#play-section"
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all border shadow-md active:scale-95 flex items-center gap-1.5 ${themeClasses.glowBtn}`}
              >
                <Play className="w-4 h-4 fill-current" />
                <span>立即啟動</span>
              </a>
            </div>

            {/* Mobile menu activator */}
            <div className="md:hidden">
              <button
                id="btn-mobile-menu"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 focus:outline-none"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu list */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-950/95 border-b border-slate-900 px-4 py-4 space-y-3 font-semibold text-slate-300">
            <a
              href="#features-section"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 hover:text-white transition-colors"
            >
              遊戲特色
            </a>
            <a
              href="#characters-section"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 hover:text-white transition-colors"
            >
              戰鬥先鋒
            </a>
            <a
              href="#play-section"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 hover:text-white transition-colors"
            >
              即時試玩
            </a>
            <a
              href="#pre-register-section"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 hover:text-white transition-colors"
            >
              事前預約
            </a>
            <a
              id="mobile-play-cta"
              href="#play-section"
              onClick={() => setMobileMenuOpen(false)}
              className={`w-full py-3.5 rounded-xl text-center font-bold flex items-center justify-center gap-1.5 border ${themeClasses.glowBtn}`}
            >
              <Play className="w-4 h-4 fill-current" />
              立即啟動遊戲
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 md:pt-16 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left info column (7 columns on desktop) */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8">
            {/* Server Online Tag */}
            <div className="inline-flex flex-wrap items-center gap-3 bg-slate-900/60 border border-slate-800 rounded-full px-4 py-1.5 text-xs text-slate-300 font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>伺服器：<strong className="text-emerald-400">良好 ONLINE</strong></span>
              <span className="text-slate-600">|</span>
              <span>
                目前在線玩家:{" "}
                <strong className={`font-semibold ${themeClasses.accentColor}`}>
                  {onlinePlayers.toLocaleString()}
                </strong>{" "}
                人
              </span>
            </div>

            {/* Game titles */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight font-sans text-slate-100">
                <span className={`block mb-1 ${themeClasses.glowText}`}>
                  {config.gameTitle}
                </span>
              </h1>
              <p className="text-base sm:text-lg font-bold text-slate-400 font-sans border-l-2 border-cyan-500 pl-3">
                {config.gameSubtitle}
              </p>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-2xl font-sans">
                {config.gameDescription}
              </p>
            </div>

            {/* Action buttons and specs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <a
                id="hero-play-cta"
                href="#play-section"
                className={`px-8 py-4 rounded-xl text-sm font-extrabold transition-all border shadow-lg flex items-center justify-center gap-2 group active:scale-95 ${themeClasses.glowBtn}`}
              >
                <Play className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" />
                <span>{config.playBtnText}</span>
              </a>

              <a
                id="hero-register-cta"
                href="#pre-register-section"
                className="px-8 py-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 hover:text-white rounded-xl text-sm font-bold transition-all text-center active:scale-95"
              >
                領事前預約大禮包
              </a>
            </div>

            {/* Platform Compatibility icons */}
            <div className="pt-4 border-t border-slate-900 max-w-md">
              <span className="text-[10px] text-slate-500 uppercase font-mono tracking-wider font-semibold block mb-3">
                // 網頁跨平台完美兼容 (WebGL / HTML5)
              </span>
              <div className="flex gap-6 text-xs text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <Monitor className="w-4 h-4 text-slate-500" /> PC / Mac
                </span>
                <span className="flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4 text-slate-500" /> iPhone / Android
                </span>
                <span className="flex items-center gap-1.5">
                  <Tablet className="w-4 h-4 text-slate-500" /> iPad / Tablet
                </span>
              </div>
            </div>
          </div>

          {/* Hero Right Visual Column (5 columns on desktop) */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-video lg:aspect-[4/5] w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/50 shadow-2xl shadow-cyan-500/5 group">
              {/* Dynamic Game Stream Mockup Image */}
              <img
                src="/src/assets/images/hero_banner_1783475771825.jpg"
                alt="Game Cinematic Stream"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Grid Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/25 to-transparent" />

              {/* Floating Real-time HUD stats on the picture */}
              <div className="absolute top-4 left-4 p-3 bg-slate-950/80 backdrop-blur-md rounded-xl border border-slate-800 space-y-1.5 font-mono text-[10px]">
                <div className="flex items-center gap-1.5">
                  <Server className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-slate-400">SERVER-01 [AETHER_CORE]</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                  <span className="text-slate-400">LATENCY: 12ms (OPTIMAL)</span>
                </div>
              </div>

              {/* Lower HUD Stream Details */}
              <div className="absolute bottom-4 left-4 right-4 bg-slate-950/85 backdrop-blur-md rounded-xl border border-slate-800 p-4 space-y-2">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="inline-block w-2.5 h-2.5 bg-red-500 rounded-full animate-ping" />
                    <span className="text-[10px] font-mono font-bold text-red-500 uppercase tracking-widest">
                      LIVE IN-GAMEPLAY
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">
                    累計防守次數: {totalPlays.toLocaleString()} 次
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-100 font-sans">
                  極限超載：新星界大撤退，全球防禦官正在集結抗敵
                </h4>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features Section (Bento grid) */}
      <section id="features-section" className={`py-16 md:py-24 border-y border-slate-900 ${themeClasses.sectionGlow} relative`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BentoFeatures features={config.features} theme={config.theme} />
        </div>
      </section>

      {/* Characters Showcase Section */}
      <section id="characters-section" className="py-16 md:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className={`text-xs font-mono font-bold tracking-widest uppercase ${themeClasses.glowText}`}>
              // FIGHTING VANGUARD
            </span>
            <h2 className="text-3xl font-extrabold text-slate-100 tracking-tight font-sans">
              星界先鋒：挑選你的英雄
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              每位戰鬥先鋒皆備有三套特製數據盧恩技能，在在線試玩及實體遊戲中扮演關鍵抗敵支柱。
            </p>
          </div>

          {/* Card display */}
          <CharacterCard
            characters={characters}
            selectedId={selectedCharId}
            onSelect={setSelectedCharId}
            theme={config.theme}
          />
        </div>
      </section>

      {/* Action Zone: Interactive Playable MiniGame */}
      <section id="play-section" className={`py-16 md:py-24 border-y border-slate-900 ${themeClasses.sectionGlow} relative`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className={`text-xs font-mono font-bold tracking-widest uppercase ${themeClasses.glowText}`}>
              // INSTANT PLAY
            </span>
            <h2 className="text-3xl font-extrabold text-slate-100 tracking-tight font-sans">
              核心防線：不服來戰
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              點擊即可立即在線進行主機防守模擬，操作你當前挑選的英雄{" "}
              <strong className={themeClasses.accentColor}>{selectedChar.name}</strong> 釋放技能！
            </p>
          </div>

          <MiniGame theme={config.theme} characterName={selectedChar.name} />
        </div>
      </section>

      {/* Pre-Register & Pre-Order section */}
      <section id="pre-register-section" className="py-16 md:py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Newsletter
            theme={config.theme}
            title={config.preRegisterTitle}
            placeholder={config.preRegisterPlaceholder}
          />
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 border-t border-slate-900 mt-12 text-center text-xs text-slate-500 space-y-4">
        <p className="leading-relaxed">
          © 2026 {config.gameTitle} Project. All Rights Reserved. HTML5 & WebGL 研發支持，兼容各類行動與桌面瀏覽器。
        </p>
        <div className="flex justify-center gap-6 text-slate-400 font-mono font-bold">
          <a href="#" className="hover:text-white transition-colors">DISCORD 社區</a>
          <span>•</span>
          <a href="#" className="hover:text-white transition-colors">X / TWITTER</a>
          <span>•</span>
          <a href="#" className="hover:text-white transition-colors">YOUTUBE 頻道</a>
          <span>•</span>
          <a href="#" className="hover:text-white transition-colors">官網論壇</a>
        </div>
        <p className="text-[10px] text-slate-600">
          本網頁由 AI Studio Build 研發生成之極限高質感 Demo 範本。
        </p>
      </footer>

      {/* Live Customizer Drawer */}
      <GameCustomizer
        config={config}
        onChange={handleConfigChange}
        onReset={handleResetConfig}
      />
    </div>
  );
}
