import { accentColors, defaultAccent } from "./colors";

export const createGradient = (
  accentColor: keyof typeof accentColors = defaultAccent
) => {
  const accent = accentColors[accentColor];

  return {
    colors: [accent, "#000000"] as const,
    start: { x: 0, y: 0 },
    end: { x: 0, y: 0.4 },
  };
};
