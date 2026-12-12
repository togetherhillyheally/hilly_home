import { ArrowUpRight, Footprints, Map as MapIcon, Navigation, Sparkles, WifiOff } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

import { APP_FONT, C, MAP_MAKER, StoreButtons } from "@/components/home/brand";

function Phone({ src, alt, className = "", priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div
      className={`rounded-[2rem] overflow-hidden border-[5px] shadow-2xl shadow-black/60 ${className}`}
      style={{ borderColor: C.raised, backgroundColor: "#000" }}
    >
      <Image src={src} alt={alt} width={647} height={1400} className="w-full h-auto block" priority={priority} />
    </div>
  );
}

const MAP_KINDS = [
  {
    label: "코스 지도",
    color: C.course,
    title: "정해진 길을 따라 걸어요",
    desc: "길이에 따라 인증 지점이 3곳에서 8곳까지 생겨요. 지점을 지날 때마다 조각이 모이고 다 모으면 그 길의 우표가 완성돼요.",
  },
  {
    label: "점수 지도",
    color: C.score,
    title: "포인트를 찾아 점수를 모아요",
    desc: "목표 점수에 딱 맞히는 점수 맞히기, 가장 많이 모으는 점수 따기 중에서 판을 골라요. 혼자서도 팀으로도 할 수 있어요.",
  },
  {
    label: "보물 지도",
    color: C.treasure,
    title: "숨겨진 상자를 찾아 열어요",
    desc: "가까워지면 힌트가 떠요. 찾아서 열면 경품이 나오고 가끔은 꽝도 있어요.",
  },
];

const FLOW = [
  { src: "/images/home/maps.jpg", step: "1", title: "지도를 골라요", desc: "내 주변이나 새로 올라온 지도부터 찾아봐요" },
  { src: "/images/home/result1.jpg", step: "2", title: "걷고 인증해요", desc: "도착하면 GPS로 바로 인증돼요" },
  { src: "/images/home/puzzle1.jpg", step: "3", title: "조각을 모아요", desc: "걸은 만큼 쌓인 꿀로 조각을 열어요" },
  { src: "/images/home/stamps.jpg", step: "4", title: "우표와 기록이 남아요", desc: "완성한 우표가 내 우표에 모여요" },
];

const FEATURES = [
  {
    icon: Footprints,
    title: "함께 걷기",
    desc: "초대 링크 하나로 친구를 불러요. 걷는 동안 서로의 위치가 지도에 보이고 끝나면 다시 보기로 돌아봐요.",
  },
  {
    icon: MapIcon,
    title: "지도 속 이야기",
    desc: "화장실과 급수터 정보, 먼저 걸어 본 사람의 사진과 글이 지도 위에 담겨 있어요.",
  },
  {
    icon: WifiOff,
    title: "오프라인 지도",
    desc: "미리 받아 두면 신호가 닿지 않는 산속에서도 지도와 내 위치가 그대로 보여요.",
  },
  {
    icon: Sparkles,
    title: "꿀과 젤리, 꾸미기",
    desc: "걸으면 꿀이 쌓이고 점수 모험을 잘하면 젤리를 받아요. 프로필 배너와 이름표, 지도 마커를 꾸며요.",
  },
];

export default function HillyheallyHomepage() {
  return (
    <div
      className="min-h-screen break-keep antialiased"
      style={{
        backgroundColor: C.canvas,
        color: C.text,
        fontFamily: APP_FONT,
      }}
    >
      {/* Header */}
      <header
        className="sticky top-0 z-50 backdrop-blur-md border-b"
        style={{ backgroundColor: "rgba(18,18,18,0.85)", borderColor: C.borderSubtle }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <Image src="/images/home_logo.png" alt="Hillyheally 로고" width={72} height={40} className="h-11 w-auto" />
          </Link>
          <nav className="flex items-center gap-1 sm:gap-6">
            <Link href="#maps" className="hidden md:inline text-sm transition-colors hover:text-white" style={{ color: C.textSecondary }}>
              지도 종류
            </Link>
            <Link href="#flow" className="hidden md:inline text-sm transition-colors hover:text-white" style={{ color: C.textSecondary }}>
              걷는 방법
            </Link>
            <Link href="/guide" className="hidden md:inline text-sm transition-colors hover:text-white" style={{ color: C.textSecondary }}>
              가이드
            </Link>
            <a
              href={MAP_MAKER}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-3 h-9 rounded-lg border text-sm font-semibold transition-colors hover:bg-white/[0.06]"
              style={{ borderColor: C.borderStrong, backgroundColor: C.surface }}
            >
              지도 만들기
              <ArrowUpRight className="h-3.5 w-3.5" style={{ color: C.textSecondary }} />
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-8 items-center">
          <div>
            <p className="text-sm font-semibold mb-4" style={{ color: C.brandMuted }}>
              걷기 앱 힐리힐리
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.15] tracking-tight mb-6">
              걸은 길이
              <br />
              우표가 되는 걷기 앱
            </h1>
            <p className="text-lg leading-relaxed mb-10 max-w-md" style={{ color: C.textSecondary }}>
              코스 지도와 점수 지도, 보물 지도를 골라 걸어요. 걸은 만큼 조각이 모이고 다 모으면 그 길의 우표가 돼요.
            </p>
            <StoreButtons />
          </div>
          <div className="relative h-[460px] sm:h-[540px] max-w-[420px] w-full mx-auto lg:mr-0">
            <Phone src="/images/home/maps.jpg" alt="지도 목록 화면" className="absolute left-0 top-10 w-[54%]" priority />
            <Phone src="/images/home/puzzle1.jpg" alt="조각 열기 화면" className="absolute right-0 top-0 w-[54%]" priority />
          </div>
        </div>
      </section>

      {/* 지도 종류 */}
      <section id="maps" className="border-t" style={{ borderColor: C.borderSubtle }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-3">지도는 세 종류예요</h2>
          <p className="mb-12" style={{ color: C.textSecondary }}>
            지도마다 걷는 재미가 달라요.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {MAP_KINDS.map((k) => (
              <div
                key={k.label}
                className="rounded-2xl border p-6"
                style={{ backgroundColor: C.surface, borderColor: C.borderSubtle }}
              >
                <span
                  className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-md border"
                  style={{ color: k.color, borderColor: `${k.color}66`, backgroundColor: `${k.color}14` }}
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: k.color }} />
                  {k.label}
                </span>
                <h3 className="text-lg font-semibold mt-4 mb-2">{k.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: C.textSecondary }}>
                  {k.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 걷는 방법 */}
      <section id="flow" className="border-t" style={{ borderColor: C.borderSubtle, backgroundColor: C.elevated }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-3">이렇게 걸어요</h2>
          <p className="mb-12" style={{ color: C.textSecondary }}>
            지도를 고르는 순간부터 우표가 되기까지.
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">
            {FLOW.map((f) => (
              <div key={f.step}>
                <Phone src={f.src} alt={f.title} className="relative w-full max-w-[220px] mx-auto" />
                <div className="mt-5 max-w-[220px] mx-auto">
                  <p className="text-xs font-bold mb-1" style={{ color: C.textMuted }}>
                    {f.step}
                  </p>
                  <h3 className="font-semibold mb-1">{f.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: C.textSecondary }}>
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Link
              href="/guide"
              className="inline-flex items-center gap-1 text-sm font-semibold transition-colors hover:text-white"
              style={{ color: C.textSecondary }}
            >
              자세한 사용법 보기
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 그 밖의 기능 */}
      <section className="border-t" style={{ borderColor: C.borderSubtle }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 lg:py-24">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-12">걷는 동안 함께하는 것들</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="flex gap-4 rounded-2xl border p-6"
                style={{ backgroundColor: C.surface, borderColor: C.borderSubtle }}
              >
                <div
                  className="shrink-0 h-10 w-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: C.raised }}
                >
                  <f.icon className="h-5 w-5" style={{ color: C.textSecondary }} />
                </div>
                <div>
                  <h3 className="font-semibold mb-1.5">{f.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: C.textSecondary }}>
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 웹에서 지도 만들기 */}
      <section className="border-t" style={{ borderColor: C.borderSubtle }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <div
            className="rounded-2xl border p-8 lg:p-10 flex flex-col md:flex-row md:items-center gap-6"
            style={{ backgroundColor: C.surface, borderColor: C.borderSubtle }}
          >
            <div
              className="shrink-0 h-12 w-12 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: C.raised }}
            >
              <Navigation className="h-6 w-6" style={{ color: C.textSecondary }} />
            </div>
            <div className="flex-1">
              <h2 className="text-xl lg:text-2xl font-bold mb-2">웹에서 직접 지도를 만들 수 있어요</h2>
              <p className="text-sm lg:text-base leading-relaxed" style={{ color: C.textSecondary }}>
                GPX 올리기부터 점수 포인트와 보물 자리 놓기까지 브라우저에서 힐리힐리 지도를 만들어요.
              </p>
            </div>
            <a
              href={MAP_MAKER}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-5 h-11 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: C.brand }}
            >
              지도 만들러 가기
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* 마지막 안내 */}
      <section className="border-t" style={{ borderColor: C.borderSubtle }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 lg:py-24 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4">오늘 걸은 길을 남겨 보세요</h2>
          <p className="mb-10" style={{ color: C.textSecondary }}>
            걸은 만큼 우표와 기록이 남아요.
          </p>
          <StoreButtons center />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t text-white py-12" style={{ borderColor: C.borderSubtle, backgroundColor: C.canvas }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-start gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Image
                  src="/images/logo.png"
                  alt="Hillyheally 로고"
                  width={40}
                  height={40}
                />
                <span className="text-xl font-bold text-white">
                  Hilly Heally
                </span>
              </div>
              <p className="text-gray-400 text-sm">상호명: 주식회사 힐리힐리</p>
              <p className="text-gray-400 text-sm">대표자: 박준섭</p>
              <p className="text-gray-400 text-sm">사업자번호: 720-86-03798</p>
              <p className="text-gray-400 text-sm">
                Tel: 1800-5191 FAX: 02-6455-6023
              </p>
              <p className="text-gray-400 text-sm">
                Mail: service@hillyheally.com
              </p>
            </div>
            {/* 회사가 운영하는 서비스 — 외부 심사자도 읽을 수 있게 영문을 함께 적는다 */}
            <div className="md:ml-auto">
              <p className="text-sm font-semibold text-white mb-3">
                운영 서비스 (Our services)
              </p>
              <p className="text-gray-400 text-sm">
                <a
                  href="https://100milerproject.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline underline-offset-4 hover:text-gray-300 transition-colors"
                >
                  100 Miler Project
                </a>
              </p>
              <p className="text-gray-400 text-sm mt-1">
                트레일, 울트라 러너를 위한 훈련 앱
              </p>
              <p className="text-gray-400 text-sm">
                Training app for trail and ultra runners, operated by Hilly
                Heally Inc.
              </p>
            </div>
          </div>
          <div className="border-t border-white/[0.06] mt-8 pt-8 text-center text-gray-400">
            <p className="text-sm">
              &copy; 2025 Hilly Heally. All rights reserved.
            </p>
            <div className="mt-3 flex items-center justify-center gap-6 text-sm">
              <Link
                href="/terms"
                className="hover:text-white transition-colors"
              >
                서비스 이용약관
              </Link>
              <span className="text-gray-700">|</span>
              <Link
                href="/privacy-policy"
                className="hover:text-white transition-colors"
              >
                개인정보처리방침
              </Link>
              <span className="text-gray-700">|</span>
              <Link
                href="/delete-account"
                className="hover:text-white transition-colors"
              >
                계정 삭제
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
