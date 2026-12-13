import { PackageCheck } from "lucide-react";
import { adminList } from "@/lib/admin-rest";
import { STAMP_BRIEFS, prizeSurveySlug } from "@/lib/stamp-briefs";

export const dynamic = "force-dynamic";

type Row = {
  id: string;
  survey_slug: string;
  answers: Record<string, string | null>;
  submitted_at: string;
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleString("ko-KR", {
    timeZone: "Asia/Seoul",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatPhone(d: string | null): string {
  if (!d) return "-";
  return d.replace(/^(\d{3})(\d{3,4})(\d{4})$/, "$1-$2-$3");
}

/** 경품 신청 내역 — /e/[slug]/prize 에서 낸 것. 같은 번호로 여러 번 내면 마지막 것만 유효로 본다 */
export default async function PrizeClaimsPage() {
  const forms = Object.entries(STAMP_BRIEFS).flatMap(([slug, b]) =>
    b.prizeForm ? [{ slug, title: b.prizeForm.title, surveySlug: prizeSurveySlug(slug) }] : []
  );
  const { rows } = forms.length
    ? await adminList<Row>(
        `survey_responses?select=id,survey_slug,answers,submitted_at&survey_slug=in.(${forms
          .map((f) => f.surveySlug)
          .join(",")})&order=submitted_at.desc`,
        { from: 0, to: 999 }
      )
    : { rows: [] as Row[] };

  return (
    <main className="p-6 lg:p-10">
      <header className="mb-6">
        <h1 className="text-2xl lg:text-3xl font-bold text-white tracking-tight inline-flex items-center gap-2">
          <PackageCheck className="h-6 w-6 text-orange-300" />
          경품 신청
        </h1>
        <p className="text-sm text-gray-400 mt-1">행사 참가자가 낸 상품, 사이즈, 받을 곳이에요.</p>
      </header>

      {forms.length === 0 ? (
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-12 text-center text-sm text-gray-500">
          경품 신청을 받는 행사가 없어요.
        </div>
      ) : null}

      {forms.map((f) => {
        const seen = new Set<string>();
        const list = rows
          .filter((r) => r.survey_slug === f.surveySlug)
          .map((r) => {
            const key = r.answers.phone ?? r.id;
            const latest = !seen.has(key);
            seen.add(key);
            return { ...r, latest };
          });
        return (
          <section key={f.slug} className="mb-10">
            <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="text-lg font-bold text-white">{f.title}</h2>
              <span className="text-sm text-gray-400">{seen.size}명</span>
              <a
                href={`/e/${f.slug}/prize`}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-gray-300 underline underline-offset-4 hover:text-white"
              >
                신청 페이지 /e/{f.slug}/prize
              </a>
            </div>
            {list.length === 0 ? (
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-10 text-center text-sm text-gray-500">
                아직 신청이 없어요.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full text-sm min-w-[920px]">
                  <thead className="bg-white/[0.03] text-gray-400 text-xs">
                    <tr>
                      <th className="px-3 py-2.5 text-left">낸 때</th>
                      <th className="px-3 py-2.5 text-left">상품</th>
                      <th className="px-3 py-2.5 text-left">색</th>
                      <th className="px-3 py-2.5 text-left">사이즈</th>
                      <th className="px-3 py-2.5 text-left">받는 분</th>
                      <th className="px-3 py-2.5 text-left">휴대폰</th>
                      <th className="px-3 py-2.5 text-left">주소</th>
                      <th className="px-3 py-2.5 text-left">메모</th>
                    </tr>
                  </thead>
                  <tbody>
                    {list.map((r) => {
                      const a = r.answers;
                      return (
                        <tr key={r.id} className={`border-t border-white/5 ${r.latest ? "" : "opacity-40"}`}>
                          <td className="px-3 py-2.5 text-gray-400 text-xs tabular-nums whitespace-nowrap">
                            {formatDate(r.submitted_at)}
                            {r.latest ? null : <span className="ml-1.5">(이전 제출)</span>}
                          </td>
                          <td className="px-3 py-2.5 text-white">{a.item ?? "-"}</td>
                          <td className="px-3 py-2.5 text-white">{a.color ?? "-"}</td>
                          <td className="px-3 py-2.5 text-white font-semibold">{a.size ?? "-"}</td>
                          <td className="px-3 py-2.5 text-white">{a.name ?? "-"}</td>
                          <td className="px-3 py-2.5 text-gray-300 tabular-nums whitespace-nowrap">
                            {formatPhone(a.phone)}
                          </td>
                          <td className="px-3 py-2.5 text-gray-300">
                            {a.postal_code ? `(${a.postal_code}) ` : ""}
                            {a.address1} {a.address2 ?? ""}
                          </td>
                          <td className="px-3 py-2.5 text-gray-400">{a.note ?? ""}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        );
      })}
    </main>
  );
}
