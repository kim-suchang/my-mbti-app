"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function LiveCounterBanner() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchCount() {
      const { count: rowCount, error } = await supabase
        .from("mbti_results")
        .select("*", { count: "exact", head: true });

      if (!error && isMounted) {
        setCount(rowCount ?? 0);
      }
    }

    fetchCount();

    const channel = supabase
      .channel("mbti-results-count")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "mbti_results" },
        () => {
          if (isMounted) {
            setCount((prev) => (prev ?? 0) + 1);
          }
        }
      )
      .subscribe();

    return () => {
      isMounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/40 bg-indigo-500/15 px-4 py-2 text-sm font-medium text-indigo-100 shadow-lg shadow-indigo-950/40 backdrop-blur">
      <span className="text-base">👥</span>
      {count === null ? (
        <span className="animate-pulse">참여 인원을 불러오는 중...</span>
      ) : (
        <span>
          이미 <strong className="text-cyan-300">{count.toLocaleString()}명</strong>의
          동료들이 자신의 부캐를 확인했어요!
        </span>
      )}
    </div>
  );
}
