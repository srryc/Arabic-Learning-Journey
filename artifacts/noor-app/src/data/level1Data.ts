export interface LetterQuestion {
  target: string;
  targetName: string;
  choices: { letter: string; name: string }[];
  correct: string;
}

export const letterNames: Record<string, string> = {
  "ب": "باء", "ت": "تاء", "ث": "ثاء", "ج": "جيم",
  "ح": "حاء", "خ": "خاء", "د": "دال", "ذ": "ذال",
  "ر": "راء", "ز": "زاي", "س": "سين", "ش": "شين",
  "ص": "صاد", "ض": "ضاد", "ع": "عين", "غ": "غين",
  "ف": "فاء", "ق": "قاف", "ن": "نون", "ي": "ياء",
};

export const level1Questions: LetterQuestion[] = [
  {
    target: "ب",
    targetName: "باء",
    choices: [
      { letter: "ب", name: "باء" },
      { letter: "ت", name: "تاء" },
      { letter: "ث", name: "ثاء" },
      { letter: "ن", name: "نون" },
    ],
    correct: "ب",
  },
  {
    target: "ت",
    targetName: "تاء",
    choices: [
      { letter: "ب", name: "باء" },
      { letter: "ت", name: "تاء" },
      { letter: "ث", name: "ثاء" },
      { letter: "ي", name: "ياء" },
    ],
    correct: "ت",
  },
  {
    target: "ح",
    targetName: "حاء",
    choices: [
      { letter: "ح", name: "حاء" },
      { letter: "ج", name: "جيم" },
      { letter: "خ", name: "خاء" },
      { letter: "ع", name: "عين" },
    ],
    correct: "ح",
  },
  {
    target: "س",
    targetName: "سين",
    choices: [
      { letter: "س", name: "سين" },
      { letter: "ش", name: "شين" },
      { letter: "ص", name: "صاد" },
      { letter: "ض", name: "ضاد" },
    ],
    correct: "س",
  },
  {
    target: "ع",
    targetName: "عين",
    choices: [
      { letter: "ع", name: "عين" },
      { letter: "غ", name: "غين" },
      { letter: "ح", name: "حاء" },
      { letter: "خ", name: "خاء" },
    ],
    correct: "ع",
  },
  {
    target: "د",
    targetName: "دال",
    choices: [
      { letter: "د", name: "دال" },
      { letter: "ذ", name: "ذال" },
      { letter: "ر", name: "راء" },
      { letter: "ز", name: "زاي" },
    ],
    correct: "د",
  },
  {
    target: "ر",
    targetName: "راء",
    choices: [
      { letter: "ر", name: "راء" },
      { letter: "ز", name: "زاي" },
      { letter: "د", name: "دال" },
      { letter: "ذ", name: "ذال" },
    ],
    correct: "ر",
  },
  {
    target: "ف",
    targetName: "فاء",
    choices: [
      { letter: "ف", name: "فاء" },
      { letter: "ق", name: "قاف" },
      { letter: "ب", name: "باء" },
      { letter: "ن", name: "نون" },
    ],
    correct: "ف",
  },
  {
    target: "ص",
    targetName: "صاد",
    choices: [
      { letter: "ص", name: "صاد" },
      { letter: "ض", name: "ضاد" },
      { letter: "س", name: "سين" },
      { letter: "ش", name: "شين" },
    ],
    correct: "ص",
  },
  {
    target: "ن",
    targetName: "نون",
    choices: [
      { letter: "ن", name: "نون" },
      { letter: "ي", name: "ياء" },
      { letter: "ب", name: "باء" },
      { letter: "ت", name: "تاء" },
    ],
    correct: "ن",
  },
];
