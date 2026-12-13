import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { STAMP_BRIEFS, prizeSurveySlug } from "@/lib/stamp-briefs";
import PrizeForm from "./PrizeForm";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const form = STAMP_BRIEFS[slug]?.prizeForm;
  if (!form) return { title: "힐리힐리", robots: { index: false, follow: false } };
  // 카톡 미리보기 — 상품 사진 4장을 가로로 이은 1200x630
  const image = { url: "/images/prizes/og-prize.jpg", width: 1200, height: 630, alt: "Cayl 장갑과 양말" };
  return {
    title: form.title,
    description: form.lead,
    robots: { index: false, follow: false },
    openGraph: {
      title: form.title,
      description: form.lead,
      url: `/e/${slug}/prize`,
      siteName: "Hilly Heally",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: form.title, description: form.lead, images: [image.url] },
  };
}

/** 경품 신청 — 로그인 없이 링크로 열어 상품, 사이즈, 받을 곳을 적어 낸다 */
export default async function PrizePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const form = STAMP_BRIEFS[slug]?.prizeForm;
  if (!form) notFound();

  return (
    <div
      className="min-h-screen bg-[#F4F4F5] text-gray-900"
      style={{ fontFamily: '"Pretendard Variable", Pretendard, -apple-system, sans-serif' }}
    >
      <main className="mx-auto max-w-xl px-4 py-8 sm:py-12">
        <article className="bg-white rounded-2xl border border-gray-200 px-5 py-7 sm:px-8 sm:py-9 leading-relaxed">
          <p className="text-xs font-bold tracking-[0.14em] text-[#DC2F55]">HILLY HEALLY</p>
          <h1 className="text-2xl font-extrabold mt-1">{form.title}</h1>
          <p className="mt-4 text-sm text-gray-600">{form.lead}</p>
          <PrizeForm surveySlug={prizeSurveySlug(slug)} items={form.items} />
        </article>
        <footer className="mt-6 text-center text-xs text-gray-400">힐리힐리 hillyheally.com</footer>
      </main>
    </div>
  );
}
