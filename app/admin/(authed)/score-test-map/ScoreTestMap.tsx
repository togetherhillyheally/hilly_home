"use client";

/**
 * 점수따기 테스트지도 — 아차산·용마산·긴고랑길·중곡역 범위에서
 * 체크포인트를 찍고 10~50점 점수를 매긴다. 저장은 localStorage 하나.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { Download, Trash2, Upload, X } from "lucide-react";
import { applyKoreanLabels } from "@/lib/mapbox-locale";

const MAPBOX_STYLE = "mapbox://styles/mapbox/outdoors-v12";
const STORAGE_KEY = "score-test-map:v1";

// 아차산~용마산 능선과 긴고랑길·중곡역 사이가 다 잡히는 중심 좌표
const CENTER: [number, number] = [127.0945, 37.5565];
const DEFAULT_ZOOM = 13.6;

const SCORES = [10, 20, 30, 40, 50] as const;
type Score = (typeof SCORES)[number];

type Checkpoint = {
  id: string;
  lat: number;
  lng: number;
  score: Score;
  label: string;
  memo: string;
};

type Saved = { version: 1; updatedAt: string; checkpoints: Checkpoint[] };

function scoreColor(s: Score): { bg: string; ring: string; text: string } {
  switch (s) {
    case 10: return { bg: "#64748b", ring: "#0f172a", text: "#ffffff" };
    case 20: return { bg: "#0ea5e9", ring: "#082f49", text: "#ffffff" };
    case 30: return { bg: "#10b981", ring: "#064e3b", text: "#ffffff" };
    case 40: return { bg: "#f59e0b", ring: "#78350f", text: "#1c1917" };
    case 50: return { bg: "#ef4444", ring: "#7f1d1d", text: "#ffffff" };
  }
}

function makeMarkerEl(index: number, score: Score, selected: boolean) {
  const c = scoreColor(score);
  const el = document.createElement("div");
  el.style.cssText = `
    position: relative;
    width: 34px; height: 34px; border-radius: 50%;
    background: ${c.bg}; color: ${c.text};
    border: ${selected ? 3 : 2}px solid ${selected ? "#ffffff" : c.ring};
    box-shadow: 0 2px 8px rgba(0,0,0,.45);
    display: flex; align-items: center; justify-content: center;
    font: 800 12px/1 Pretendard, sans-serif;
    cursor: pointer; user-select: none;`;
  el.textContent = String(index);
  const badge = document.createElement("div");
  badge.style.cssText = `
    position: absolute; right: -8px; bottom: -6px;
    background: #ffffff; color: ${c.bg};
    border: 1.5px solid ${c.bg};
    border-radius: 999px; padding: 1px 5px;
    font: 800 10px/1 Pretendard, sans-serif; letter-spacing: -0.02em;`;
  badge.textContent = `${score}`;
  el.appendChild(badge);
  el.title = `CP${index} · ${score}점 — 끌어서 옮겨요, 눌러서 편집해요`;
  return el;
}

function nextId() {
  return `cp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

function loadSaved(): Checkpoint[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Saved;
    if (parsed?.version !== 1 || !Array.isArray(parsed.checkpoints)) return [];
    return parsed.checkpoints.filter(
      (c): c is Checkpoint =>
        typeof c?.id === "string" &&
        typeof c.lat === "number" && typeof c.lng === "number" &&
        (SCORES as readonly number[]).includes(c.score)
    );
  } catch {
    return [];
  }
}

function saveNow(list: Checkpoint[]) {
  if (typeof window === "undefined") return;
  const payload: Saved = { version: 1, updatedAt: new Date().toISOString(), checkpoints: list };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

export default function ScoreTestMap() {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<Record<string, mapboxgl.Marker>>({});

  const [checkpoints, setCheckpoints] = useState<Checkpoint[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [defaultScore, setDefaultScore] = useState<Score>(30);
  const [saveMsg, setSaveMsg] = useState<string>("");
  const [hydrated, setHydrated] = useState(false);

  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

  // 최신 state 를 클릭 핸들러에 전달
  const latest = useRef({ checkpoints, defaultScore });
  latest.current = { checkpoints, defaultScore };

  // 최초 한 번 로컬 저장을 읽는다
  useEffect(() => {
    setCheckpoints(loadSaved());
    setHydrated(true);
  }, []);

  // state 가 바뀔 때마다 저장
  useEffect(() => {
    if (!hydrated) return;
    saveNow(checkpoints);
    setSaveMsg(`저장됨 · ${new Date().toLocaleTimeString("ko-KR", { hour12: false })}`);
  }, [checkpoints, hydrated]);

  // 지도 생성은 한 번
  useEffect(() => {
    if (!boxRef.current || !token) return;
    mapboxgl.accessToken = token;
    const map = new mapboxgl.Map({
      container: boxRef.current,
      style: MAPBOX_STYLE,
      center: CENTER,
      zoom: DEFAULT_ZOOM,
      attributionControl: false,
    });
    mapRef.current = map;
    map.addControl(new mapboxgl.NavigationControl({ showCompass: false }), "top-right");
    map.addControl(new mapboxgl.ScaleControl({ unit: "metric" }), "bottom-left");
    map.getCanvas().style.cursor = "crosshair";
    map.on("load", () => applyKoreanLabels(map));
    map.on("click", (e) => {
      const { checkpoints, defaultScore } = latest.current;
      const n = checkpoints.length + 1;
      const cp: Checkpoint = {
        id: nextId(),
        lat: e.lngLat.lat,
        lng: e.lngLat.lng,
        score: defaultScore,
        label: `CP${n}`,
        memo: "",
      };
      setCheckpoints([...checkpoints, cp]);
      setSelectedId(cp.id);
    });
    return () => {
      Object.values(markersRef.current).forEach((m) => m.remove());
      markersRef.current = {};
      map.remove();
      mapRef.current = null;
    };
  }, [token]);

  // 마커 동기화
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    // 지워진 CP의 마커 제거
    const liveIds = new Set(checkpoints.map((c) => c.id));
    for (const id of Object.keys(markersRef.current)) {
      if (!liveIds.has(id)) {
        markersRef.current[id].remove();
        delete markersRef.current[id];
      }
    }
    checkpoints.forEach((c, i) => {
      const selected = selectedId === c.id;
      const el = makeMarkerEl(i + 1, c.score, selected);
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        setSelectedId(c.id);
      });
      const existing = markersRef.current[c.id];
      if (existing) existing.remove();
      const m = new mapboxgl.Marker({ element: el, draggable: true })
        .setLngLat([c.lng, c.lat])
        .addTo(map);
      m.on("dragend", () => {
        const ll = m.getLngLat();
        setCheckpoints((prev) =>
          prev.map((x) => (x.id === c.id ? { ...x, lat: ll.lat, lng: ll.lng } : x))
        );
      });
      markersRef.current[c.id] = m;
    });
  }, [checkpoints, selectedId]);

  const totals = useMemo(() => {
    const sum = checkpoints.reduce((a, b) => a + b.score, 0);
    const byScore = SCORES.map((s) => ({ s, n: checkpoints.filter((c) => c.score === s).length }));
    return { sum, byScore, count: checkpoints.length };
  }, [checkpoints]);

  const selected = checkpoints.find((c) => c.id === selectedId) ?? null;

  const updateSelected = (patch: Partial<Checkpoint>) => {
    if (!selected) return;
    setCheckpoints((prev) => prev.map((c) => (c.id === selected.id ? { ...c, ...patch } : c)));
  };

  const removeSelected = () => {
    if (!selected) return;
    setCheckpoints((prev) => prev.filter((c) => c.id !== selected.id));
    setSelectedId(null);
  };

  const focusOn = (c: Checkpoint) => {
    setSelectedId(c.id);
    mapRef.current?.flyTo({ center: [c.lng, c.lat], zoom: Math.max(mapRef.current.getZoom(), 15), speed: 1.2 });
  };

  const exportJson = () => {
    const payload: Saved = { version: 1, updatedAt: new Date().toISOString(), checkpoints };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `score-test-map-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJson = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Saved;
      if (parsed?.version !== 1 || !Array.isArray(parsed.checkpoints)) throw new Error();
      const clean = parsed.checkpoints.filter(
        (c): c is Checkpoint =>
          typeof c?.id === "string" &&
          typeof c.lat === "number" && typeof c.lng === "number" &&
          (SCORES as readonly number[]).includes(c.score)
      );
      setCheckpoints(clean);
      setSelectedId(null);
    } catch {
      alert("파일을 읽지 못했어요. 이 화면에서 내보낸 JSON 파일이 맞는지 확인해 주세요.");
    }
  };

  const clearAll = () => {
    if (checkpoints.length === 0) return;
    if (!confirm(`체크포인트 ${checkpoints.length}개를 전부 지울까요? 이 브라우저 저장에서도 지워져요.`)) return;
    setCheckpoints([]);
    setSelectedId(null);
  };

  if (!token) {
    return (
      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6 text-center text-sm text-gray-500">
        Mapbox 토큰이 설정되지 않았어요. (NEXT_PUBLIC_MAPBOX_TOKEN)
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* 상단 바 */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex items-center gap-1.5 text-[11px] text-gray-400">
          <span>새 체크포인트 점수</span>
          <div className="inline-flex rounded-md border border-white/10 bg-white/[0.03] p-0.5">
            {SCORES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setDefaultScore(s)}
                className={`h-7 min-w-[36px] rounded px-2 text-[11px] font-bold transition-colors ${
                  defaultScore === s ? "text-white" : "text-gray-400 hover:text-white"
                }`}
                style={defaultScore === s ? { background: scoreColor(s).bg } : undefined}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1" />

        <div className="text-[11px] text-gray-400 tabular-nums">
          체크포인트 <b className="text-white">{totals.count}</b>개 · 총점{" "}
          <b className="text-white">{totals.sum}</b>점
        </div>

        <label className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border border-white/10 bg-white/[0.03] text-xs text-gray-200 hover:bg-white/[0.06] cursor-pointer">
          <Upload className="h-3.5 w-3.5" />
          가져오기
          <input
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) importJson(f);
              e.currentTarget.value = "";
            }}
          />
        </label>
        <button
          type="button"
          onClick={exportJson}
          disabled={checkpoints.length === 0}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border border-white/10 bg-white/[0.03] text-xs text-gray-200 hover:bg-white/[0.06] disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Download className="h-3.5 w-3.5" />
          JSON 내보내기
        </button>
        <button
          type="button"
          onClick={clearAll}
          disabled={checkpoints.length === 0}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border border-red-500/30 bg-red-500/10 text-xs text-red-200 hover:bg-red-500/20 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Trash2 className="h-3.5 w-3.5" />
          전부 지우기
        </button>
      </div>

      {/* 본체: 지도 + 사이드 */}
      <div className="grid gap-3 lg:grid-cols-[1fr_320px]">
        <div
          ref={boxRef}
          className="rounded-xl overflow-hidden border border-white/10 bg-black"
          style={{ height: "72vh", minHeight: 520 }}
        />

        <aside className="space-y-3">
          {/* 선택된 체크포인트 편집 */}
          {selected ? (
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3 space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-[11px] text-gray-400">
                  체크포인트 편집 · {selected.lat.toFixed(5)}, {selected.lng.toFixed(5)}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="text-gray-400 hover:text-white"
                  aria-label="닫기"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <label className="block">
                <div className="text-[11px] text-gray-400 mb-1">이름</div>
                <input
                  value={selected.label}
                  onChange={(e) => updateSelected({ label: e.target.value })}
                  className="w-full h-8 rounded-md bg-white/[0.04] border border-white/10 px-2 text-sm text-white focus:outline-none focus:border-orange-400/60"
                />
              </label>

              <div>
                <div className="text-[11px] text-gray-400 mb-1">점수</div>
                <div className="inline-flex rounded-md border border-white/10 bg-white/[0.03] p-0.5">
                  {SCORES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => updateSelected({ score: s })}
                      className={`h-8 min-w-[40px] rounded px-2 text-xs font-bold transition-colors ${
                        selected.score === s ? "text-white" : "text-gray-400 hover:text-white"
                      }`}
                      style={selected.score === s ? { background: scoreColor(s).bg } : undefined}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <label className="block">
                <div className="text-[11px] text-gray-400 mb-1">메모</div>
                <textarea
                  value={selected.memo}
                  onChange={(e) => updateSelected({ memo: e.target.value })}
                  rows={2}
                  className="w-full rounded-md bg-white/[0.04] border border-white/10 px-2 py-1.5 text-sm text-white focus:outline-none focus:border-orange-400/60 resize-none"
                  placeholder="예: 아차산 정상 돌탑 옆, 조망 좋음"
                />
              </label>

              <button
                type="button"
                onClick={removeSelected}
                className="w-full inline-flex items-center justify-center gap-1.5 h-8 rounded-md border border-red-500/30 bg-red-500/10 text-xs text-red-200 hover:bg-red-500/20"
              >
                <Trash2 className="h-3.5 w-3.5" /> 이 체크포인트 삭제
              </button>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-white/10 bg-white/[0.02] p-4 text-xs text-gray-400 leading-relaxed">
              지도를 누르면 새 체크포인트가 생겨요.
              <br />
              마커를 눌러 편집하고, 끌어서 옮길 수 있어요.
            </div>
          )}

          {/* 체크포인트 목록 */}
          <div className="rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden">
            <div className="px-3 py-2 border-b border-white/5 text-[11px] text-gray-400 flex items-center justify-between">
              <span>목록 · {totals.count}개</span>
              <span className="tabular-nums">{saveMsg}</span>
            </div>
            {checkpoints.length === 0 ? (
              <div className="px-3 py-6 text-center text-xs text-gray-500">
                아직 체크포인트가 없어요.
              </div>
            ) : (
              <ul className="max-h-[42vh] overflow-y-auto divide-y divide-white/5">
                {checkpoints.map((c, i) => {
                  const col = scoreColor(c.score);
                  const active = c.id === selectedId;
                  return (
                    <li key={c.id}>
                      <button
                        type="button"
                        onClick={() => focusOn(c)}
                        className={`w-full flex items-center gap-2 px-2.5 py-2 text-left transition-colors ${
                          active ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"
                        }`}
                      >
                        <span
                          className="h-6 w-6 shrink-0 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                          style={{ background: col.bg }}
                        >
                          {i + 1}
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-sm text-white truncate">{c.label}</span>
                          {c.memo ? (
                            <span className="block text-[10px] text-gray-500 truncate">{c.memo}</span>
                          ) : null}
                        </span>
                        <span
                          className="text-[11px] font-bold tabular-nums shrink-0"
                          style={{ color: col.bg }}
                        >
                          {c.score}점
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* 점수별 합계 */}
          {totals.count > 0 ? (
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3 text-[11px] text-gray-300">
              <div className="mb-2 text-gray-400">점수별 개수</div>
              <div className="flex flex-wrap gap-1.5">
                {totals.byScore.map(({ s, n }) => (
                  <span
                    key={s}
                    className="inline-flex items-center gap-1 h-6 px-2 rounded-md text-[11px] font-semibold"
                    style={{ background: `${scoreColor(s).bg}22`, color: scoreColor(s).bg }}
                  >
                    {s}점 · {n}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
