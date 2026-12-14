// Page copy that repeats in a pattern (feature tiles, steps, reasons). One-off sentences stay
// in their components.

/** Dot-grid icon: a list of [cx, cy] points drawn as small circles. */
export type DotIcon = ReadonlyArray<readonly [number, number]>;

export interface Feature {
  /** f1–f4: the tile's place around the orb (see .f1 … .f4 in site.css). */
  slot: "f1" | "f2" | "f3" | "f4";
  /** Title lines; the design breaks some titles over two lines. */
  title: readonly string[];
  text: string;
  icon: DotIcon;
}

const grid = (xs: number[], ys: number[]): DotIcon => ys.flatMap((y) => xs.map((x) => [x, y] as const));

export const FEATURES: readonly Feature[] = [
  { slot: "f1", title: ["Stock and", "supplies"], text: "Buy ahead of your busiest periods.", icon: grid([8, 12, 16, 20, 24], [8, 14, 20, 26]) },
  {
    slot: "f2", title: ["Equipment"], text: "Upgrade your kitchen, counter or storage.",
    icon: [[16, 4], [22, 5.6], [26.4, 10], [28, 16], [26.4, 22], [22, 26.4], [16, 28], [10, 26.4], [5.6, 22], [4, 16], [5.6, 10], [10, 5.6], [16, 16]],
  },
  {
    slot: "f3", title: ["Expansion"], text: "Open a new branch or refurbish your space.",
    icon: [[20, 4], [24, 4], [16, 8], [20, 8], [24, 8], [8, 12], [12, 12], [16, 12], [20, 12], [24, 12], [16, 16], [20, 16], [24, 16], [20, 20], [24, 20], [20, 24], [20, 28]],
  },
  {
    slot: "f4", title: ["Working", "capital"], text: "Keep day-to-day operations running smoothly as you grow.",
    icon: [[4, 16], [8, 12], [8, 20], [12, 8], [12, 24], [16, 12], [16, 20], [20, 16], [24, 12], [24, 20], [28, 16], [20, 8], [20, 24]],
  },
];

export const STEPS = [
  { title: "Apply", text: "Share your business details. We assess your application using your trading history with Keenu and the documents you provide." },
  { title: "Review your Key Fact Statement", text: "Before you sign, you receive a Key Fact Statement setting out the financing amount, annual percentage rate, tenure, repayment schedule and all fees and charges." },
  { title: "Receive your funds", text: "Once your financing is approved and your agreement is signed, funds are disbursed to your business account." },
] as const;

export const REASONS = [
  { title: "Built on how you trade", text: "Your application draws on your real sales history with Keenu." },
  { title: "Full transparency", text: "Every cost is set out in your Key Fact Statement before you commit." },
  { title: "Licensed and regulated", text: "Financing is provided by BZ Finance Limited, licensed by the SECP." },
] as const;

/** Icons beside each section label ("How it works", "Why Keenu Capital", "About BZ Finance"). */
export const LABEL_ICONS = {
  how: [[4, 12], [8, 12], [12, 12], [16, 12], [20, 12], [16, 8], [16, 16], [12, 4], [12, 20]],
  why: [[12, 4], [8, 8], [16, 8], [4, 12], [12, 12], [20, 12], [8, 16], [16, 16], [12, 20]],
  about: [[12, 3], [7, 6], [17, 6], [4, 11], [20, 11], [4, 16], [20, 16], [8, 20], [16, 20], [12, 22], [9, 12], [12, 15], [16, 10]],
} as const satisfies Record<string, DotIcon>;
