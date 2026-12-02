const gradients: [string, string][] = [
  ["#6366f1", "#a5b4fc"],
  ["#0ea5e9", "#a5f3fc"],
  ["#10b981", "#a7f3d0"],
  ["#f43f5e", "#fecdd3"],
  ["#8b5cf6", "#ddd6fe"],
  ["#f59e0b", "#fde68a"],
];

const avatars: { bg: string; fg: string }[] = [
  { bg: "#fef3c7", fg: "#b45309" },
  { bg: "#dbeafe", fg: "#1d4ed8" },
  { bg: "#d1fae5", fg: "#047857" },
  { bg: "#ffe4e6", fg: "#be123c" },
  { bg: "#ede9fe", fg: "#6d28d9" },
];

function hash(s: string): number {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

export function gradientFor(id: string): string {
  const [a, b] = gradients[hash(id) % gradients.length];
  return `linear-gradient(135deg, ${a}, ${b})`;
}

export function avatarFor(text: string) {
  return avatars[hash(text) % avatars.length];
}
