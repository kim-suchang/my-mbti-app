export type MbtiLetter = "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P";

export type Dimension = "EI" | "SN" | "TF" | "JP";

export interface QuizOption {
  label: string;
  letter: MbtiLetter;
}

export interface QuizQuestion {
  id: number;
  dimension: Dimension;
  text: string;
  options: [QuizOption, QuizOption];
}

export interface AnsweredLog {
  questionId: number;
  dimension: Dimension;
  selectedLetter: MbtiLetter;
  selectedLabel: string;
}

export interface PartnerInfo {
  type: string;
  title: string;
  reason: string;
}

export interface Persona {
  type: string;
  emoji: string;
  title: string;
  tagline: string;
  traits: [string, string, string];
  bestMatch: PartnerInfo;
  worstMatch: PartnerInfo;
}
