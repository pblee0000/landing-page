/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { GameFeature } from "../types";
import {
  Gamepad2,
  Cpu,
  Sparkles,
  Layers,
  Sword,
  Compass,
  Coins,
  ShieldCheck,
} from "lucide-react";

interface BentoFeaturesProps {
  features: GameFeature[];
  theme: "cyberpunk" | "fantasy" | "retro";
}

// Helper to resolve string icon name to Lucide Icon component
const getIconComponent = (name: string) => {
  switch (name) {
    case "Gamepad2":
      return Gamepad2;
    case "Cpu":
      return Cpu;
    case "Sparkles":
      return Sparkles;
    case "Layers":
      return Layers;
    case "Sword":
      return Sword;
    case "Compass":
      return Compass;
    case "Coins":
      return Coins;
    case "ShieldCheck":
    default:
      return ShieldCheck;
  }
};

export default function BentoFeatures({ features, theme }: BentoFeaturesProps) {
  const getThemeTextGlow = () => {
    switch (theme) {
      case "fantasy":
        return "text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.3)]";
      case "retro":
        return "text-emerald-400 drop-shadow-[0_0_15px_rgba(34,197,94,0.3)]";
      case "cyberpunk":
      default:
        return "text-cyan-400 drop-shadow-[0_0_15px_rgba(6,182,212,0.3)]";
    }
  };

  const textGlow = getThemeTextGlow();

  return (
    <div className="space-y-6">
      <div className="text-center max-w-xl mx-auto space-y-2">
        <span className={`text-xs font-mono font-bold tracking-widest uppercase ${textGlow}`}>
          // CORE MECHANICS
        </span>
        <h3 className="text-3xl font-extrabold text-slate-100 tracking-tight font-sans">
          三大主核心硬核玩法
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed">
          顛覆傳統 8-Bit 網頁冒險，打造最流暢、最具有策略考量的極限指尖回饋。
        </p>
      </div>

      {/* Bento Grid */}
      <div id="bento-grid-features" className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-6xl mx-auto pt-4">
        {features.map((feat, idx) => {
          const IconComp = getIconComponent(feat.iconName);
          // Set layout styling based on grid index to create bento effect
          const isLarge = idx === 0 || idx === 3;
          const gridClasses = isLarge
            ? "md:col-span-8 flex-col lg:flex-row"
            : "md:col-span-4 flex-col";

          return (
            <div
              id={`bento-feature-${feat.id}`}
              key={feat.id}
              className={`relative overflow-hidden bg-slate-900/40 hover:bg-slate-900/80 border border-slate-800/80 hover:border-slate-700/80 rounded-2xl p-6 flex gap-6 transition-all duration-300 group shadow-lg ${gridClasses}`}
            >
              {/* Background Ambient Glow */}
              <div className="absolute -right-16 -top-16 w-32 h-32 rounded-full bg-cyan-500/5 group-hover:bg-cyan-500/10 blur-3xl transition-colors" />

              {/* Icon Container */}
              <div className="flex flex-col shrink-0">
                <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl w-12 h-12 flex items-center justify-center group-hover:border-slate-700/50 transition-all">
                  <IconComp className={`w-6 h-6 ${textGlow}`} />
                </div>
              </div>

              {/* Text Area */}
              <div className="flex-1 space-y-2">
                <h4 className="text-lg font-bold text-slate-100 font-sans tracking-wide">
                  {feat.title}
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {feat.description}
                </p>
              </div>

              {/* Decorative Screen Line graphic */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-slate-800 to-transparent group-hover:via-cyan-500/20 transition-all" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
