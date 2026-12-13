"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, Loader2 } from "lucide-react";

import type { Question, Survey } from "@/lib/survey-parser";
import { submitSurveyResponse, type SurveyAnswers } from "@/lib/supabase";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type Props = {
  survey: Survey;
  slug: string;
};

export default function SurveyClient({ survey, slug }: Props) {
  const allQuestions = useMemo(
    () => survey.sections.flatMap((s) => s.questions),
    [survey],
  );

  const [answers, setAnswers] = useState<SurveyAnswers>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // [앞 답: …] 문항 — 앞 문항 답이 그 보기일 때만 보이고, 숨겨지면 답도 안 보낸다
  const isVisible = (q: Question) => {
    if (!q.showIf) return true;
    const v = answers[q.showIf.questionId];
    return Array.isArray(v) ? v.includes(q.showIf.value) : v === q.showIf.value;
  };
  const visibleQuestions = allQuestions.filter(isVisible);
  const visibleAnswers: SurveyAnswers = Object.fromEntries(
    visibleQuestions
      .map((q) => [q.id, answers[q.id] ?? null] as const)
      .filter(([, v]) => v !== null && v !== ""),
  );

  const answeredCount = Object.keys(visibleAnswers).length;
  const progress =
    visibleQuestions.length === 0
      ? 0
      : Math.round((answeredCount / visibleQuestions.length) * 100);

  // (필수) 를 쓰는 설문만 필수 * / (선택) 표시 — 안 쓰는 예전 설문은 그대로
  const marksRequired = allQuestions.some((q) => q.required);
  const missingIds = visibleQuestions
    .filter((q) => q.required && !(q.id in visibleAnswers))
    .map((q) => q.id);
  const [showMissing, setShowMissing] = useState(false);

  function setAnswer(id: string, value: string | number | string[] | null) {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  }

  async function onSubmit() {
    if (submitting) return;
    if (missingIds.length > 0) {
      setShowMissing(true);
      setError(`필수 질문 ${missingIds.length}개에 답해 주세요.`);
      document
        .getElementById(`q-${missingIds[0]}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await submitSurveyResponse({
        surveySlug: slug,
        answers: visibleAnswers,
        meta: {
          user_agent:
            typeof navigator !== "undefined" ? navigator.userAgent : null,
          locale: typeof navigator !== "undefined" ? navigator.language : null,
          answered_count: answeredCount,
          total_questions: visibleQuestions.length,
        },
      });
      setSubmitted(true);
      if (typeof window !== "undefined")
        window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      setError(e instanceof Error ? e.message : "제출 중 오류가 발생했습니다.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#08080f] text-gray-100">
      {/* Aurora background */}
      <div className="pointer-events-none fixed inset-0 -z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(251,146,60,0.10),transparent_65%)]" />
        <div className="absolute top-10 right-0 w-[500px] h-[400px] bg-[radial-gradient(ellipse_at_top_right,rgba(236,72,153,0.08),transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:72px_72px]" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#08080f]/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/home_logo.png"
              alt="Hillyheally"
              width={72}
              height={40}
              className="h-12 w-auto"
            />
          </Link>
          {!submitted && (
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-400 tabular-nums">
                {answeredCount}/{visibleQuestions.length}
              </span>
              <div className="w-24 sm:w-40 h-1.5 rounded-full bg-white/5 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-orange-400 to-pink-500 transition-[width] duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="relative z-10 container mx-auto px-4 py-12 lg:py-16 max-w-3xl">
        {submitted ? (
          <SubmittedView />
        ) : (
          <>
            <div className="mb-12 text-center">
              <h1 className="text-3xl lg:text-4xl font-bold mb-3 leading-tight whitespace-pre-line">
                <span className="bg-gradient-to-r from-orange-300 via-orange-400 to-pink-500 bg-clip-text text-transparent">
                  {survey.title}
                </span>
              </h1>
              {survey.intro ? (
                <IntroBlock intro={survey.intro} />
              ) : (
                <p className="text-sm text-gray-400">
                  자유롭게 생각나는대로 답해주세요. 어려운 질문엔 답을 안 써도
                  돼요.
                </p>
              )}
            </div>

            <div className="space-y-10">
              {survey.sections.map((section) => (
                <section
                  key={section.number}
                  className="rounded-2xl border border-white/10 bg-white/[0.045] backdrop-blur-sm p-6 lg:p-8"
                >
                  <h2 className="text-xl font-bold mb-7 flex items-baseline gap-2">
                    <span className="text-orange-400 tabular-nums text-base">
                      {section.number.padStart(2, "0")}
                    </span>
                    <span className="text-white">{section.title}</span>
                  </h2>

                  <div className="space-y-9">
                    {section.questions.filter(isVisible).map((q) => (
                      <QuestionField
                        key={q.id}
                        question={q}
                        value={answers[q.id] ?? null}
                        onChange={(v) => setAnswer(q.id, v)}
                        marksRequired={marksRequired}
                        missing={showMissing && missingIds.includes(q.id)}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-center gap-3">
              {error && (
                <p className="text-sm text-red-400 text-center" role="alert">
                  {error}
                </p>
              )}
              <button
                type="button"
                onClick={onSubmit}
                disabled={submitting || answeredCount === 0 || missingIds.length > 0}
                className={cn(
                  "inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full font-medium text-sm",
                  "bg-gradient-to-r from-orange-400 to-pink-500 text-white shadow-lg shadow-orange-500/20",
                  "transition-all hover:scale-[1.02] hover:shadow-orange-500/30",
                  "disabled:opacity-40 disabled:hover:scale-100 disabled:cursor-not-allowed",
                )}
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {submitting ? "제출 중…" : "응답 제출하기"}
              </button>
              {missingIds.length > 0 ? (
                <p className="text-xs text-gray-400">
                  <span className="text-red-500 font-bold">*</span> 필수 질문{" "}
                  {missingIds.length}개에 답하면 제출할 수 있어요
                </p>
              ) : (
                <p className="text-xs text-gray-400">
                  답변한 항목만 저장돼요 ({answeredCount}/{visibleQuestions.length})
                </p>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

function SubmittedView() {
  return (
    <div className="py-20 text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-orange-400/20 to-pink-500/20 border border-orange-400/30 mb-6">
        <CheckCircle2 className="h-8 w-8 text-orange-300" />
      </div>
      <h1 className="text-3xl lg:text-4xl font-bold mb-4">
        <span className="bg-gradient-to-r from-orange-300 via-orange-400 to-pink-500 bg-clip-text text-transparent">
          응답 감사합니다
        </span>
      </h1>
      <p className="text-gray-400 mb-10">
        소중한 피드백을 잘 받았습니다. 더 좋은 힐리힐리로 보답할게요.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium border border-white/10 hover:border-orange-400/40 hover:text-orange-300 transition-colors"
      >
        홈으로 돌아가기
      </Link>
    </div>
  );
}

/** 인트로 블록 — markdown 표 문법(| a | b |)을 만나면 <table> 로 렌더. 그 외는 텍스트. */
function IntroBlock({ intro }: { intro: string }) {
  const lines = intro.split("\n");
  const blocks: Array<
    { kind: "text"; content: string } | { kind: "table"; rows: string[][] }
  > = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const isTableRow = /^\s*\|.*\|\s*$/.test(line);
    if (isTableRow) {
      const rows: string[][] = [];
      while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) {
        const cells = lines[i]
          .trim()
          .slice(1, -1)
          .split("|")
          .map((c) => c.trim());
        // 헤더 구분자 라인(| --- | --- |)은 스킵
        if (!cells.every((c) => /^:?-{3,}:?$/.test(c))) rows.push(cells);
        i++;
      }
      if (rows.length > 0) blocks.push({ kind: "table", rows });
      continue;
    }
    // 연속된 non-table 라인 묶기
    const textLines: string[] = [];
    while (i < lines.length && !/^\s*\|.*\|\s*$/.test(lines[i])) {
      textLines.push(lines[i]);
      i++;
    }
    const content = textLines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
    if (content) blocks.push({ kind: "text", content });
  }

  return (
    <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.045] backdrop-blur-sm p-6 lg:p-8 text-left text-base text-gray-100 leading-[1.75] space-y-4">
      {blocks.map((b, idx) =>
        b.kind === "text" ? (
          <div key={idx} className="whitespace-pre-wrap">
            {b.content}
          </div>
        ) : (
          <div key={idx} className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead className="bg-white/[0.04] text-gray-300 text-xs">
                <tr>
                  {b.rows[0].map((h, ci) => (
                    <th
                      key={ci}
                      className="text-left px-3 py-2 font-semibold border-b border-white/10"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.slice(1).map((r, ri) => (
                  <tr key={ri} className="border-b border-white/5">
                    {r.map((c, ci) => (
                      <td
                        key={ci}
                        className="px-3 py-2 text-gray-200 tabular-nums"
                      >
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}
    </div>
  );
}

function QuestionField({
  question,
  value,
  onChange,
  marksRequired,
  missing,
}: {
  question: Question;
  value: string | number | string[] | null;
  onChange: (v: string | number | string[] | null) => void;
  marksRequired?: boolean;
  missing?: boolean;
}) {
  return (
    <div
      id={`q-${question.id}`}
      className={cn(missing && "rounded-xl ring-1 ring-red-500/60 bg-red-500/[0.04] p-3 -m-3")}
    >
      <label className="block text-[17px] font-semibold text-white leading-snug mb-3.5">
        {question.text}
        {marksRequired &&
          (question.required ? (
            <span className="ml-1 text-red-500 font-bold" aria-label="필수">
              *
            </span>
          ) : (
            <span className="ml-1.5 text-xs font-normal text-gray-400">(선택)</span>
          ))}
        {question.type === "choice" && question.multi && (
          <span className="ml-1.5 text-xs font-normal text-gray-400">(여러 개 선택 가능)</span>
        )}
      </label>
      {question.type === "scale" && (
        <ScaleField question={question} value={value} onChange={onChange} />
      )}
      {question.type === "choice" && (
        <ChoiceField question={question} value={value} onChange={onChange} />
      )}
      {question.type === "text" &&
        (question.long ? (
          <Textarea
            value={typeof value === "string" ? value : ""}
            onChange={(e) => onChange(e.target.value || null)}
            placeholder="자유롭게 적어주세요"
            rows={6}
            className="min-h-[168px] leading-relaxed bg-white/[0.07] border-white/20 text-base md:text-base text-white placeholder:text-gray-500 focus-visible:ring-orange-400/50"
          />
        ) : (
          <Input
            value={typeof value === "string" ? value : ""}
            inputMode={/전화번호/.test(question.text) ? "tel" : undefined}
            onChange={(e) => onChange(e.target.value || null)}
            className="bg-white/[0.07] border-white/20 text-base md:text-base text-white placeholder:text-gray-500 focus-visible:ring-orange-400/50"
          />
        ))}
    </div>
  );
}

function ScaleField({
  question,
  value,
  onChange,
}: {
  question: Extract<Question, { type: "scale" }>;
  value: string | number | string[] | null;
  onChange: (v: number | null) => void;
}) {
  const items = [];
  for (let i = question.min; i <= question.max; i++) items.push(i);
  const selected = typeof value === "number" ? value : null;

  // 점수마다 라벨이 있으면 라벨 버튼 (값은 그대로 숫자 — 결과 페이지 평균 유지)
  if (question.labels) {
    return (
      <div className="flex flex-col sm:flex-row gap-2">
        {question.labels.map((label, i) => {
          const n = question.min + i;
          const active = selected === n;
          return (
            <button
              key={n}
              type="button"
              onClick={() => onChange(active ? null : n)}
              className={cn(
                "sm:flex-1 min-h-11 px-3 py-2 rounded-lg text-[15px] font-medium transition-all border",
                active
                  ? "bg-gradient-to-r from-orange-400 to-pink-500 text-white border-transparent shadow-md shadow-orange-500/20"
                  : "bg-white/[0.07] border-white/20 text-gray-50 hover:border-orange-400/60 hover:bg-white/[0.1]",
              )}
            >
              {label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {items.map((n) => {
          const active = selected === n;
          return (
            <button
              key={n}
              type="button"
              onClick={() => onChange(active ? null : n)}
              className={cn(
                "min-w-[44px] h-11 px-3 rounded-lg text-[15px] font-medium tabular-nums transition-all",
                "border",
                active
                  ? "bg-gradient-to-r from-orange-400 to-pink-500 text-white border-transparent shadow-md shadow-orange-500/20"
                  : "bg-white/[0.07] border-white/20 text-gray-50 hover:border-orange-400/60 hover:bg-white/[0.1]",
              )}
            >
              {n}
            </button>
          );
        })}
      </div>
      {(question.minLabel || question.maxLabel) && (
        <div className="flex justify-between text-xs text-gray-400 mt-2 px-1">
          <span>{question.minLabel ?? ""}</span>
          <span>{question.maxLabel ?? ""}</span>
        </div>
      )}
    </div>
  );
}

function ChoiceField({
  question,
  value,
  onChange,
}: {
  question: Extract<Question, { type: "choice" }>;
  value: string | number | string[] | null;
  onChange: (v: string | string[] | null) => void;
}) {
  const picked = Array.isArray(value) ? value : typeof value === "string" ? [value] : [];
  const toggle = (opt: string, active: boolean) => {
    if (!question.multi) return onChange(active ? null : opt);
    // 여러 개 선택 — 보기 순서대로 저장, 다 빼면 미응답
    const next = question.options.filter((o) => (o === opt ? !active : picked.includes(o)));
    onChange(next.length ? next : null);
  };
  return (
    <div className="flex flex-wrap gap-2">
      {question.options.map((opt) => {
        const active = picked.includes(opt);
        return (
          <button
            key={opt}
            type="button"
            onClick={() => toggle(opt, active)}
            className={cn(
              "px-4 min-h-11 py-2 rounded-lg text-[15px] font-medium text-left transition-all border",
              active
                ? "bg-gradient-to-r from-orange-400 to-pink-500 text-white border-transparent shadow-md shadow-orange-500/20"
                : "bg-white/[0.07] border-white/20 text-gray-50 hover:border-orange-400/60 hover:bg-white/[0.1]",
            )}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}
