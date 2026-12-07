// 홈과 가이드 공용 — 앱과 같은 톤 (2026-12-07)
export const APP_FONT =
  '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';

// 단색 다크 + 브랜드 빨강은 꼭 필요한 곳에만.
// 색은 앱 constants/theme.tokens.ts 와 맞춘다. 지도 종류 색은 constants/mapKind.ts.
export const C = {
  canvas: "#121212",
  elevated: "#1A1A1A",
  surface: "#1E1E1E",
  raised: "#282828",
  borderSubtle: "#2C2C2C",
  borderStrong: "#3E3E3E",
  text: "#FFFFFF",
  textSecondary: "#B3B3B3",
  textMuted: "#8A8A8A",
  brand: "#DC2F55",
  brandMuted: "#FF6B8A",
  course: "#DC2F55",
  score: "#E879F9",
  treasure: "#2DD4BF",
  honey: "#FFA630",
};

export const APP_STORE = "https://apps.apple.com/kr/app/hillyheally/id6749788761";
export const PLAY_STORE = "https://play.google.com/store/apps/details?id=com.hillyheally.app&hl=ko";
export const MAP_MAKER = "https://map.hillyheally.com";

export function StoreButtons({ center = false }: { center?: boolean }) {
  return (
    <div className={`flex flex-wrap gap-3 ${center ? "justify-center" : ""}`}>
      <a
        href={APP_STORE}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2.5 px-5 h-12 rounded-xl bg-white text-black hover:bg-white/90 transition-colors"
      >
        <svg viewBox="0 0 384 512" className="h-5 w-5" fill="currentColor" aria-hidden>
          <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-27.1-46.9-42.4-83.7-45.9-35.4-3.4-73.8 20.9-88 20.9-15 0-49-19.7-74.5-19.7C60.2 141.1 0 185.3 0 273.5c0 27.1 5 55.3 14.8 84.6 13.2 38.7 60.8 133.4 110.3 131.9 25.6-.6 43.6-18.3 73.3-18.3 28.6 0 45.3 18.3 74.5 18.3 50.1-.8 92.4-85.8 106.1-124.6-67.5-32-66.3-93.6-66.3-96.7zM266.7 79.6c28.5-34.5 25.8-66 25-77.6-24.2 1.5-52.3 16.7-68.6 35.8C203 61.4 186.7 96 190.5 127.4c26.6 2 51.2-13.4 76.2-47.8z" />
        </svg>
        <span className="text-left leading-tight">
          <span className="block text-[10px] opacity-70">Download on the</span>
          <span className="block text-sm font-semibold">App Store</span>
        </span>
      </a>
      <a
        href={PLAY_STORE}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2.5 px-5 h-12 rounded-xl border transition-colors hover:bg-white/[0.06]"
        style={{ borderColor: C.borderStrong, color: C.text }}
      >
        <svg viewBox="0 0 512 512" className="h-5 w-5" fill="currentColor" aria-hidden>
          <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
        </svg>
        <span className="text-left leading-tight">
          <span className="block text-[10px] opacity-70">GET IT ON</span>
          <span className="block text-sm font-semibold">Google Play</span>
        </span>
      </a>
    </div>
  );
}
