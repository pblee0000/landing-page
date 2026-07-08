/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { GameConfig, GameFeature } from "../types";
import { Sliders, X, Check, Copy, Download, RefreshCw, Sparkles } from "lucide-react";

interface GameCustomizerProps {
  config: GameConfig;
  onChange: (newConfig: GameConfig) => void;
  onReset: () => void;
}

export default function GameCustomizer({ config, onChange, onReset }: GameCustomizerProps) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const handleTextChange = (key: keyof GameConfig, value: string) => {
    onChange({
      ...config,
      [key]: value,
    });
  };

  const handleThemeChange = (theme: "cyberpunk" | "fantasy" | "retro") => {
    onChange({
      ...config,
      theme,
    });
  };

  const handleFeatureChange = (index: number, key: keyof GameFeature, value: string) => {
    const updatedFeatures = [...config.features];
    updatedFeatures[index] = {
      ...updatedFeatures[index],
      [key]: value,
    };
    onChange({
      ...config,
      features: updatedFeatures,
    });
  };

  const copyConfig = () => {
    navigator.clipboard.writeText(JSON.stringify(config, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const exportConfig = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(config, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${config.gameTitle.toLowerCase().replace(/\s+/g, "_")}_config.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <>
      {/* Floating Activator Gear Button */}
      <button
        id="btn-toggle-customizer"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3.5 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold rounded-full shadow-2xl shadow-cyan-500/20 active:scale-95 transition-all cursor-pointer border border-cyan-400/20 group"
      >
        <Sliders className="w-5 h-5 group-hover:rotate-45 transition-transform" />
        <span>自訂我的遊戲網頁</span>
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
        </span>
      </button>

      {/* Drawer Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity"
        />
      )}

      {/* Customizer Drawer */}
      <div
        id="game-customizer-drawer"
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-slate-950 border-l border-slate-800 p-6 shadow-2xl z-50 flex flex-col transition-transform duration-500 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <div>
              <h3 className="font-bold text-slate-100 font-sans">網頁遊戲 Landing Page 自訂</h3>
              <p className="text-[10px] text-slate-500 font-mono">// 即時預覽 & 自訂你自己的遊戲</p>
            </div>
          </div>
          <button
            id="btn-close-customizer"
            onClick={() => setIsOpen(false)}
            className="p-1.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body (Scrollable) */}
        <div className="flex-1 overflow-y-auto py-4 space-y-6 pr-1 custom-scrollbar">
          {/* Quick Guide */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-3 text-xs text-slate-400 leading-relaxed font-sans">
            ✍️ 在下方修改<strong>標題、描述、色調或玩法介紹</strong>，左側的網頁主視覺和在線試玩遊戲會立即同步重載成你的遊戲樣式！
          </div>

          {/* Theme Settings */}
          <div className="space-y-2">
            <label className="text-xs font-mono font-bold uppercase text-slate-400 block">// 主視覺色調</label>
            <div className="grid grid-cols-3 gap-2">
              {(["cyberpunk", "fantasy", "retro"] as const).map((t) => (
                <button
                  id={`theme-btn-select-${t}`}
                  key={t}
                  onClick={() => handleThemeChange(t)}
                  className={`py-2 px-3 rounded-lg border text-xs font-bold capitalize transition-all cursor-pointer ${
                    config.theme === t
                      ? t === "cyberpunk"
                        ? "bg-cyan-950/40 border-cyan-500 text-cyan-400"
                        : t === "fantasy"
                        ? "bg-purple-950/40 border-purple-500 text-purple-400"
                        : "bg-emerald-950/40 border-emerald-500 text-emerald-400"
                      : "bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300"
                  }`}
                >
                  {t === "cyberpunk" ? "賽博霓虹" : t === "fantasy" ? "魔幻星界" : "復古街機"}
                </button>
              ))}
            </div>
          </div>

          {/* Core Info Settings */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold font-mono uppercase text-slate-400 tracking-wider">
              // 基礎資訊設定 (META INFO)
            </h4>

            {/* Game Title */}
            <div className="space-y-1">
              <label className="text-xs text-slate-500">遊戲主名稱 (Title)</label>
              <input
                id="edit-game-title"
                type="text"
                value={config.gameTitle}
                onChange={(e) => handleTextChange("gameTitle", e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            {/* Game Subtitle */}
            <div className="space-y-1">
              <label className="text-xs text-slate-500">宣傳標語副標 (Tagline / Subtitle)</label>
              <input
                id="edit-game-subtitle"
                type="text"
                value={config.gameSubtitle}
                onChange={(e) => handleTextChange("gameSubtitle", e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>

            {/* Game Description */}
            <div className="space-y-1">
              <label className="text-xs text-slate-500">故事背景/核心介紹 (Description)</label>
              <textarea
                id="edit-game-description"
                rows={3}
                value={config.gameDescription}
                onChange={(e) => handleTextChange("gameDescription", e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg p-3 text-xs text-white focus:outline-none focus:border-cyan-500 font-sans"
              />
            </div>

            {/* Play Button Text */}
            <div className="space-y-1">
              <label className="text-xs text-slate-500">主呼籲按鈕文字 (Play CTA Button)</label>
              <input
                id="edit-game-playbtn"
                type="text"
                value={config.playBtnText}
                onChange={(e) => handleTextChange("playBtnText", e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          {/* Bento Feature Cards Config */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold font-mono uppercase text-slate-400 tracking-wider">
              // 玩法特色自訂 (BENTO FEATURES)
            </h4>

            {config.features.map((feat, index) => (
              <div key={feat.id} className="border border-slate-800 rounded-xl p-3.5 bg-slate-900/30 space-y-2">
                <div className="text-xs font-mono font-bold text-cyan-500">特色卡片 #{index + 1}</div>

                <div className="space-y-1">
                  <input
                    id={`edit-feature-title-${index}`}
                    type="text"
                    placeholder="特色標題"
                    value={feat.title}
                    onChange={(e) => handleFeatureChange(index, "title", e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="space-y-1">
                  <textarea
                    id={`edit-feature-desc-${index}`}
                    rows={2}
                    placeholder="特色細節描述"
                    value={feat.description}
                    onChange={(e) => handleFeatureChange(index, "description", e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-white focus:outline-none focus:border-cyan-500 font-sans"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer actions */}
        <div className="pt-4 border-t border-slate-800 space-y-2">
          <div className="flex gap-2">
            <button
              id="btn-customizer-copy"
              onClick={copyConfig}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>已複製 JSON</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>複製 Config JSON</span>
                </>
              )}
            </button>
            <button
              id="btn-customizer-export"
              onClick={exportConfig}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>匯出 JSON 檔</span>
            </button>
          </div>
          <button
            id="btn-customizer-reset"
            onClick={onReset}
            className="w-full flex items-center justify-center gap-2 py-2 text-slate-500 hover:text-rose-400 text-[10px] font-mono tracking-wider transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>回復預設賽博戰記設定</span>
          </button>
        </div>
      </div>
    </>
  );
}
