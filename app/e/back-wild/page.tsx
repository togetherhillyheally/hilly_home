import type { Metadata } from "next";
import { adminList } from "@/lib/admin-rest";
import BackWildMap, { type BwSegment } from "@/components/back-wild/BackWildMap";
import { BW_FACTS, BW_LEAD, BW_PLANS, BW_RULES, BW_TODO } from "@/lib/back-wild";

export const dynamic = "force-dynamic";

/**
 * BACK WILD PROJECT 공개 안내 (2026-12-18) — 로그인 없이 링크로 공유한다.
 * /e/[slug] 보다 이 고정 경로가 먼저 잡힌다. 내용은 lib/back-wild.ts, 둘레길 선은 trails 에서 읽는다.
 */

const TITLE = "BACK WILD PROJECT";
const DESC = "2027년 4월 9일~11일, 제주 한라산둘레길 1~5구간 패스트패킹. 1박 2일 약 36km, 2박 3일 약 54km. 2인 1조, 거리와 사진으로 겨뤄요.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  robots: { index: false, follow: false },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: "/e/back-wild",
    siteName: "Hilly Heally",
    type: "website",
    images: [{ url: "/images/back-wild-og.png", width: 1200, height: 630, alt: "BACK WILD PROJECT 한라산둘레길 코스" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/images/back-wild-og.png"] },
};

const RED = "#DC2F55";

type TrailRow = { name: string; distance_km: number | string | null; total_ascent_m: number | null; coordinates: unknown };

/** 저장 형식이 [[lng,lat,ele]] 또는 [[[lng,lat,ele]]] 둘 다라서 여러 조각으로 맞추고, 조각마다 300점 안쪽으로 줄인다 */
function toSegment(row: TrailRow): BwSegment | null {
  const m = row.name.match(/^(\d+)구간\s*-\s*(.+)$/);
  if (!m || !Array.isArray(row.coordinates) || row.coordinates.length === 0) return null;
  const raw = row.coordinates as unknown[];
  const partsRaw = (typeof (raw[0] as unknown[])[0] === "number" ? [raw] : raw) as number[][][];
  let eleMin = Infinity;
  let eleMax = -Infinity;
  const parts = partsRaw.map((part) => {
    const step = Math.max(1, Math.floor(part.length / 300));
    const out: [number, number][] = [];
    part.forEach((c, i) => {
      if (typeof c[2] === "number") {
        eleMin = Math.min(eleMin, c[2]);
        eleMax = Math.max(eleMax, c[2]);
      }
      if (i % step === 0 || i === part.length - 1) out.push([+c[0].toFixed(5), +c[1].toFixed(5)]);
    });
    return out;
  });
  return {
    num: Number(m[1]),
    title: m[2].trim(),
    km: Number(row.distance_km ?? 0),
    up: row.total_ascent_m ?? 0,
    eleMin: Number.isFinite(eleMin) ? Math.round(eleMin) : 0,
    eleMax: Number.isFinite(eleMax) ? Math.round(eleMax) : 0,
    parts,
  };
}

function H2({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
  return (
    <div className="mt-12 mb-4">
      <p className="text-xs font-bold tracking-[0.14em]" style={{ color: RED }}>
        {eyebrow}
      </p>
      <h2 className="text-xl sm:text-2xl font-extrabold mt-1">{children}</h2>
    </div>
  );
}

export default async function BackWildPage() {
  const { rows } = await adminList<TrailRow>(
    `trails?select=name,distance_km,total_ascent_m,coordinates&series_name=eq.${encodeURIComponent("한라산 둘레길")}`
  );
  const segments = rows
    .map(toSegment)
    .filter((s): s is BwSegment => s !== null)
    .sort((a, b) => a.num - b.num);

  return (
    <div
      className="min-h-screen bg-[#F4F4F5] text-gray-900"
      style={{ fontFamily: '"Pretendard Variable", Pretendard, -apple-system, sans-serif' }}
    >
      <main className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
        <article className="bg-white rounded-2xl border border-gray-200 px-5 py-7 sm:px-10 sm:py-10 leading-relaxed">
          <p className="text-xs font-bold tracking-[0.14em]" style={{ color: RED }}>
            FASTPACKING 2027 제안
          </p>
          <h1 className="text-4xl sm:text-5xl font-black mt-2 leading-[1.05]">BACK WILD PROJECT</h1>
          <p className="mt-4 text-gray-700">{BW_LEAD}</p>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {BW_FACTS.map((f) => (
              <div key={f.label} className="rounded-xl border border-gray-200 px-3 py-2.5">
                <p className="text-[11px] font-semibold tracking-[0.1em] text-gray-400">{f.label}</p>
                <p className="font-bold">{f.value}</p>
              </div>
            ))}
          </div>

          <H2 eyebrow="COURSE">코스</H2>
          <BackWildMap segments={segments} />

          <H2 eyebrow="TWO PLANS">두 안</H2>
          <div className="grid gap-4 sm:grid-cols-2">
            {BW_PLANS.map((p) => (
              <div key={p.id} className="rounded-xl border border-gray-200 p-4">
                <h3 className="font-extrabold text-lg">{p.name}</h3>
                <p className="text-sm text-gray-500">
                  {p.dates}, 약 {p.total}km. {p.meta}
                </p>
                <ol className="mt-2">
                  {p.days.map((d) => (
                    <li key={d.date} className="flex gap-3 border-t border-gray-100 py-2.5">
                      <span className="w-14 shrink-0 text-sm text-gray-400 tabular-nums">{d.date}</span>
                      <span className="font-bold">
                        <span className="inline-block h-2.5 w-2.5 rounded-full mr-1.5" style={{ background: d.color }} />
                        {d.route}, 약 {d.km}km
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>

          <H2 eyebrow="HOW TO PLAY">이렇게 겨뤄요</H2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {BW_RULES.items.map((c) => (
              <div key={c.title} className="rounded-xl border border-gray-200 px-3 py-2.5">
                <p className="text-[11px] font-semibold tracking-[0.1em] text-gray-400">{c.tag}</p>
                <p className="font-bold">{c.title}</p>
                <p className="text-sm text-gray-600 mt-0.5">{c.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-gray-600">{BW_RULES.note}</p>

          <H2 eyebrow="TO DECIDE">함께 정할 것</H2>
          <ul className="list-disc pl-5 space-y-1">
            {BW_TODO.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>

          <p className="mt-10 text-xs text-gray-400">
            거리는 힐리힐리 앱의 한라산 둘레길 지도 기준이에요. HillyHeally, 2026.12.18
          </p>
        </article>
      </main>
    </div>
  );
}
