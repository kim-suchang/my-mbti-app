"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import ProgressBar from "@/components/ProgressBar";
import { QUESTIONS } from "@/lib/questions";
import { calculateMbti } from "@/lib/scoring";
import { supabase } from "@/lib/supabaseClient";
import type { AnsweredLog, MbtiLetter } from "@/lib/types";

type Phase = "question" | "analyzing";

export default function QuizPage() {
  const router = useRouter();
  const totalQuestions = QUESTIONS.length;

  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<AnsweredLog[]>([]);
  const [phase, setPhase] = useState<Phase>("question");
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentQuestion = QUESTIONS[stepIndex];

  const progressPercent = useMemo(
    () => (stepIndex / totalQuestions) * 100,
    [stepIndex, totalQuestions]
  );

  async function finishQuiz(finalAnswers: AnsweredLog[]) {
    setPhase("analyzing");
    const mbti = calculateMbti(finalAnswers);

    try {
      await supabase.from("mbti_results").insert({
        mbti_type: mbti,
        answers: finalAnswers,
      });
    } catch (error) {
      console.error("결과 저장 중 오류가 발생했습니다.", error);
    }

    setTimeout(() => {
      router.push(`/result?type=${mbti}`);
    }, 1400);
  }

  function handleSelect(letter: MbtiLetter, label: string) {
    if (isTransitioning) return;
    setIsTransitioning(true);

    window.setTimeout(() => {
      const nextAnswers: AnsweredLog[] = [
        ...answers,
        {
          questionId: currentQuestion.id,
          dimension: currentQuestion.dimension,
          selectedLetter: letter,
          selectedLabel: label,
        },
      ];

      setAnswers(nextAnswers);

      if (stepIndex + 1 >= totalQuestions) {
        finishQuiz(nextAnswers);
      } else {
        setStepIndex((prev) => prev + 1);
        setIsTransitioning(false);
      }
    }, 220);
  }

  if (phase === "analyzing") {
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 text-center">
        <div className="h-14 w-14 animate-spin rounded-full border-4 border-indigo-500/30 border-t-indigo-400" />
        <p className="text-lg font-semibold text-white">
          당신의 IT 부캐를 분석하는 중...
        </p>
        <p className="text-sm text-slate-400">
          8가지 성향을 종합해서 딱 맞는 페르소나를 찾고 있어요.
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center px-6 py-12">
      <div className="mb-10 space-y-3">
        <div className="flex items-center justify-between text-sm font-medium text-slate-400">
          <span>진행 상황</span>
          <span className="text-indigo-300">
            [ {stepIndex + 1} / {totalQuestions} ]
          </span>
        </div>
        <ProgressBar percent={progressPercent} />
      </div>

      <div
        key={currentQuestion.id}
        className={
          isTransitioning ? "animate-fade-out space-y-8" : "animate-fade-in space-y-8"
        }
      >
        <h2 className="text-center text-xl font-bold leading-relaxed text-white sm:text-2xl">
          {currentQuestion.text}
        </h2>

        <div className="flex flex-col gap-4">
          {currentQuestion.options.map((option) => (
            <button
              key={option.letter}
              type="button"
              onClick={() => handleSelect(option.letter, option.label)}
              disabled={isTransitioning}
              className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-left text-sm font-medium text-slate-100 shadow-xl shadow-black/20 backdrop-blur transition-all hover:scale-105 hover:border-indigo-400/60 hover:bg-indigo-500/10 disabled:pointer-events-none disabled:opacity-60 sm:text-base"
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
