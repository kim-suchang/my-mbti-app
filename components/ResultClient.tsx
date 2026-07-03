"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { PERSONAS } from "@/lib/personas";

export default function ResultClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  const type = (searchParams.get("type") ?? "").toUpperCase();
  const persona = PERSONAS[type];

  useEffect(() => {
    if (!persona) {
      router.replace("/");
    }
  }, [persona, router]);

  if (!persona) {
    return null;
  }

  async function handleShare() {
    const shareUrl = `${window.location.origin}/result?type=${persona.type}`;
    const shareData = {
      title: "내 IT 부캐 테스트 결과",
      text: `나의 IT 부캐는 '${persona.title}'! 너의 부캐도 확인해봐 ➔`,
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("링크 복사에 실패했습니다.", error);
    }
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col gap-6 px-6 py-12">
      <section className="animate-fade-in space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6 text-center shadow-xl shadow-black/30 backdrop-blur">
        <div className="text-5xl">{persona.emoji}</div>
        <p className="text-sm font-semibold tracking-[0.3em] text-cyan-300">
          {persona.type}
        </p>
        <h1 className="text-2xl font-extrabold text-white sm:text-3xl">
          {persona.title}
        </h1>
        <p className="text-sm italic text-slate-300">&ldquo;{persona.tagline}&rdquo;</p>
      </section>

      <section className="animate-fade-in space-y-3 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/30 backdrop-blur">
        <h2 className="text-sm font-bold text-indigo-300">✦ 나의 일상 특징</h2>
        <ul className="space-y-2 text-sm leading-relaxed text-slate-200">
          {persona.traits.map((trait) => (
            <li key={trait} className="flex gap-2">
              <span className="text-cyan-400">•</span>
              <span>{trait}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="animate-fade-in space-y-2 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-5 shadow-xl shadow-black/20">
          <p className="text-xs font-bold text-emerald-300">💚 최고의 협업 파트너</p>
          <p className="text-sm font-bold text-white">
            {persona.bestMatch.type} · {persona.bestMatch.title}
          </p>
          <p className="text-xs leading-relaxed text-slate-300">
            {persona.bestMatch.reason}
          </p>
        </div>

        <div className="animate-fade-in space-y-2 rounded-2xl border border-rose-400/30 bg-rose-400/10 p-5 shadow-xl shadow-black/20">
          <p className="text-xs font-bold text-rose-300">💥 최악의 협업 파트너</p>
          <p className="text-sm font-bold text-white">
            {persona.worstMatch.type} · {persona.worstMatch.title}
          </p>
          <p className="text-xs leading-relaxed text-slate-300">
            {persona.worstMatch.reason}
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-3 pt-2">
        <button
          type="button"
          onClick={handleShare}
          className="rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-6 py-4 text-sm font-bold text-white shadow-xl shadow-indigo-900/40 transition-all hover:scale-105"
        >
          {copied ? "링크가 복사되었어요! ✅" : "결과 링크 복사하기 🔗"}
        </button>
        <Link
          href="/quiz"
          className="rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-center text-sm font-semibold text-slate-200 transition-all hover:scale-105 hover:bg-white/10"
        >
          테스트 다시 하기
        </Link>
      </section>
    </main>
  );
}
