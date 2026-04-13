import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Beer Curation - 당신의 취향에 딱 맞는 맥주를 찾아드립니다",
  description:
    "AI 기반 맥주 큐레이션 서비스. 간단한 취향 설문으로 나에게 맞는 맥주를 추천받으세요.",
  openGraph: {
    title: "Beer Curation - 당신의 취향에 딱 맞는 맥주를 찾아드립니다",
    description:
      "AI 기반 맥주 큐레이션 서비스. 간단한 취향 설문으로 나에게 맞는 맥주를 추천받으세요.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
