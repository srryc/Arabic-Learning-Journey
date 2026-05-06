export interface WordQuestion {
  image: string;
  correctWord: string;
  choices: string[];
  audio: string;
}

export const level2Questions: WordQuestion[] = [
  {
    image: "❤️",
    correctWord: "قلب",
    choices: ["كلب", "قلب", "قلم"],
    audio: "قلب",
  },
  {
    image: "🐕",
    correctWord: "كلب",
    choices: ["قلب", "كلب", "كتب"],
    audio: "كلب",
  },
  {
    image: "🚪",
    correctWord: "باب",
    choices: ["ناب", "باب", "بان"],
    audio: "باب",
  },
  {
    image: "🔥",
    correctWord: "نار",
    choices: ["نهر", "نار", "دار"],
    audio: "نار",
  },
  {
    image: "🏠",
    correctWord: "بيت",
    choices: ["ليت", "بيت", "بيض"],
    audio: "بيت",
  },
  {
    image: "🐟",
    correctWord: "سمكة",
    choices: ["سمعة", "سمكة", "صمكة"],
    audio: "سمكة",
  },
  {
    image: "🌕",
    correctWord: "قمر",
    choices: ["قمح", "عمر", "قمر"],
    audio: "قمر",
  },
  {
    image: "🐪",
    correctWord: "جمل",
    choices: ["حمل", "جمل", "جمر"],
    audio: "جمل",
  },
];
