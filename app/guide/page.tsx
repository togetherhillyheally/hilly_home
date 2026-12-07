import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Map as MapIcon,
  Footprints,
  Package,
  Puzzle,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { ScreenshotFrame } from "./ScreenshotFrame";
import { APP_FONT, C, StoreButtons } from "@/components/home/brand";

export const metadata: Metadata = {
  title: "이용 가이드 | Hilly Heally",
  description:
    "코스 지도와 점수 지도, 보물 지도를 골라 걷고 우표를 모으는 힐리힐리 사용법을 5단계로 알려 드려요.",
};

type Step = {
  n: number;
  slug: string;
  title: string;
  sub: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  images: { src: string; caption: string }[];
  bullets?: string[];
};

const STEPS: Step[] = [
  {
    n: 1,
    slug: "select-map",
    title: "지도를 골라요",
    sub: "가고 싶은 길을 찾아보세요",
    desc: "지도 탭에서 걷고 싶은 지도를 골라요. 지도는 세 종류예요. 정해진 길을 따라 걷는 코스 지도, 점수 포인트를 찾아 다니는 점수 지도, 숨겨진 상자를 찾는 보물 지도가 있어요.",
    icon: MapIcon,
    images: [
      { src: "/images/guide/v2-maps.jpg", caption: "지도 목록" },
      { src: "/images/guide/v2-trail_detail.jpg", caption: "코스 지도 상세" },
    ],
    bullets: [
      "코스, 점수, 보물 칩으로 지도 종류 고르기",
      "내 주변이나 새로 올라온 지도부터 찾아보기",
      "거리와 오른 높이를 미리 확인하기",
      "즐겨찾기로 나중에 다시 찾기",
    ],
  },
  {
    n: 2,
    slug: "walk",
    title: "혼자 또는 함께 걸어요",
    sub: "내 속도로, 또는 친구와 함께",
    desc: "고른 지도에서 혼자 걸을지 함께 걸을지 정해요. 함께 걸으면 걷는 동안 서로의 위치가 지도에 보여요. 점수 지도는 함께 할 판을 먼저 골라요.",
    icon: Footprints,
    images: [
      { src: "/images/guide/v2-mode_sheet.jpg", caption: "점수 지도 판 고르기" },
    ],
    bullets: [
      "혼자 걷기: 내 속도로 조용히",
      "함께 걷기: 초대 링크나 주변 사람, 닉네임 검색으로 친구를 불러요",
      "걷는 동안 실시간 위치와 채팅",
      "점수 지도는 점수 맞히기와 점수 따기 중에서 판 고르기",
    ],
  },
  {
    n: 3,
    slug: "treasure",
    title: "도착하면 인증돼요",
    sub: "지도 종류마다 걷는 재미가 달라요",
    desc: "GPS로 도착하면 바로 인증돼요. 코스 지도는 인증 지점을 지날 때마다 조각이 모여요. 점수 지도는 포인트를 찍어 점수를 쌓아요. 보물 지도는 힌트를 따라 상자를 찾아 열어요.",
    icon: Package,
    images: [
      { src: "/images/guide/v2-scoremap.jpg", caption: "점수 지도의 포인트" },
      { src: "/images/guide/v2-result1.jpg", caption: "모험 결과와 코스 인증" },
    ],
    bullets: [
      "코스 지도: 길이에 따라 인증 지점 3~8곳",
      "점수 지도: 목표 점수에 딱 맞히는 점수 맞히기, 가장 많이 모으는 점수 따기",
      "보물 지도: 가까워지면 힌트가 뜨고 상자를 열면 경품 (가끔 꽝)",
      "걸은 거리 1km마다 꿀 1개",
    ],
  },
  {
    n: 4,
    slug: "puzzle",
    title: "조각을 모아요",
    sub: "꿀로 열고 인증으로 채워요",
    desc: "코스 지도마다 그 길의 그림이 16조각으로 숨어 있어요. 걸으며 모은 꿀로 조각을 열어요. 인증 지점을 지나 얻은 조각까지 채우면 그 길의 우표가 완성돼요.",
    icon: Puzzle,
    images: [
      { src: "/images/guide/v2-puzzle1.jpg", caption: "조각 열기" },
    ],
    bullets: [
      "코스 지도마다 다른 그림",
      "꿀 1개로 조각 1개 열기",
      "인증 조각은 직접 걸어서 인증해야 얻어요",
    ],
  },
  {
    n: 5,
    slug: "collection",
    title: "우표와 기록이 남아요",
    sub: "걸은 만큼 쌓여요",
    desc: "완성한 우표는 내 우표에 차곡차곡 모여요. 걸어온 거리도 쌓여서 다람쥐에서 백호까지 등급이 자라요.",
    icon: Sparkles,
    images: [
      { src: "/images/guide/v2-stamps.jpg", caption: "내 우표" },
      { src: "/images/guide/v2-ladder.jpg", caption: "걸어온 길" },
    ],
    bullets: [
      "완성한 코스는 그 길의 그림이 담긴 우표로",
      "걸어온 거리에 따라 다람쥐에서 백호까지 등급",
      "함께 걸은 모험은 다시 보기와 카드로 공유",
    ],
  },
];

export default function GuidePage() {
  return (
    <div
      className="min-h-screen break-keep antialiased"
      style={{ backgroundColor: C.canvas, color: C.text, fontFamily: APP_FONT }}
    >
      {/* Header */}
      <header
        className="sticky top-0 z-40 backdrop-blur-md border-b"
        style={{ backgroundColor: "rgba(18,18,18,0.85)", borderColor: C.borderSubtle }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
            <Image src="/images/home_logo.png" alt="Hilly Heally" width={72} height={40} className="h-11 w-auto" />
          </Link>
          <nav className="hidden md:flex items-center gap-1 text-sm">
            {STEPS.map((s) => (
              <Link
                key={s.slug}
                href={`#${s.slug}`}
                className="px-3 py-1.5 rounded-md transition-colors hover:text-white hover:bg-white/[0.06]"
                style={{ color: C.textSecondary }}
              >
                {s.n}. {s.title}
              </Link>
            ))}
          </nav>
          <Link
            href="/"
            className="md:hidden inline-flex items-center px-3 h-9 rounded-lg border text-sm font-semibold"
            style={{ borderColor: C.borderStrong, backgroundColor: C.surface }}
          >
            서비스 소개
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-16 lg:pt-24 lg:pb-20">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold mb-4" style={{ color: C.brandMuted }}>
            사용 가이드
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-5 leading-[1.15]">
            걸은 길이 우표가 되는
            <br />
            5단계 흐름
          </h1>
          <p className="text-lg leading-relaxed" style={{ color: C.textSecondary }}>
            힐리힐리는 걷는 길을 놀이로 바꿔요.
            <br />
            지도를 골라 걷고 그 길의 우표를 모아 보세요.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="#select-map"
              className="inline-flex items-center gap-1 px-5 h-11 rounded-xl bg-white text-black text-sm font-semibold hover:bg-white/90 transition-colors"
            >
              지금 시작하기 <ChevronRight className="h-4 w-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center h-11 px-5 rounded-xl border text-sm font-semibold transition-colors hover:bg-white/[0.06]"
              style={{ borderColor: C.borderStrong }}
            >
              서비스 소개
            </Link>
          </div>
        </div>

        {/* Step index cards */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-5 gap-3">
          {STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.slug}
                href={`#${s.slug}`}
                className="group rounded-2xl border p-4 transition-colors hover:border-[#454545]"
                style={{ backgroundColor: C.surface, borderColor: C.borderSubtle }}
              >
                <p className="text-[11px] font-bold mb-3" style={{ color: C.textMuted }}>
                  STEP {s.n}
                </p>
                <div className="flex items-start gap-2.5">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: C.raised }}
                  >
                    <Icon className="h-4 w-4 text-[#B3B3B3]" />
                  </div>
                  <p className="text-sm font-semibold leading-snug pt-2">{s.title}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Steps */}
      <div>
        {STEPS.map((step, i) => {
          const isEven = i % 2 === 1;
          return (
            <section
              key={step.slug}
              id={step.slug}
              className="py-16 lg:py-24 scroll-mt-16 border-t"
              style={{ borderColor: C.borderSubtle, backgroundColor: isEven ? C.elevated : C.canvas }}
            >
              <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                {/* Text */}
                <div className={isEven ? "lg:order-2" : ""}>
                  <p className="text-xs font-bold mb-3" style={{ color: C.textMuted }}>
                    STEP {step.n}
                  </p>
                  <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-3">{step.title}</h2>
                  <p className="text-base font-semibold mb-5" style={{ color: C.textSecondary }}>
                    {step.sub}
                  </p>
                  <p className="leading-relaxed mb-6" style={{ color: C.textSecondary }}>
                    {step.desc}
                  </p>
                  {step.bullets && (
                    <ul className="space-y-2.5">
                      {step.bullets.map((b, j) => (
                        <li key={j} className="flex items-start gap-3 text-sm" style={{ color: C.text }}>
                          <span
                            className="mt-[7px] h-1.5 w-1.5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: C.textMuted }}
                          />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Screenshots */}
                <div className={isEven ? "lg:order-1" : ""}>
                  <div className="flex gap-4 justify-center flex-wrap">
                    {step.images.map((img, k) => (
                      <ScreenshotFrame key={k} src={img.src} caption={img.caption} />
                    ))}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* CTA */}
      <section className="border-t" style={{ borderColor: C.borderSubtle }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 lg:py-24 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4">이제 걸으러 나가 볼까요?</h2>
          <p className="mb-10" style={{ color: C.textSecondary }}>
            오늘 걸은 길을 힐리힐리에 남겨 보세요.
          </p>
          <StoreButtons center />
        </div>
      </section>

      <footer
        className="border-t py-8 text-center text-xs"
        style={{ borderColor: C.borderSubtle, color: C.textMuted }}
      >
        <Link href="/" className="hover:text-white transition-colors">
          © Hilly Heally
        </Link>
      </footer>
    </div>
  );
}
