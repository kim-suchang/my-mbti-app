import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto-sans-kr",
});

export const metadata: Metadata = {
  title: "내 성격에 딱 맞는 IT 부캐 찾기 | IT MBTI 테스트",
  description:
    "8개의 질문으로 알아보는 나만의 IT 직장인 페르소나. 협업 스타일부터 위기 대처법까지, 내 MBTI 유형에 맞는 IT 부캐를 찾아보세요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${notoSansKr.variable} bg-slate-950 font-sans text-white antialiased`}
      >
        <div className="relative min-h-dvh overflow-x-hidden">
          <div
            aria-hidden
            className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(79,70,229,0.35),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(34,211,238,0.25),transparent_40%),radial-gradient(circle_at_50%_100%,rgba(79,70,229,0.25),transparent_45%)]"
          />
          {children}
        </div>
      </body>
    </html>
  );
}
