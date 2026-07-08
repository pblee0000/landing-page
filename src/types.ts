/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Character {
  id: string;
  name: string;
  role: string;
  avatar: string;
  bio: string;
  stats: {
    attack: number;
    defense: number;
    speed: number;
    difficulty: number;
  };
  skills: {
    name: string;
    description: string;
    cooldown: string;
  }[];
}

export interface GameFeature {
  id: string;
  title: string;
  description: string;
  iconName: string; // lucide icon name
  imageUrl: string;
}

export interface GameConfig {
  gameTitle: string;
  gameSubtitle: string;
  gameDescription: string;
  theme: "cyberpunk" | "fantasy" | "retro";
  videoUrl?: string;
  playBtnText: string;
  preRegisterTitle: string;
  preRegisterPlaceholder: string;
  features: GameFeature[];
}

export interface PreRegisterUser {
  email: string;
  roleInterest: string;
  date: string;
}

export interface GameScore {
  name: string;
  score: number;
  date: string;
}
