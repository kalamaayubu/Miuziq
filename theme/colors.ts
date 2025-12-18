export const accentColors = {
  purple: "#9333EA",
  orange: "#F97316",
  green: "#22C55E",
  blue: "#3B82F6",
  indigo: "#6366F1",
  pink: "#EC4899",
  violet: "#8B5CF6",
  slate: "#64748B",
  gray: "#6B7280",
  neutral: "#737373",
  yellow: "#EAB308",
  teal: "#14B8A6",
  cyan: "#06B6D4",
  emerald: "#10B981",
  lime: "#84CC16",
  amber: "#F59E0B",
  rose: "#F43F5E",
  sky: "#0EA5E9",
  fuchsia: "#D946EF",
} as const;

export type AccentColor = keyof typeof accentColors;

export const defaultAccent: AccentColor = "cyan";

export const colors = {
  black: "#000000",
  white: "#FFFFFF",
  gray: {
    50: "#F9FAFB",
    100: "#F3F4F6",
    200: "#E5E7EB",
    300: "#D1D5DB",
    400: "#9CA3AF",
    500: "#6B7280",
    600: "#4B5563",
    700: "#374151",
    800: "#1F2937",
    900: "#111827",
  },
  accent: accentColors[defaultAccent],
};
