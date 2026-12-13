"use client";

import { useRef, useState } from "react";
import { CheckCircle2, Loader2, Search, X } from "lucide-react";
import { submitSurveyResponse } from "@/lib/supabase";
import { isValidKoreanMobile, normalizePhone } from "@/lib/phone";

const RED = "#DC2F55";

/** 다음(카카오) 우편번호 서비스 — 키 없이 쓰는 주소 찾기 */
const POSTCODE_SRC = "https://t1.kakaocdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js";
type PostcodeResult = { zonecode: string; roadAddress: string; address: string; buildingName: string };
type DaumPostcode = new (opts: {
  oncomplete: (d: PostcodeResult) => void;
  width: string;
  height: string;
}) => { embed: (el: HTMLElement) => void };
function daumPostcode(): DaumPostcode | undefined {
  const w = window as unknown as { kakao?: { Postcode?: DaumPostcode }; daum?: { Postcode?: DaumPostcode } };
  return w.kakao?.Postcode ?? w.daum?.Postcode;
}
function loadPostcode(): Promise<DaumPostcode> {
  return new Promise((resolve, reject) => {
    const ready = daumPostcode();
    if (ready) return resolve(ready);
    const el = document.createElement("script");
    el.src = POSTCODE_SRC;
    el.onload = () => {
      const P = daumPostcode();
      if (P) resolve(P);
      else reject(new Error("postcode"));
    };
    el.onerror = () => reject(new Error("postcode"));
    document.head.appendChild(el);
  });
}

type Item = {
  id: string;
  label: string;
  note?: string;
  sizes: string[];
  url?: string;
  image?: string;
  colors?: { id: string; label: string; image: string }[];
};

const inputCls =
  "w-full h-11 px-3 rounded-lg border border-gray-300 bg-white text-[15px] placeholder:text-gray-400 focus:outline-none focus:border-gray-900";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-semibold mb-1.5">{label}</label>
      {children}
    </div>
  );
}

export default function PrizeForm({ surveySlug, items }: { surveySlug: string; items: Item[] }) {
  const [itemId, setItemId] = useState<string | null>(null);
  const [size, setSize] = useState<string | null>(null);
  const [colorId, setColorId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [postal, setPostal] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  const [note, setNote] = useState("");
  const [finding, setFinding] = useState(false);
  const [findFailed, setFindFailed] = useState(false);
  const findBox = useRef<HTMLDivElement | null>(null);
  const address2Ref = useRef<HTMLInputElement | null>(null);

  const openFind = async () => {
    setFinding(true);
    try {
      const Postcode = await loadPostcode();
      if (!findBox.current) return;
      findBox.current.innerHTML = "";
      new Postcode({
        width: "100%",
        height: "100%",
        oncomplete: (d) => {
          const road = d.roadAddress || d.address;
          setPostal(d.zonecode);
          setAddress1(d.buildingName ? `${road} (${d.buildingName})` : road);
          setFinding(false);
          setTimeout(() => address2Ref.current?.focus(), 50);
        },
      }).embed(findBox.current);
    } catch {
      // 스크립트를 못 불러오면 직접 적게 한다
      setFinding(false);
      setFindFailed(true);
    }
  };
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const item = items.find((x) => x.id === itemId) ?? null;
  const color = item?.colors?.find((c) => c.id === colorId) ?? null;

  // 빠진 칸이 있으면 그 안내를, 다 찼으면 null — 버튼은 null 일 때만 눌린다
  const missing = ((): string | null => {
    if (!item) return "받을 상품을 골라 주세요.";
    if (item.colors?.length && !color) return "색을 골라 주세요.";
    if (item.sizes.length > 0 && !size) return "사이즈를 골라 주세요.";
    if (!name.trim()) return "받는 분 이름을 적어 주세요.";
    if (!isValidKoreanMobile(normalizePhone(phone))) return "휴대폰 번호를 적어 주세요.";
    if (!postal.trim() || !address1.trim()) return "주소 찾기로 주소를 골라 주세요.";
    if (!address2.trim()) return "동, 호수를 적어 주세요.";
    if (!agree) return "개인정보 수집에 동의해 주세요.";
    return null;
  })();

  const submit = async () => {
    const digits = normalizePhone(phone);
    if (missing) return setError(missing);
    if (!item) return;
    setError(null);
    setSending(true);
    try {
      await submitSurveyResponse({
        surveySlug,
        answers: {
          item_id: item.id,
          item: item.label,
          color: color?.label ?? null,
          size,
          name: name.trim(),
          phone: digits,
          postal_code: postal.trim(),
          address1: address1.trim(),
          address2: address2.trim(),
          note: note.trim() || null,
        },
      });
      setDone(true);
    } catch {
      setError("제출하지 못했어요. 잠시 뒤에 다시 눌러 주세요.");
    } finally {
      setSending(false);
    }
  };

  if (done) {
    return (
      <div className="mt-8 rounded-xl border border-gray-200 bg-gray-50 px-5 py-8 text-center">
        <CheckCircle2 className="h-9 w-9 mx-auto" style={{ color: RED }} />
        <p className="mt-3 font-bold">신청을 받았어요</p>
        <p className="mt-1 text-sm text-gray-600">
          {[item?.label, color?.label, size].filter(Boolean).join(" ")} 를 적어 주신 주소로 보내 드릴게요.
        </p>
        <p className="mt-3 text-xs text-gray-500">잘못 적었다면 다시 제출해 주세요. 마지막에 낸 내용으로 보내요.</p>
      </div>
    );
  }

  return (
    <div className="mt-7 space-y-5">
      <Field label="받을 상품">
        <div className="space-y-2">
          {items.map((x) => {
            const on = x.id === itemId;
            return (
              <button
                key={x.id}
                type="button"
                onClick={() => {
                  setItemId(x.id);
                  setSize(null);
                  setColorId(null);
                }}
                className="w-full flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-colors"
                style={{ borderColor: on ? RED : "#D1D5DB", background: on ? "#FDF2F5" : "#fff" }}
              >
                <span className="font-semibold text-[15px]">{x.label}</span>
                {x.note ? <span className="text-xs text-gray-500 shrink-0">{x.note}</span> : null}
              </button>
            );
          })}
        </div>
      </Field>

      {item?.image && !item.colors?.length ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.image}
          alt={item.label}
          className="w-full max-w-[280px] mx-auto aspect-square object-cover rounded-xl border border-gray-200"
        />
      ) : null}

      {item?.colors?.length ? (
        <Field label="색">
          <div className="grid grid-cols-2 gap-3">
            {item.colors.map((c) => {
              const on = c.id === colorId;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setColorId(c.id)}
                  className="rounded-xl border-2 overflow-hidden text-left transition-colors bg-white"
                  style={{ borderColor: on ? RED : "#E5E7EB" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.image} alt={`${item.label} ${c.label}`} className="w-full aspect-square object-cover" />
                  <div
                    className="px-3 py-2 text-sm font-semibold text-center"
                    style={{ background: on ? RED : "#F9FAFB", color: on ? "#fff" : "#111827" }}
                  >
                    {c.label}
                  </div>
                </button>
              );
            })}
          </div>
        </Field>
      ) : null}

      {item?.url ? (
        <a
          href={item.url}
          target="_blank"
          rel="noreferrer"
          className="inline-block -mt-2 text-sm font-semibold underline underline-offset-4"
          style={{ color: RED }}
        >
          Cayl 에서 상품 자세히 보기
        </a>
      ) : null}

      {item && item.sizes.length > 0 ? (
        <Field label="사이즈">
          <div className="flex flex-wrap gap-2">
            {item.sizes.map((s) => {
              const on = s === size;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className="h-11 min-w-[56px] px-4 rounded-lg border text-[15px] font-semibold transition-colors"
                  style={{
                    borderColor: on ? RED : "#D1D5DB",
                    background: on ? RED : "#fff",
                    color: on ? "#fff" : "#111827",
                  }}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </Field>
      ) : null}

      <Field label="받는 분 이름">
        <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
      </Field>

      <Field label="휴대폰 번호">
        <input
          className={inputCls}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          inputMode="tel"
          autoComplete="tel"
          placeholder="010-0000-0000"
        />
      </Field>

      <Field label="주소">
        <div className="space-y-2">
          <div className="flex gap-2">
            <input
              className={inputCls}
              value={postal}
              onChange={(e) => setPostal(e.target.value)}
              readOnly={!findFailed}
              onClick={findFailed ? undefined : openFind}
              inputMode="numeric"
              autoComplete="postal-code"
              placeholder="우편번호"
            />
            <button
              type="button"
              onClick={openFind}
              className="shrink-0 h-11 px-4 rounded-lg bg-gray-900 text-white text-sm font-semibold inline-flex items-center gap-1.5"
            >
              <Search className="h-4 w-4" />
              주소 찾기
            </button>
          </div>
          {/* 닫혀 있어도 그려 둔다 — 스크립트가 이미 있으면 열자마자 여기에 붙인다 */}
          <div className={`rounded-lg border border-gray-300 overflow-hidden ${finding ? "" : "hidden"}`}>
              <div className="flex items-center justify-between px-3 h-9 bg-gray-50 border-b border-gray-200 text-xs text-gray-600">
                <span>도로명, 건물명, 지번으로 찾아요</span>
                <button type="button" onClick={() => setFinding(false)} aria-label="닫기">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div ref={findBox} style={{ height: 420 }} />
          </div>
          <input
            className={inputCls}
            value={address1}
            onChange={(e) => setAddress1(e.target.value)}
            readOnly={!findFailed}
            onClick={findFailed ? undefined : openFind}
            autoComplete="address-line1"
            placeholder={findFailed ? "도로명 주소" : "주소 찾기를 눌러 주세요"}
          />
          <input
            ref={address2Ref}
            className={inputCls}
            value={address2}
            onChange={(e) => setAddress2(e.target.value)}
            autoComplete="address-line2"
            placeholder="동, 호수 (없으면 '없음')"
          />
          {findFailed ? (
            <p className="text-xs text-gray-500">주소 찾기를 불러오지 못했어요. 주소를 직접 적어 주세요.</p>
          ) : null}
        </div>
      </Field>

      <Field label="배송 메모 (선택)">
        <input
          className={inputCls}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="예: 문 앞에 놓아 주세요"
        />
      </Field>

      <label className="flex items-start gap-2.5 text-sm text-gray-700 cursor-pointer">
        <input
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
          className="mt-0.5 h-4 w-4"
          style={{ accentColor: RED }}
        />
        <span>
          경품을 보내는 데 쓰도록 이름, 휴대폰 번호, 주소를 수집하는 데 동의해요. 배송이 끝나면 지워요.
        </span>
      </label>

      {error ? (
        <p className="text-sm font-semibold" style={{ color: RED }}>{error}</p>
      ) : missing ? (
        <p className="text-sm text-gray-500">{missing}</p>
      ) : null}

      <button
        type="button"
        onClick={submit}
        disabled={sending || !!missing}
        className="w-full h-12 rounded-lg text-white font-bold inline-flex items-center justify-center gap-2 disabled:cursor-not-allowed"
        style={{ background: missing ? "#D1D5DB" : RED, opacity: sending ? 0.6 : 1 }}
      >
        {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        제출하기
      </button>
    </div>
  );
}
