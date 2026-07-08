/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Mail, ShieldAlert, CheckCircle2, Gift, Users, Trophy } from "lucide-react";
import { PreRegisterUser } from "../types";

interface NewsletterProps {
  theme: "cyberpunk" | "fantasy" | "retro";
  title: string;
  placeholder: string;
}

export default function Newsletter({ theme, title, placeholder }: NewsletterProps) {
  const [email, setEmail] = useState<string>("");
  const [roleInterest, setRoleInterest] = useState<string>("Alpha Tester");
  const [registered, setRegistered] = useState<boolean>(false);
  const [userList, setUserList] = useState<PreRegisterUser[]>([]);
  
  // Base pre-registration simulated count
  const [milestoneCount, setMilestoneCount] = useState<number>(84291);

  // Load registered users & tick simulator
  useEffect(() => {
    const list = localStorage.getItem("pre_registered_gamers");
    if (list) {
      try {
        const parsed = JSON.parse(list) as PreRegisterUser[];
        setUserList(parsed);
        setMilestoneCount(84291 + parsed.length);
      } catch (e) {
        setUserList([]);
      }
    }

    // Tick count upward slightly every few seconds to simulate real live hype
    const interval = setInterval(() => {
      setMilestoneCount((prev) => prev + Math.floor(Math.random() * 3) + 1);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;

    const newUser: PreRegisterUser = {
      email: email.trim(),
      roleInterest,
      date: new Date().toLocaleDateString(),
    };

    const updatedList = [newUser, ...userList];
    localStorage.setItem("pre_registered_gamers", JSON.stringify(updatedList));
    setUserList(updatedList);
    setMilestoneCount((prev) => prev + 1);
    setRegistered(true);
    setEmail("");
  };

  const getThemeAccents = () => {
    switch (theme) {
      case "fantasy":
        return {
          btn: "bg-purple-600 hover:bg-purple-500 shadow-purple-500/20 text-white",
          accentText: "text-purple-400",
          bar: "bg-gradient-to-r from-purple-500 to-pink-500",
          ring: "focus:border-purple-500 focus:ring-purple-500/20",
          cardGlow: "shadow-purple-500/5",
        };
      case "retro":
        return {
          btn: "bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/20 text-white",
          accentText: "text-emerald-400",
          bar: "bg-gradient-to-r from-emerald-500 to-teal-500",
          ring: "focus:border-emerald-500 focus:ring-emerald-500/20",
          cardGlow: "shadow-emerald-500/5",
        };
      case "cyberpunk":
      default:
        return {
          btn: "bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold shadow-cyan-500/20",
          accentText: "text-cyan-400",
          bar: "bg-gradient-to-r from-cyan-400 to-purple-500",
          ring: "focus:border-cyan-400 focus:ring-cyan-400/20",
          cardGlow: "shadow-cyan-500/5",
        };
    }
  };

  const accents = getThemeAccents();

  // Milestone Progress percentages (Target: 100,000)
  const target = 100000;
  const progressPercent = Math.min(100, (milestoneCount / target) * 100);

  return (
    <div id="pre-register" className={`bg-slate-900/40 border border-slate-800/80 rounded-3xl p-6 md:p-10 backdrop-blur-md shadow-2xl ${accents.cardGlow} max-w-5xl mx-auto`}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Registration form left section */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <span className={`text-xs font-mono font-bold tracking-wider uppercase ${accents.accentText}`}>
              // Pre-Registration & Beta Keys
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-100 font-sans mt-2">
              {title}
            </h3>
            <p className="text-slate-400 text-sm mt-3 leading-relaxed">
              即刻登錄事前預約，解鎖星界限定版重裝外觀、高級星幣與公測搶先試玩權利！我們將在首發日直接將啟動序號發送至您的信箱。
            </p>
          </div>

          {!registered ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    placeholder={placeholder}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full bg-slate-950/80 border border-slate-800 rounded-xl pl-11 pr-4 py-3.5 text-sm text-slate-100 focus:outline-none focus:border-cyan-400/80 focus:ring-2 focus:ring-cyan-500/10 transition-all ${accents.ring}`}
                  />
                </div>
                <button
                  id="btn-register-submit"
                  type="submit"
                  className={`px-8 py-3.5 rounded-xl font-bold transition-all active:scale-95 whitespace-nowrap cursor-pointer flex items-center justify-center gap-2 ${accents.btn}`}
                >
                  <Gift className="w-4 h-4" /> 領取預約禮包
                </button>
              </div>

              {/* Character Role Interest Selection */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <span className="text-xs text-slate-500 font-mono">期望測試角色:</span>
                <div className="flex gap-2">
                  {["Alpha 領航員", "策略開發官", "核心漏洞獵手"].map((role) => (
                    <button
                      id={`role-btn-${role}`}
                      key={role}
                      type="button"
                      onClick={() => setRoleInterest(role)}
                      className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-all cursor-pointer ${
                        roleInterest === role
                          ? "bg-slate-800 border-slate-700 text-white"
                          : "bg-transparent border-slate-800 text-slate-500 hover:text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>
            </form>
          ) : (
            <div className="bg-emerald-950/20 border border-emerald-500/20 rounded-2xl p-6 flex items-start gap-4 animate-fade-in">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 shrink-0" />
              <div>
                <h4 className="text-base font-bold text-slate-100 font-sans">預約登陸成功！</h4>
                <p className="text-slate-400 text-sm mt-1 leading-relaxed">
                  感謝您的登入！星界啟動碼和預約禮包已與您的信箱綁定。我們會在公測開啟時寄送首波通知。
                </p>
                <button
                  id="btn-register-reset"
                  onClick={() => setRegistered(false)}
                  className="text-xs text-slate-500 hover:text-slate-300 mt-3 font-mono underline block"
                >
                  預約另一個信箱
                </button>
              </div>
            </div>
          )}

          {/* Local Registered Sub-list */}
          {userList.length > 0 && (
            <div className="pt-4 border-t border-slate-800/60">
              <div className="flex items-center gap-2 mb-3 text-xs text-slate-400 font-mono">
                <Users className="w-4 h-4 text-slate-500" />
                <span>近期的戰略官名冊 ({userList.length} 人在線登記):</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {userList.slice(0, 4).map((user, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] bg-slate-950 px-2.5 py-1.5 rounded border border-slate-800/80 text-slate-300 font-mono"
                  >
                    {user.email.replace(/(.{3}).*(@.*)/, "$1***$2")} •{" "}
                    <span className={accents.accentText}>{user.roleInterest}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Community Milestones Right section */}
        <div className="lg:col-span-5 bg-slate-950/40 border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-mono">預約進度</span>
            <div className="flex items-center gap-1.5 text-slate-300 font-mono text-xs">
              <Users className="w-4 h-4 text-cyan-400" />
              <span>
                <strong className={`font-bold ${accents.accentText}`}>
                  {milestoneCount.toLocaleString()}
                </strong>{" "}
                / {target.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Goal Progress Bar */}
          <div className="relative h-4 w-full bg-slate-900 rounded-full overflow-hidden border border-slate-800 p-0.5">
            <div
              className={`h-full rounded-full transition-all duration-1000 ${accents.bar}`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Rewards Check List */}
          <div className="space-y-3">
            <h5 className="text-[10px] text-slate-500 uppercase font-mono font-bold tracking-wider">
              // 解鎖社區里程碑獎勵
            </h5>

            {/* Reward 1 */}
            <div className={`flex items-center justify-between p-2.5 rounded-lg border text-xs ${
              milestoneCount >= 25000
                ? "bg-emerald-950/10 border-emerald-500/20 text-emerald-400"
                : "bg-slate-900/40 border-slate-800 text-slate-500"
            }`}>
              <div className="flex items-center gap-3">
                <Trophy className="w-4 h-4" />
                <div>
                  <div className="font-bold">25,000 登入 [解鎖]</div>
                  <div className="text-[10px] text-slate-400">極速雙倍金幣卡 (7天)</div>
                </div>
              </div>
              <span className="font-mono text-[10px]">已達成</span>
            </div>

            {/* Reward 2 */}
            <div className={`flex items-center justify-between p-2.5 rounded-lg border text-xs ${
              milestoneCount >= 50000
                ? "bg-emerald-950/10 border-emerald-500/20 text-emerald-400"
                : "bg-slate-900/40 border-slate-800 text-slate-500"
            }`}>
              <div className="flex items-center gap-3">
                <Gift className="w-4 h-4" />
                <div>
                  <div className="font-bold">50,000 登入 [解鎖]</div>
                  <div className="text-[10px] text-slate-400">限定：核心霓虹機體塗裝</div>
                </div>
              </div>
              <span className="font-mono text-[10px]">已達成</span>
            </div>

            {/* Reward 3 */}
            <div className={`flex items-center justify-between p-2.5 rounded-lg border text-xs ${
              milestoneCount >= 100000
                ? "bg-emerald-950/10 border-emerald-500/20 text-emerald-400"
                : "bg-slate-900/40 border-slate-800 text-slate-500"
            }`}>
              <div className="flex items-center gap-3">
                <Gift className="w-4 h-4 animate-pulse text-amber-500" />
                <div>
                  <div className="font-bold">100,000 終極里程碑</div>
                  <div className="text-[10px] text-slate-400">傳說神級星界伴侶靈獸</div>
                </div>
              </div>
              <span className="font-mono text-[10px]">
                {Math.floor(progressPercent)}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
