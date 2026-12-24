import fs from "fs";
import path from "path";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { parseSurvey } from "@/lib/survey-parser";
import { fetchSurveyStatus } from "@/lib/supabase";
import SurveyClient from "./survey-client";

const SURVEY_DIR = path.join(process.cwd(), "surveys");

/** 전용 공유 그림이 있는 설문 */
const OWN_OG_IMAGE = new Set(["jigi-house"]);

export async function generateStaticParams() {
  if (!fs.existsSync(SURVEY_DIR)) return [];
  return fs
    .readdirSync(SURVEY_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => ({ slug: f.replace(/\.md$/, "") }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const filePath = path.join(SURVEY_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return { title: "설문지" };
  const md = fs.readFileSync(filePath, "utf-8");
  const survey = parseSurvey(md);
  // 카톡·SNS 공유 미리보기 — 가로 1200×630 이미지 (로고만 쓰면 카톡에서 잘림, 2026-11-10)
  const title = survey.title.replace(/\n+/g, " · ");
  // 설명은 인사말("안녕하세요…")과 소제목·목록 줄을 건너뛴 첫 문장 (2026-12-24)
  const description =
    survey.intro
      ?.split("\n")
      .map((l) => l.trim())
      .find((l) => l && !/^안녕하세요/.test(l) && !/^(##|-|\|)/.test(l)) ?? "설문에 참여해 주세요";
  // 설문 전용 그림: public/images/og-survey-<slug>.png (1200×630) 을 넣고 OWN_OG_IMAGE 에 slug 를 적는다.
  // 서버 함수에선 public 폴더를 fs 로 못 볼 수 있어 목록으로 둔다.
  const imageUrl = OWN_OG_IMAGE.has(slug) ? `/images/og-survey-${slug}.png` : "/images/og-survey.png";
  const image = { url: imageUrl, width: 1200, height: 630 };
  return {
    title: `${title} | Hilly Heally`,
    description,
    openGraph: { title, description, images: [image], url: `/survey/${slug}`, siteName: "Hilly Heally" },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export const dynamic = "force-dynamic";

export default async function SurveyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const filePath = path.join(SURVEY_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) notFound();

  const md = fs.readFileSync(filePath, "utf-8");
  const survey = parseSurvey(md);
  const status = await fetchSurveyStatus(slug);

  if (status?.is_closed) {
    return <ClosedView title={survey.title} reason={status.closed_reason} />;
  }

  return <SurveyClient survey={survey} slug={slug} />;
}

function ClosedView({
  title,
  reason,
}: {
  title: string;
  reason: string | null;
}) {
  return (
    <div className="min-h-screen bg-[#F6F4EC] text-stone-800 flex flex-col">
      <header className="sticky top-0 z-50 bg-[#F6F4EC]/85 backdrop-blur-md border-b border-stone-200">
        <div className="container mx-auto px-4 h-16 flex items-center">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/home_logo.png"
              alt="Hillyheally"
              width={72}
              height={40}
              className="h-12 w-auto"
            />
          </Link>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="max-w-md text-center py-16">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-emerald-50 flex items-center justify-center">
            <CheckCircle2 className="h-8 w-8 text-emerald-700" />
          </div>
          <h1 className="text-2xl font-bold mb-3 whitespace-pre-line">
            {title}
          </h1>
          <p className="text-stone-700 text-base mb-2">
            모집이 마감되었습니다.
          </p>
          {reason ? (
            <p className="text-stone-500 text-sm mb-8">{reason}</p>
          ) : (
            <p className="text-stone-500 text-sm mb-8">
              관심 가져주셔서 감사합니다.
            </p>
          )}
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium border border-stone-300 text-stone-700 hover:border-emerald-600 hover:text-emerald-800 transition-colors"
          >
            홈으로 돌아가기
          </Link>
        </div>
      </main>
    </div>
  );
}
