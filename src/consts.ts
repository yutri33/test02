export const SITE = {
  name: "你的名字",
  title: "作品集",
  tagline: "遊戲程式 / 3D / 遊戲企劃 / 動畫 / 插畫",
  email: "you@example.com",
  location: "Taiwan"
};

export const CATEGORIES = [
  { key: "game-programming", label: "遊戲程式" },
  { key: "3d", label: "3D" },
  { key: "game-design", label: "遊戲企劃" },
  { key: "animation", label: "動畫" },
  { key: "illustration", label: "插畫" }
] as const;

export type CategoryKey = (typeof CATEGORIES)[number]["key"];

export function categoryLabel(key: string) {
  return CATEGORIES.find((c) => c.key === key)?.label ?? key;
}

