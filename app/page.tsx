import {
  Map,
  Gem,
  Users,
  Menu,
  Star,
  Navigation,
  Puzzle,
  Target,
  Package,
  Footprints,
  Sparkles,
  MonitorSmartphone,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function HillyheallyHomepage() {
  return (
    <div className="min-h-screen bg-[#08080f] break-keep">
      {/* Header */}
      <header className="sticky top-0 py-2 z-50 bg-[#08080f]/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3 animate-fade-in-up">
            <Image
              src="/images/home_logo.png"
              alt="Hillyheally 로고"
              width={72}
              height={40}
              className="h-14 w-auto hover:scale-105 transition-transform duration-300"
            />
          </div>
          <nav className="hidden md:flex items-center space-x-8 animate-fade-in-up delay-200">
            <Link
              href="#home"
              className="text-gray-400 hover:text-orange-400 transition-all duration-300 font-medium hover:scale-105 text-sm tracking-wide"
            >
              홈
            </Link>
            <Link
              href="#flow"
              className="text-gray-400 hover:text-orange-400 transition-all duration-300 font-medium hover:scale-105 text-sm tracking-wide"
            >
              서비스 흐름
            </Link>
            <Link
              href="#features"
              className="text-gray-400 hover:text-orange-400 transition-all duration-300 font-medium hover:scale-105 text-sm tracking-wide"
            >
              핵심 기능
            </Link>
            <a
              href="https://map.hillyheally.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 px-3 h-9 rounded-lg bg-white/[0.06] border border-white/10 text-white hover:bg-white/[0.1] hover:border-orange-400/40 transition-all duration-300 text-sm font-semibold tracking-wide"
            >
              지도 만들기
              <ArrowUpRight className="h-3.5 w-3.5 text-orange-300" />
            </a>
          </nav>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-gray-400"
          >
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative py-32 lg:py-44 overflow-hidden">
        {/* Aurora background */}
        <div className="absolute inset-0 bg-[#08080f]">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(251,146,60,0.12),transparent_65%)]"></div>
          <div className="absolute top-10 right-0 w-[500px] h-[400px] bg-[radial-gradient(ellipse_at_top_right,rgba(236,72,153,0.1),transparent_60%)]"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[300px] bg-[radial-gradient(ellipse_at_bottom_left,rgba(139,92,246,0.08),transparent_60%)]"></div>
        </div>

        {/* Subtle grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:72px_72px]"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="animate-fade-in-up">
              <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
                <span className="bg-gradient-to-r from-orange-300 via-orange-400 to-pink-500 bg-clip-text text-transparent">
                  나만의 지도를 만들고
                </span>
                <br />
                <span className="text-white">함께 걷는 경험을 만드세요.</span>
              </h1>
            </div>
            <div className="animate-fade-in-up delay-500">
              <p className="text-lg text-gray-300 mb-10 max-w-xl mx-auto leading-relaxed">
                코스, ROUTE, 보물지도를 고르고 걸으며 인증하고
                <br />
                퍼즐을 완성하는 지도 앱
              </p>
            </div>
            <div className="animate-fade-in-up delay-700 flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://apps.apple.com/kr/app/hillyheally/id6749788761"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-white/[0.06] border border-white/10 hover:bg-white/[0.1] transition-all duration-300 group"
              >
                <svg
                  viewBox="0 0 384 512"
                  className="h-5 w-5 text-gray-300 group-hover:text-white transition-colors"
                  fill="currentColor"
                >
                  <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-27.1-46.9-42.4-83.7-45.9-35.4-3.4-73.8 20.9-88 20.9-15 0-49-19.7-74.5-19.7C60.2 141.1 0 185.3 0 273.5c0 27.1 5 55.3 14.8 84.6 13.2 38.7 60.8 133.4 110.3 131.9 25.6-.6 43.6-18.3 73.3-18.3 28.6 0 45.3 18.3 74.5 18.3 50.1-.8 92.4-85.8 106.1-124.6-67.5-32-66.3-93.6-66.3-96.7zM266.7 79.6c28.5-34.5 25.8-66 25-77.6-24.2 1.5-52.3 16.7-68.6 35.8C203 61.4 186.7 96 190.5 127.4c26.6 2 51.2-13.4 76.2-47.8z" />
                </svg>
                <div className="text-left">
                  <div className="text-[10px] text-gray-400 leading-none">
                    Download on the
                  </div>
                  <div className="text-sm font-semibold text-white leading-tight">
                    App Store
                  </div>
                </div>
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.hillyheally.app&hl=ko"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-white/[0.06] border border-white/10 hover:bg-white/[0.1] transition-all duration-300 group"
              >
                <svg
                  viewBox="0 0 512 512"
                  className="h-5 w-5 text-gray-300 group-hover:text-white transition-colors"
                  fill="currentColor"
                >
                  <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
                </svg>
                <div className="text-left">
                  <div className="text-[10px] text-gray-400 leading-none">
                    GET IT ON
                  </div>
                  <div className="text-sm font-semibold text-white leading-tight">
                    Google Play
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-[#08080f]"></div>
      </section>

      {/* Service Flow Section */}
      <section id="flow" className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[#08080f]">
          <div className="absolute top-1/2 left-1/4 w-[600px] h-[400px] -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(251,146,60,0.06),transparent_65%)]"></div>
          <div className="absolute top-1/2 right-0 w-[400px] h-[400px] -translate-y-1/2 bg-[radial-gradient(ellipse_at_right,rgba(236,72,153,0.06),transparent_65%)]"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 tracking-tight">
              함께 걷는 경험,
              {/* 모바일은 두 줄로 — 낱말 중간에서 끊기지 않게 */}
              <br className="sm:hidden" />
              <span className="hidden sm:inline"> </span>
              <span className="bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
                이렇게 만들어집니다!
              </span>
            </h2>
            <p className="text-gray-300 text-base max-w-xl mx-auto">
              발견부터 기록까지, 힐리힐리가 모든 흐름을 함께합니다
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                step: "01",
                icon: <Map className="h-5 w-5 text-orange-400" />,
                title: "지도 선택",
                desc: "걷고 싶은 지도를 골라보세요. 지도는 세 종류이고, 종류마다 인증 방식이 달라요. 거리, 상승고도, 예상 시간은 미리 확인할 수 있어요.",
                kinds: [
                  { label: "코스 지도", hint: "정해진 경로 + 인증 지점 3곳" },
                  { label: "ROUTE", hint: "배점 포인트를 모아 목표 점수에 도전하는 전략 게임" },
                  { label: "보물지도", hint: "숨겨진 보물 상자 찾기" },
                ],
                accent: "border-l-orange-500/60",
              },
              {
                step: "02",
                icon: <Footprints className="h-5 w-5 text-pink-400" />,
                title: "혼자 or 함께 걷기",
                desc: "나만의 페이스로 조용히 걸을지, 친구를 초대해 실시간으로 함께 걸을지 선택하세요. 초대 링크로 누구든 부를 수 있어요.",
                accent: "border-l-pink-500/60",
              },
              {
                step: "03",
                icon: <Package className="h-5 w-5 text-orange-300" />,
                title: "도착 인증",
                desc: "GPS로 도착하면 자동 인증돼요. 코스 지도는 출발·중간·도착 인증 지점을 지나며 인증 조각을 모으고, ROUTE는 배점이 매겨진 포인트를 찍고, 보물지도는 숨겨진 보물 상자를 찾아 열어요.",
                accent: "border-l-orange-400/60",
              },
              {
                step: "04",
                icon: <Puzzle className="h-5 w-5 text-pink-300" />,
                title: "퍼즐 조각 맞추기",
                desc: "코스 지도마다 고유한 퍼즐이 연결돼 있어요. 걸으며 모은 씨앗으로 조각을 뽑고, 인증 지점에서 얻은 인증 조각까지 맞춰 퍼즐을 완성해보세요.",
                accent: "border-l-pink-400/60",
              },
              {
                step: "05",
                icon: <Sparkles className="h-5 w-5 text-orange-400" />,
                title: "완성과 공유",
                desc: "완성한 코스 퍼즐은 프로필 우표책에 우표로 모여요. 함께 걸은 모험은 다시 보기로 되돌아보고, 카드로 만들어 SNS에 공유할 수 있어요.",
                accent: "border-l-orange-500/60",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className={`flex gap-5 items-start px-6 py-5 rounded-xl bg-white/[0.03] border border-white/[0.06] border-l-2 ${item.accent} hover:bg-white/[0.05] transition-all duration-300 animate-fade-in-up`}
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                <div className="flex-shrink-0 flex flex-col items-center gap-2 pt-0.5">
                  <span className="text-[10px] font-bold text-gray-400 tracking-widest">
                    {item.step}
                  </span>
                  <div className="w-9 h-9 bg-white/[0.04] rounded-lg flex items-center justify-center">
                    {item.icon}
                  </div>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">
                    {item.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                  {"kinds" in item && item.kinds && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.kinds.map((k) => (
                        <span
                          key={k.label}
                          className="inline-flex items-baseline gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[12px]"
                        >
                          <span className="font-semibold text-gray-200">
                            {k.label}
                          </span>
                          <span className="text-gray-400">{k.hint}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[#08080f]">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[radial-gradient(ellipse_at_bottom,rgba(139,92,246,0.07),transparent_65%)]"></div>
        </div>

        {/* Top divider glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 tracking-tight">
              핵심 기능
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {[
              {
                icon: <Map className="h-6 w-6 text-orange-400" />,
                iconBg: "bg-orange-400/10",
                title: "코스 지도 & 인증 조각",
                desc: "GPX 파일을 업로드해 코스 지도를 만들어요. 출발·중간·도착 인증 지점을 지나면 인증 조각이 모이고, 걷다가 남긴 사진과 기록, 후기가 지도에 쌓여요.",
                hover: "hover:border-orange-500/30",
              },
              {
                icon: <Target className="h-6 w-6 text-pink-400" />,
                iconBg: "bg-pink-400/10",
                title: "ROUTE",
                desc: "로게이닝에서 영감을 받은 야외 전략 게임. 10~50점 포인트와 결과를 알 수 없는 미스터리 포인트를 골라 모으고, 혼자서도 팀으로도 목표 점수에 도전해요. 누구나 나만의 ROUTE를 만들 수 있어요.",
                hover: "hover:border-pink-500/30",
              },
              {
                icon: <Gem className="h-6 w-6 text-teal-300" />,
                iconBg: "bg-teal-300/10",
                title: "보물지도",
                desc: "경로 주변이나 지도에서 직접 고른 자리에 보물 상자가 숨겨져요. 가까워지면 힌트가 뜨고, 찾아서 열면 상품을 받아요. 가끔은 꽝도 있어요.",
                hover: "hover:border-teal-400/30",
              },
              {
                icon: <Puzzle className="h-6 w-6 text-pink-300" />,
                iconBg: "bg-pink-300/10",
                title: "퍼즐 & 우표책",
                desc: "코스 지도마다 4×4 퍼즐이 있어요. 씨앗으로 조각을 뽑고 인증 조각을 맞춰 완성하면, 그 코스가 우표가 되어 프로필 우표책에 남아요.",
                hover: "hover:border-pink-500/30",
              },
              {
                icon: <Navigation className="h-6 w-6 text-orange-400" />,
                iconBg: "bg-orange-400/10",
                title: "함께 걷기 & 실시간 위치 공유",
                desc: "초대 링크나 주변 사람, 닉네임 검색으로 친구를 초대하고 실시간 위치와 채팅을 나누며 함께 걸어요. 끝나면 다시 보기로 모두의 움직임을 되돌아볼 수 있어요.",
                hover: "hover:border-orange-500/30",
              },
              {
                icon: <Star className="h-6 w-6 text-pink-400" />,
                iconBg: "bg-pink-400/10",
                title: "후기 & 경로 카드 공유",
                desc: "산행을 마치면 후기를 남기고 GPS 이동 경로와 완성한 퍼즐을 카드로 만들어 SNS에 공유할 수 있어요.",
                hover: "hover:border-pink-500/30",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] ${item.hover} transition-all duration-300 animate-fade-in-up`}
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div
                  className={`w-11 h-11 ${item.iconBg} rounded-xl flex items-center justify-center mb-5`}
                >
                  {item.icon}
                </div>
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Creator CTA — 웹에서 지도 만들기 */}
      <section id="create" className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[#08080f]">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.08),transparent_65%)]"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.02] p-8 lg:p-10 animate-fade-in-up">
            <div className="flex flex-col lg:flex-row lg:items-center gap-8">
              <div className="flex-shrink-0 mx-auto lg:mx-0">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-400/20 to-pink-400/20 border border-white/10 flex items-center justify-center">
                  <MonitorSmartphone className="h-8 w-8 text-orange-300" />
                </div>
              </div>
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-300 text-[11px] font-semibold tracking-wide mb-3">
                  <Sparkles className="h-3 w-3" />
                  파트너와 크리에이터
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold text-white mb-3 tracking-tight">
                  이제 <span className="bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">웹에서 직접 지도</span>를 만들 수 있어요
                </h2>
                <p className="text-gray-400 text-sm lg:text-base leading-relaxed mb-5">
                  GPX 업로드, ROUTE 포인트와 보물 자리 배치, 퍼즐 이미지 연결까지
                  브라우저 하나로 힐리힐리 지도를 등록하세요.
                </p>
                <a
                  href="https://map.hillyheally.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-pink-500 text-white text-sm font-semibold hover:from-orange-400 hover:to-pink-400 transition-all duration-300 shadow-lg shadow-orange-500/20"
                >
                  지도 만들러 가기
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <p className="mt-3 text-[11px] text-gray-400">
                  map.hillyheally.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[#08080f]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,146,60,0.08),transparent_60%)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(236,72,153,0.07),transparent_60%)]"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="animate-fade-in-up">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-5 tracking-tight flex flex-col items-center gap-3 lg:gap-4">
              <span>어떤 길을 함께하고 싶나요?</span>
              <span className="bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
                힐리힐리에서 새로운 모험을 시작해보세요.
              </span>
            </h2>
          </div>
          <div className="animate-fade-in-up delay-300">
            <p className="text-gray-300 mb-8 max-w-xl mx-auto text-sm leading-relaxed">
              지도를 선택하고 인증하며 나만의 퍼즐을 완성해보세요.
            </p>
          </div>
          <div className="animate-fade-in-up delay-500 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://apps.apple.com/kr/app/hillyheally/id6749788761"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-white/[0.06] border border-white/10 hover:bg-white/[0.1] transition-all duration-300 group"
            >
              <svg
                viewBox="0 0 384 512"
                className="h-5 w-5 text-gray-300 group-hover:text-white transition-colors"
                fill="currentColor"
              >
                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-27.1-46.9-42.4-83.7-45.9-35.4-3.4-73.8 20.9-88 20.9-15 0-49-19.7-74.5-19.7C60.2 141.1 0 185.3 0 273.5c0 27.1 5 55.3 14.8 84.6 13.2 38.7 60.8 133.4 110.3 131.9 25.6-.6 43.6-18.3 73.3-18.3 28.6 0 45.3 18.3 74.5 18.3 50.1-.8 92.4-85.8 106.1-124.6-67.5-32-66.3-93.6-66.3-96.7zM266.7 79.6c28.5-34.5 25.8-66 25-77.6-24.2 1.5-52.3 16.7-68.6 35.8C203 61.4 186.7 96 190.5 127.4c26.6 2 51.2-13.4 76.2-47.8z" />
              </svg>
              <div className="text-left">
                <div className="text-[10px] text-gray-400 leading-none">
                  Download on the
                </div>
                <div className="text-sm font-semibold text-white leading-tight">
                  App Store
                </div>
              </div>
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.hillyheally.app&hl=ko"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-white/[0.06] border border-white/10 hover:bg-white/[0.1] transition-all duration-300 group"
            >
              <svg
                viewBox="0 0 512 512"
                className="h-5 w-5 text-gray-300 group-hover:text-white transition-colors"
                fill="currentColor"
              >
                <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
              </svg>
              <div className="text-left">
                <div className="text-[10px] text-gray-400 leading-none">
                  GET IT ON
                </div>
                <div className="text-sm font-semibold text-white leading-tight">
                  Google Play
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#08080f] text-white py-12">
        <div className="container mx-auto px-4">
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
                  href="https://100mileproject.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline underline-offset-4 hover:text-gray-300 transition-colors"
                >
                  100 Mile Project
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
          <div className="border-t border-white/[0.05] mt-8 pt-8 text-center text-gray-400">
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
