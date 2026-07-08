/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Character } from "../types";
import { Shield, Swords, Zap, AlertTriangle, Eye, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CharacterCardProps {
  characters: Character[];
  selectedId: string;
  onSelect: (id: string) => void;
  theme: "cyberpunk" | "fantasy" | "retro";
}

export default function CharacterCard({
  characters,
  selectedId,
  onSelect,
  theme,
}: CharacterCardProps) {
  const [activeSkillTab, setActiveSkillTab] = useState<number>(0);
  const selectedCharacter = characters.find((c) => c.id === selectedId) || characters[0];

  const getThemeAccents = () => {
    switch (theme) {
      case "fantasy":
        return {
          border: "border-purple-500/30",
          bg: "bg-purple-950/20",
          text: "text-purple-400",
          accent: "from-purple-500 to-pink-600",
          glow: "shadow-purple-500/20",
          statBar: "bg-purple-500",
        };
      case "retro":
        return {
          border: "border-emerald-500/30",
          bg: "bg-emerald-950/20",
          text: "text-emerald-400",
          accent: "from-emerald-500 to-teal-600",
          glow: "shadow-emerald-500/20",
          statBar: "bg-emerald-500",
        };
      case "cyberpunk":
      default:
        return {
          border: "border-cyan-500/30",
          bg: "bg-cyan-950/20",
          text: "text-cyan-400",
          accent: "from-cyan-500 to-purple-600",
          glow: "shadow-cyan-500/20",
          statBar: "bg-cyan-500",
        };
    }
  };

  const accents = getThemeAccents();

  return (
    <div id="character-showcase" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Character Selector Grid (Left 5 columns on desktop) */}
      <div className="lg:col-span-5 space-y-4">
        <h4 className="text-sm font-semibold tracking-widest text-slate-400 uppercase mb-4 font-mono">
          // 選擇你的戰鬥先鋒
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
          {characters.map((char) => {
            const isSelected = char.id === selectedId;
            return (
              <button
                id={`char-select-${char.id}`}
                key={char.id}
                onClick={() => {
                  onSelect(char.id);
                  setActiveSkillTab(0);
                }}
                className={`relative flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-300 border backdrop-blur-sm cursor-pointer group ${
                  isSelected
                    ? `bg-slate-900 border-slate-700 shadow-lg ${accents.glow}`
                    : "bg-slate-950/50 border-slate-800 hover:border-slate-700 hover:bg-slate-900/30"
                }`}
              >
                {/* Active Indicator Line */}
                {isSelected && (
                  <div
                    className={`absolute left-0 top-3 bottom-3 w-1 rounded-r bg-gradient-to-b ${accents.accent}`}
                  />
                )}

                {/* Character Thumbnail Avatar */}
                <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-slate-800">
                  <img
                    src={char.avatar}
                    alt={char.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h5 className="font-bold text-slate-100 font-sans group-hover:text-white transition-colors">
                      {char.name}
                    </h5>
                    {isSelected && (
                      <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 ${accents.text}`}>
                        ACTIVE
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">{char.role}</p>

                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[10px] text-slate-500 font-mono">難易度:</span>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < char.stats.difficulty
                              ? "text-yellow-500 fill-yellow-500"
                              : "text-slate-800"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Character Profile details (Right 7 columns on desktop) */}
      <div className="lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCharacter.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 md:p-8 backdrop-blur-md shadow-xl flex flex-col md:flex-row gap-8"
          >
            {/* Expanded Hero illustration */}
            <div className="w-full md:w-2/5 shrink-0">
              <div className="relative aspect-square rounded-xl overflow-hidden border border-slate-800 bg-slate-950 group">
                <img
                  src={selectedCharacter.avatar}
                  alt={selectedCharacter.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <span className={`text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 rounded bg-slate-950/80 border ${accents.border} ${accents.text}`}>
                    {selectedCharacter.role}
                  </span>
                </div>
              </div>
            </div>

            {/* Stats and Lore */}
            <div className="flex-1 space-y-6">
              <div>
                <h3 className="text-2xl font-black text-slate-100 font-sans tracking-tight">
                  {selectedCharacter.name}
                </h3>
                <p className="text-slate-400 text-sm mt-2 leading-relaxed">
                  {selectedCharacter.bio}
                </p>
              </div>

              {/* Stat Sliders */}
              <div className="space-y-3 font-mono text-xs">
                <h5 className="text-slate-500 text-[10px] uppercase tracking-wider font-semibold">
                  // 機體戰鬥參數 (STATUS)
                </h5>

                {/* Attack Stat */}
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-400 flex items-center gap-1">
                      <Swords className="w-3.5 h-3.5 text-rose-400" /> 輸出火力 (Attack)
                    </span>
                    <span className="text-slate-200">{selectedCharacter.stats.attack}/100</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-rose-500 rounded-full"
                      style={{ width: `${selectedCharacter.stats.attack}%` }}
                    />
                  </div>
                </div>

                {/* Defense Stat */}
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-400 flex items-center gap-1">
                      <Shield className="w-3.5 h-3.5 text-blue-400" /> 護甲防禦 (Defense)
                    </span>
                    <span className="text-slate-200">{selectedCharacter.stats.defense}/100</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full"
                      style={{ width: `${selectedCharacter.stats.defense}%` }}
                    />
                  </div>
                </div>

                {/* Speed Stat */}
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-400 flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 text-amber-400" /> 迅捷速度 (Speed)
                    </span>
                    <span className="text-slate-200">{selectedCharacter.stats.speed}/100</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-500 rounded-full"
                      style={{ width: `${selectedCharacter.stats.speed}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Combat Skills Tabs */}
              <div className="border border-slate-800 rounded-xl p-4 bg-slate-950/40">
                <div className="flex border-b border-slate-800 pb-2 mb-3 gap-2">
                  {selectedCharacter.skills.map((skill, index) => (
                    <button
                      id={`skill-tab-${index}`}
                      key={index}
                      onClick={() => setActiveSkillTab(index)}
                      className={`text-xs px-2.5 py-1.5 rounded-lg transition-all cursor-pointer font-sans ${
                        activeSkillTab === index
                          ? `bg-slate-800 text-white font-semibold border border-slate-700`
                          : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      {skill.name}
                    </button>
                  ))}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-200">
                      {selectedCharacter.skills[activeSkillTab].name}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 uppercase">
                      CD: {selectedCharacter.skills[activeSkillTab].cooldown}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {selectedCharacter.skills[activeSkillTab].description}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
