"use client";

import Link from "next/link";
import LiveCounterBanner from "@/components/LiveCounterBanner";
import { PERSONAS } from "@/lib/personas";

export default function HomePage() {
  const personaList = Object.values(PERSONAS);

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center gap-8 px-6 py-16 text-center">
      <span className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-1 text-xs font-semibold tracking-wide text-cyan-300">
        IT MBTI · 8 QUESTIONS
      </span>

      <div className="space-y-4">
        <h1 className="text-3xl font-extrabold leading-snug text-white sm:text-4xl">
          출근길 내 모습으로 알아보는
          <br />
          <span className="bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent">
            &lsquo;IT 부캐&rsquo;
          </span>{" "}
          테스트
        </h1>
        <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
          협업 스타일부터 위기 대처법까지,
          <br />내 MBTI 유형에 맞는 IT 직무 페르소나는?
        </p>
      </div>

      <LiveCounterBanner />

      <Link
        href="/quiz"
        className="group inline-flex animate-pulse-glow items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-8 py-4 text-base font-bold text-white shadow-xl shadow-indigo-900/40 transition-all hover:scale-105"
      >
        내 IT 부캐 확인하러 가기
        <span className="transition-transform group-hover:translate-x-1">
          ➔
        </span>
      </Link>

      <div className="grid w-full grid-cols-4 gap-3 pt-6">
        {personaList.map((persona, index) => (
          <div
            key={persona.type}
            className="animate-float rounded-2xl border border-white/10 bg-white/5 py-3 text-2xl shadow-inner shadow-black/20"
            style={{ animationDelay: `${(index % 5) * 0.3}s` }}
            title={persona.type}
          >
            {persona.emoji}
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500">16가지 IT 부캐 중, 당신의 정체는?</p>
    </main>
  );
}
