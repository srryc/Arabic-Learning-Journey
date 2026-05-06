export interface VisualQuestion {
  target: string;
  grid: string[];
  correct: number[];
}

export const level3Questions: VisualQuestion[] = [
  {
    target: "بيت",
    grid: ["بيت", "ثيت", "بيت", "بيث", "بيت", "بيب"],
    correct: [0, 2, 4],
  },
  {
    target: "كتب",
    grid: ["كتب", "كتب", "كتث", "كثب", "كتب", "كتد"],
    correct: [0, 1, 4],
  },
  {
    target: "سلم",
    grid: ["سلم", "شلم", "سلم", "سلن", "سلم", "سلر"],
    correct: [0, 2, 4],
  },
  {
    target: "قلم",
    grid: ["فلم", "قلم", "قلم", "قلن", "فلم", "قلم"],
    correct: [1, 2, 5],
  },
  {
    target: "نور",
    grid: ["نور", "نور", "بور", "نوز", "نور", "تور"],
    correct: [0, 1, 4],
  },
  {
    target: "علم",
    grid: ["علم", "غلم", "علم", "علن", "علم", "عله"],
    correct: [0, 2, 4],
  },
  {
    target: "درس",
    grid: ["ذرس", "درس", "درس", "دزس", "درس", "درش"],
    correct: [1, 2, 4],
  },
  {
    target: "صبر",
    grid: ["صبر", "ضبر", "صبر", "صبز", "صبر", "ضبر"],
    correct: [0, 2, 4],
  },
];
