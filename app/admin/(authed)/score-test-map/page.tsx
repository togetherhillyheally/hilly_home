import { MapPinned } from "lucide-react";
import ScoreTestMap from "./ScoreTestMap";

export const dynamic = "force-dynamic";

export default function ScoreTestMapPage() {
  return (
    <main className="p-6 lg:p-10">
      <header className="mb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white tracking-tight inline-flex items-center gap-2">
            <MapPinned className="h-6 w-6 text-orange-300" />
            점수따기 테스트지도
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            아차산 · 용마산 · 긴고랑길 · 중곡역 일대에 체크포인트를 찍고 점수를 매기는 테스트 화면이에요. 저장은 이 브라우저에만.
          </p>
        </div>
      </header>

      <ScoreTestMap />
    </main>
  );
}
