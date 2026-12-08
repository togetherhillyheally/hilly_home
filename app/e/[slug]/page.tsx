import type { Metadata } from "next";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { adminList } from "@/lib/admin-rest";
import StampMap, { type StampPoint } from "@/components/admin/StampMap";
import { STAMP_BRIEFS, type StampBrief } from "@/lib/stamp-briefs";

export const dynamic = "force-dynamic";

/**
 * 행사 안내 공개 페이지 (2026-12-08) — 로그인 없이 링크로 공유한다.
 * 계획서 문서 순서와 글을 줄이지 않고 그대로 보여 준다(한 줄로 쭉, 접거나 칸으로 나누지 않음).
 * 내용은 lib/stamp-briefs.ts 에 등록된 것만(그 외 slug 는 404), 지도는 서버에서 그 지도 하나만 읽는다.
 * 지도가 시작 전 비공개(points_reveal = on_start)면 포인트 위치는 내려보내지 않는다.
 */

type Trail = {
  id: string;
  name: string;
  points_reveal: string | null;
  bounds: { minLat: number; maxLat: number; minLon: number; maxLon: number } | null;
  start_lat: number | null;
  start_lng: number | null;
  end_lat: number | null;
  end_lng: number | null;
};

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

/** 링크 미리보기 그림 — 실제 지도처럼 배점 색(10 세이지 ~ 50 크림슨, 미스터리 회색) 으로
 *  찍은 Mapbox 정적 지도 1200x630. 출발(초록 S), 도착(빨강 E) 는 큰 라벨 핀. */
async function ogMapUrl(brief: StampBrief): Promise<string | null> {
  if (!MAPBOX_TOKEN) return null;
  const { rows: trails } = await adminList<Trail>(
    `trails?select=id,name,points_reveal,bounds,start_lat,start_lng,end_lat,end_lng&id=eq.${brief.trailId}`
  );
  const trail = trails[0];
  if (!trail) return null;
  const hidden = trail.points_reveal === "on_start" && !brief.revealPoints;
  const { rows: points } = hidden
    ? { rows: [] as StampPoint[] }
    : await adminList<StampPoint>(
        `stamp_points?select=id,title,lng,lat,points,is_mystery&trail_id=eq.${trail.id}`
      );
  const f = (n: number) => n.toFixed(5);
  // TIER_COLOR / MYSTERY_COLOR 와 같은 색 (lib/stamp-pool.ts), # 떼고 소문자
  const tierColor = (points: number): string => {
    switch (points) {
      case 10: return "6b9e78";
      case 20: return "4c7fa4";
      case 30: return "d9a441";
      case 40: return "7e4d9e";
      case 50: return "ce2b37";
      default: return "e879f9"; // 미지정은 기존 푸시아 유지
    }
  };
  const MYSTERY_HEX = "6e6e7a";
  const pins = points
    .filter((p) => !p.title.startsWith("출발"))
    .map((p) => {
      if (p.is_mystery) return `pin-s+${MYSTERY_HEX}(${f(p.lng)},${f(p.lat)})`;
      return `pin-s+${tierColor(p.points ?? 0)}(${f(p.lng)},${f(p.lat)})`;
    });
  if (trail.start_lat != null && trail.start_lng != null) pins.push(`pin-l-s+22c55e(${f(trail.start_lng)},${f(trail.start_lat)})`);
  if (trail.end_lat != null && trail.end_lng != null) pins.push(`pin-l-e+dc2f55(${f(trail.end_lng)},${f(trail.end_lat)})`);
  if (pins.length === 0) return null;
  return `https://api.mapbox.com/styles/v1/mapbox/outdoors-v12/static/${pins.join(",")}/auto/600x315@2x?padding=48&access_token=${MAPBOX_TOKEN}`;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const brief = STAMP_BRIEFS[slug];
  if (!brief) return { title: "힐리힐리", robots: { index: false, follow: false } };
  const title = brief.title;
  const description = `${brief.lead.replace(/\*\*|__/g, "")} ${brief.facts
    .filter((x) => x.label === "집결")
    .map((x) => `집결 ${x.value.replace(/\*\*|__/g, "")}`)
    .join("")}`.trim();
  const image = await ogMapUrl(brief).catch(() => null);
  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: {
      title,
      description,
      url: `/e/${slug}`,
      siteName: "Hilly Heally",
      type: "website",
      images: image ? [{ url: image, width: 1200, height: 630, alt: `${title} 지도` }] : undefined,
    },
    twitter: { card: "summary_large_image", title, description, images: image ? [image] : undefined },
  };
}

const RED = "#DC2F55";

/** 글 안의 __밑줄__ · **굵게** · [링크](url) 만 꾸민다 */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|__[^_]+__|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**") && p.endsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
        if (p.startsWith("__") && p.endsWith("__"))
          return (
            <span key={i} className="underline underline-offset-4 decoration-2" style={{ textDecorationColor: RED }}>
              {p.slice(2, -2)}
            </span>
          );
        const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link)
          return (
            <a
              key={i}
              href={link[2]}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2 hover:opacity-80"
              style={{ color: RED, textDecorationColor: RED }}
            >
              {link[1]}
            </a>
          );
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-lg font-extrabold mt-10 mb-3 flex items-center gap-2">
      <span className="h-4 w-1 rounded-full" style={{ background: RED }} />
      {children}
    </h2>
  );
}

export default async function EventBriefPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const brief = STAMP_BRIEFS[slug];
  if (!brief) notFound();

  const { rows: trails } = await adminList<Trail>(
    `trails?select=id,name,points_reveal,bounds,start_lat,start_lng,end_lat,end_lng&id=eq.${brief.trailId}`
  );
  const trail = trails[0];
  if (!trail) notFound();

  const hidden = trail.points_reveal === "on_start" && !brief.revealPoints;
  const { rows: points } = hidden
    ? { rows: [] as StampPoint[] }
    : await adminList<StampPoint>(
        `stamp_points?select=id,title,lng,lat,sort_order,is_mystery&trail_id=eq.${trail.id}&order=sort_order.asc`
      );
  // 점수는 게임마다 새로 섞이므로 지도 배점은 보이지 않는다 — 제목의 "(N)" 도 뗀다
  const shown = points.map((p) => ({ ...p, title: p.title.replace(/\s*\(\s*-?\d+\s*\)\s*$/, "") }));
  const scoreCount = shown.filter((p) => !p.title.startsWith("출발")).length;

  const start = trail.start_lat != null && trail.start_lng != null ? { lat: trail.start_lat, lng: trail.start_lng } : null;
  const end = trail.end_lat != null && trail.end_lng != null ? { lat: trail.end_lat, lng: trail.end_lng } : null;

  return (
    <div
      className="min-h-screen bg-[#F4F4F5] text-gray-900"
      style={{ fontFamily: '"Pretendard Variable", Pretendard, -apple-system, sans-serif' }}
    >
      <main className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
        <article className="bg-white rounded-2xl border border-gray-200 px-5 py-7 sm:px-10 sm:py-10 leading-relaxed">
          <p className="text-xs font-bold tracking-[0.14em]" style={{ color: RED }}>
            HILLY HEALLY
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">{brief.title}</h1>
          <p className="mt-5">{brief.greeting}</p>
          <p className="mt-1">
            <Rich text={brief.lead} />
          </p>

          <table className="w-full mt-6 text-sm border-t border-gray-200">
            <tbody>
              {brief.facts.map((f) => (
                <tr key={f.label} className="border-b border-gray-100">
                  <th className="w-24 py-2.5 pr-3 text-left align-top font-semibold text-gray-500">{f.label}</th>
                  <td className="py-2.5">
                    <Rich text={f.value} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-6 rounded-xl overflow-hidden border border-gray-200">
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-gray-50 border-b border-gray-200">
              <span className="text-sm font-bold">{trail.name}</span>
              <span className="text-xs text-gray-500 text-right">
                {hidden
                  ? "포인트 위치는 게임을 시작하면 앱에서 보여요"
                  : `포인트 ${scoreCount}곳, 위치는 모두 같지만 포인트 점수는 사람마다 달라요`}
              </span>
            </div>
            <StampMap points={shown} bounds={trail.bounds ?? undefined} start={start} end={end} height={420} readOnly plainMarkers />
            <div className="px-4 py-2.5 text-xs text-gray-500 bg-gray-50 border-t border-gray-200">
              <div className="flex flex-wrap gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
                출발
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white border-2 border-[#fb923c]" />
                포인트
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: RED }} />
                도착
              </span>
              </div>
              <p className="mt-2 flex gap-2 leading-relaxed">
                <span className="shrink-0 h-4 w-4 rounded-full bg-[#6E6E7A] text-white text-[10px] font-black flex items-center justify-center">?</span>
                <span>
                  <b className="text-gray-700">미스터리 포인트</b>는 찍는 순간 점수가 정해져요. 10점, 20점, 30점 중 하나가 무작위로 나오고, 마이너스는 없어요.
                </span>
              </p>
            </div>
          </div>

          <h3 className="font-bold mt-8 mb-2">{brief.goalsTitle}</h3>
          <ol className="list-decimal pl-5 space-y-1">
            {brief.goals.map((g) => (
              <li key={g}>
                <Rich text={g} />
              </li>
            ))}
          </ol>

          <H2>{brief.timelineTitle}</H2>
          <p>
            <Rich text={brief.timelineLead} />
          </p>
          <ol className="mt-4">
            {brief.timeline.map((t, i) => {
              const prev = brief.timeline[i - 1]?.game;
              const next = brief.timeline[i + 1]?.game;
              return (
                <li
                  key={i}
                  className={`grid grid-cols-[68px_1fr] gap-3 py-2.5 px-3 border-l-[3px] ${
                    t.game ? "bg-[#DC2F55]/[0.07]" : "border-gray-200"
                  } ${t.game && !prev ? "rounded-tr-lg" : ""} ${t.game && !next ? "rounded-br-lg" : ""}`}
                  style={t.game ? { borderLeftColor: RED } : undefined}
                >
                  <span className={`font-bold tabular-nums ${t.game ? "text-gray-900" : "text-gray-500"}`}>{t.time}</span>
                  <div>
                    <div className="font-semibold">{t.title}</div>
                    <div className="text-sm text-gray-600">{t.detail}</div>
                  </div>
                </li>
              );
            })}
          </ol>

          <H2>{brief.rulesTitle}</H2>
          <p>
            <Rich text={brief.rulesLead} />
          </p>
          <ol className="mt-4 space-y-3">
            {brief.rules.map((r, i) => (
              <li key={i} className="flex gap-3">
                <span
                  className="shrink-0 mt-0.5 h-6 w-6 rounded-full text-white text-xs font-bold flex items-center justify-center"
                  style={{ background: RED }}
                >
                  {i + 1}
                </span>
                <span>
                  <Rich text={r} />
                </span>
              </li>
            ))}
          </ol>
          <p className="font-bold mt-5">{brief.rulesNote}</p>

          <H2>{brief.prepTitle}</H2>
          <h3 className="font-bold mb-2">{brief.prepDayTitle}</h3>
          <ul className="space-y-1.5">
            {brief.prepDay.map((d) => (
              <li key={d} className="flex gap-2.5">
                <span className="mt-[5px] h-4 w-4 shrink-0 rounded border border-gray-300" />
                <span>
                  <Rich text={d} />
                </span>
              </li>
            ))}
          </ul>
          <h3 className="font-bold mt-5 mb-2">{brief.gearTitle}</h3>
          <ul className="list-disc pl-5 space-y-1">
            {brief.gear.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>

          <H2>{brief.thanksTitle}</H2>
          <p>{brief.thanksLead}</p>
          <table className="w-full mt-4 text-sm border border-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-3 py-2 border-b border-gray-200 w-28">등수</th>
                <th className="text-left px-3 py-2 border-b border-gray-200">상품</th>
              </tr>
            </thead>
            <tbody>
              {brief.prizes.map((p) => (
                <tr key={p.rank} className="border-b border-gray-100 last:border-0">
                  <td className="px-3 py-2 font-semibold">{p.rank}</td>
                  <td className="px-3 py-2">{p.item}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <h3 className="font-bold mt-5 mb-2">{brief.forAllTitle}</h3>
          <ul className="list-disc pl-5 space-y-1">
            {brief.forAll.map((f) => (
              <li key={f}>
                <Rich text={f} />
              </li>
            ))}
          </ul>
        </article>

        <footer className="mt-6 text-center text-xs text-gray-400">힐리힐리 hillyheally.com</footer>
      </main>
    </div>
  );
}
