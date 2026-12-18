// Blur is in CSS pixels. Tint and refraction are percentages.
export const glassLevels = [
  { name: "清透", blur: 0, tint: 6 },
  { name: "轻透", blur: 0.75, tint: 13 },
  { name: "标准", blur: 1.75, tint: 22 },
  { name: "柔雾", blur: 5, tint: 34 },
  { name: "浓雾", blur: 12, tint: 48 },
] as const;

export const defaultLevel = glassLevels[2];
export const defaultRefraction = 25;
