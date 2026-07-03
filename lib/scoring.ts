import type { AnsweredLog, MbtiLetter } from "./types";

type LetterCounts = Record<MbtiLetter, number>;

function createEmptyCounts(): LetterCounts {
  return { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
}

function pick(
  countA: number,
  letterA: MbtiLetter,
  countB: number,
  letterB: MbtiLetter,
  tieWinner: MbtiLetter
): MbtiLetter {
  if (countA > countB) return letterA;
  if (countB > countA) return letterB;
  return tieWinner;
}

export function calculateMbti(answers: AnsweredLog[]): string {
  const counts = createEmptyCounts();
  answers.forEach((answer) => {
    counts[answer.selectedLetter] += 1;
  });

  const ei = pick(counts.E, "E", counts.I, "I", "I");
  const sn = pick(counts.S, "S", counts.N, "N", "N");
  const tf = pick(counts.T, "T", counts.F, "F", "T");
  const jp = pick(counts.J, "J", counts.P, "P", "P");

  return `${ei}${sn}${tf}${jp}`;
}
