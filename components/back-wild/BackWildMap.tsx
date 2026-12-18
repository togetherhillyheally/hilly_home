"use client";

import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { applyKoreanLabels } from "@/lib/mapbox-locale";
import { FARM_BOX_SVG } from "@/components/admin/StampMap";
import { BW_ACCESS, BW_DAY_COLOR, BW_PLANS, BW_POINTS, type BwDay, type BwPlan } from "@/lib/back-wild";

const MAPBOX_STYLE = "mapbox://styles/mapbox/outdoors-v12";

export type BwSegment = { num: number; title: string; km: number; up: number; eleMin: number; eleMax: number; parts: [number, number][][] };

function colorOf(plan: BwPlan, num: number): string {
  for (const d of plan.days) if (d.segs.includes(num)) return d.color;
  return BW_DAY_COLOR.off;
}

function segData(segments: BwSegment[], plan: BwPlan): GeoJSON.FeatureCollection {
  return {
    type: "FeatureCollection",
    features: segments.map((s) => {
      const color = colorOf(plan, s.num);
      return {
        type: "Feature",
        properties: { num: s.num, label: `${s.num}구간 ${s.title} ${s.km}km`, color, active: color === BW_DAY_COLOR.off ? 0 : 1 },
        geometry: { type: "MultiLineString", coordinates: s.parts },
      };
    }),
  };
}

const pt = (id: string) => BW_POINTS.find((p) => p.id === id)!;
const shownIn = (plans: string[] | undefined, plan: BwPlan) => !plans || plans.includes(plan.id);

function accessData(plan: BwPlan): GeoJSON.FeatureCollection {
  return {
    type: "FeatureCollection",
    features: BW_ACCESS.filter((a) => shownIn(a.plans, plan)).map((a) => ({
      type: "Feature",
      properties: {},
      geometry: { type: "LineString", coordinates: [[pt(a.from).lng, pt(a.from).lat], [pt(a.to).lng, pt(a.to).lat]] },
    })),
  };
}

function markerEl(kind: string, label: string): HTMLDivElement {
  const el = document.createElement("div");
  if (kind === "box" || kind === "rare") {
    // 바깥 el 의 position 은 Mapbox 가 쓰므로 건드리지 않고, 별은 안쪽 상자에 붙인다
    const inner = document.createElement("div");
    inner.innerHTML = FARM_BOX_SVG(kind === "rare" ? 34 : 30);
    inner.style.cssText = "position:relative;cursor:pointer;line-height:0;filter:drop-shadow(0 1px 3px rgba(0,0,0,.35))";
    if (kind === "rare") {
      const star = document.createElement("span");
      star.textContent = "★";
      star.style.cssText = "position:absolute;top:-9px;right:-9px;font-size:15px;line-height:1;color:#F5B800;text-shadow:0 0 2px #000";
      inner.appendChild(star);
    }
    el.appendChild(inner);
    return el;
  }
  const dark = kind === "camp";
  el.textContent = label;
  el.style.cssText = `width:${dark ? 38 : 30}px;height:${dark ? 38 : 30}px;border-radius:50%;display:flex;align-items:center;justify-content:center;
    font-size:12px;font-weight:800;cursor:pointer;border:2px solid ${dark ? "#fff" : "#111"};box-shadow:0 1px 5px rgba(0,0,0,.4);
    background:${dark ? "#111827" : "#fff"};color:${dark ? "#fff" : "#111"}`;
  return el;
}

export default function BackWildMap({ segments }: { segments: BwSegment[] }) {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<{ plans?: string[]; m: mapboxgl.Marker }[]>([]);
  const [planId, setPlanId] = useState<BwPlan["id"]>("p2");
  const plan = BW_PLANS.find((p) => p.id === planId)!;
  const planRef = useRef(plan);
  planRef.current = plan;
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

  const fit = (segs: number[], animate = true, campIds: string[] = ["camp"]) => {
    const map = mapRef.current;
    if (!map) return;
    const b = new mapboxgl.LngLatBounds();
    segments.filter((s) => segs.includes(s.num)).forEach((s) => s.parts.forEach((p) => p.forEach((c) => b.extend(c))));
    for (const id of campIds) b.extend([pt(id).lng, pt(id).lat]);
    if (b.isEmpty()) return;
    map.fitBounds(b, { padding: 48, duration: animate ? 700 : 0 });
  };

  const fitDay = (d: BwDay) => {
    const day = plan.days.indexOf(d);
    const prevCamp = plan.days[day - 1]?.camp;
    fit(d.segs, true, [d.camp, prevCamp].filter((x): x is string => !!x));
  };

  useEffect(() => {
    if (!boxRef.current || !token) return;
    mapboxgl.accessToken = token;
    const map = new mapboxgl.Map({ container: boxRef.current, style: MAPBOX_STYLE, center: [126.53, 33.33], zoom: 10.5, attributionControl: false });
    mapRef.current = map;
    map.addControl(new mapboxgl.NavigationControl({ showCompass: false }), "top-right");
    map.addControl(new mapboxgl.AttributionControl({ compact: true }));
    map.scrollZoom.disable();
    map.on("load", () => {
      applyKoreanLabels(map);
      map.addSource("segs", { type: "geojson", data: segData(segments, planRef.current) });
      map.addSource("access", { type: "geojson", data: accessData(planRef.current) });
      map.addLayer({ id: "segs-casing", type: "line", source: "segs", layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": "#ffffff", "line-width": ["case", ["==", ["get", "active"], 1], 8, 4], "line-opacity": 0.9 } });
      map.addLayer({ id: "segs-line", type: "line", source: "segs", layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": ["get", "color"], "line-width": ["case", ["==", ["get", "active"], 1], 5, 2.5] } });
      map.addLayer({ id: "access-line", type: "line", source: "access", paint: { "line-color": "#111827", "line-width": 2.5, "line-dasharray": [2, 2] } });
      map.addLayer({ id: "segs-label", type: "symbol", source: "segs", filter: ["==", ["get", "active"], 1],
        layout: { "symbol-placement": "line-center", "text-field": ["get", "label"], "text-size": 12 },
        paint: { "text-color": "#111827", "text-halo-color": "#ffffff", "text-halo-width": 2 } });
      for (const p of BW_POINTS.filter((x) => x.kind !== "box" && x.kind !== "rare")) {
        const m = new mapboxgl.Marker({ element: markerEl(p.kind, p.label) })
          .setLngLat([p.lng, p.lat])
          .setPopup(new mapboxgl.Popup({ offset: 18, closeButton: false }).setHTML(`<b>${p.title}</b><br><span style="color:#6b7280">${p.sub}</span>`))
          .addTo(map);
        if (!shownIn(p.plans, planRef.current)) m.getElement().style.visibility = "hidden";
        markersRef.current.push({ plans: p.plans, m });
      }
      fit([1, 2, 3, 4, 5], false);
    });
    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current = [];
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [segments, token]);

  useEffect(() => {
    const map = mapRef.current;
    const src = map?.getSource("segs") as mapboxgl.GeoJSONSource | undefined;
    if (src) src.setData(segData(segments, plan));
    (map?.getSource("access") as mapboxgl.GeoJSONSource | undefined)?.setData(accessData(plan));
    for (const { plans, m } of markersRef.current) m.getElement().style.visibility = shownIn(plans, plan) ? "visible" : "hidden";
  }, [plan, segments]);

  return (
    <div className="rounded-xl overflow-hidden border border-gray-200">
      {BW_PLANS.length > 1 && (
      <div className="flex gap-2 p-3 bg-gray-50 border-b border-gray-200" role="group" aria-label="일정">
        {BW_PLANS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPlanId(p.id)}
            aria-pressed={p.id === planId}
            className={`flex-1 h-11 rounded-lg text-sm font-bold border transition-colors ${
              p.id === planId ? "bg-gray-900 text-white border-gray-900" : "bg-white text-gray-700 border-gray-200 hover:bg-gray-100"
            }`}
          >
            {p.name} <span className="font-normal opacity-80">약 {p.total}km</span>
          </button>
        ))}
      </div>
      )}
      {token ? (
        <div ref={boxRef} style={{ height: 460 }} />
      ) : (
        <div className="h-[200px] flex items-center justify-center text-sm text-gray-500">지도를 불러오지 못했어요</div>
      )}
      <ol className="divide-y divide-gray-100">
        {plan.days.map((d) => (
          <li key={d.date}>
            <button type="button" onClick={() => fitDay(d)} className="w-full text-left px-4 py-3 hover:bg-gray-50 flex gap-3">
              <span className="mt-1 h-3 w-3 shrink-0 rounded-full" style={{ background: d.color }} />
              <span>
                <span className="font-bold">{d.date}</span> <span className="font-semibold">{d.title}</span>
                <span className="block text-sm text-gray-500">약 {d.km}km, {d.pack}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
      <div className="px-4 py-2.5 text-xs text-gray-500 bg-gray-50 border-t border-gray-200 flex flex-wrap gap-x-4 gap-y-1.5">
        <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-full bg-gray-900" />야영장 (너른도 자리는 어림)</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-5 border-t-2 border-dashed border-gray-900" />야영장 오가는 길 (직선)</span>
        <span className="inline-flex items-center gap-1.5"><span className="w-5 h-[3px] rounded bg-gray-400" />이번에 걷지 않는 구간</span>
        <span className="w-full">날짜를 누르면 그날 코스로 지도가 옮겨 가요.</span>
      </div>
    </div>
  );
}
