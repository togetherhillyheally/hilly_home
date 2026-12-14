import type { Survey } from "@/lib/survey-parser";

/**
 * 점수지도 행사 안내 (2026-12-08) — 지도 하나에 행사 계획서 하나.
 * 공개 페이지 /e/[slug] 에서 지도와 함께 보여 준다(로그인 없이 링크로 공유). 키는 주소에 쓰는 slug.
 * 글은 계획서 문서를 줄이지 않고 그대로 옮긴다. 글 안의 __밑줄__ 과 **굵게** 는 페이지에서 그대로 꾸민다.
 * 행사가 끝나면 지워도 된다. 관리자 지도 상세 머리줄의 "행사 안내" 버튼은 여기 있는 지도에만 뜬다.
 * 지도의 points_reveal 이 on_start(시작 전 비공개)면 공개 페이지에서도 포인트 위치를 숨긴다 — revealPoints 를 켠 행사만 예외.
 */

export type BriefTime = {
  time: string;
  title: string;
  detail: string;
  /** 게임 시간 구간 — 강조 */
  game?: boolean;
};

export type StampBrief = {
  /** trails.id */
  trailId: string;
  /** 지도가 시작 전 비공개여도 이 페이지에서는 포인트 위치를 보인다(앱 설정은 그대로) */
  revealPoints?: boolean;
  title: string;
  greeting: string;
  lead: string;
  facts: { label: string; value: string }[];
  goalsTitle: string;
  goals: string[];
  timelineTitle: string;
  timelineLead: string;
  timeline: BriefTime[];
  rulesTitle: string;
  rulesLead: string;
  rules: string[];
  rulesNote: string;
  prepTitle: string;
  prepDayTitle: string;
  prepDay: string[];
  gearTitle: string;
  gear: string[];
  thanksTitle: string;
  thanksLead: string;
  prizes: { rank: string; item: string }[];
  forAllTitle: string;
  forAll: string[];
  /** 경품 신청 페이지 /e/[slug]/prize — 있으면 열린다. 응답은 survey_responses 에 prizeSurveySlug(slug) 로 쌓인다 */
  prizeForm?: {
    title: string;
    lead: string;
    items: {
      id: string;
      label: string;
      note?: string;
      sizes: string[];
      /** 판매 페이지 — 신청 화면에서 "상품 자세히 보기" 로 연다 */
      url?: string;
      /** 색이 하나뿐인 상품의 사진 */
      image?: string;
      /** 색을 고르는 상품 — 사진을 같이 보여 준다 */
      colors?: { id: string; label: string; image: string }[];
    }[];
  };
};

/** 경품 신청이 survey_responses 에 쌓이는 survey_slug */
export function prizeSurveySlug(slug: string): string {
  return `prize-${slug}`;
}

/** survey_slug(prize-…) 로 경품 신청을 설문 모양으로 — 설문 응답 화면이 문항 파일 없이 그대로 보여 준다 */
export function prizeSurveyFor(surveySlug: string): Survey | null {
  if (!surveySlug.startsWith("prize-")) return null;
  const form = STAMP_BRIEFS[surveySlug.slice("prize-".length)]?.prizeForm;
  if (!form) return null;
  const colors = Array.from(new Set(form.items.flatMap((i) => (i.colors ?? []).map((c) => c.label))));
  const sizes = Array.from(new Set(form.items.flatMap((i) => i.sizes)));
  return {
    title: form.title,
    intro: form.lead,
    sections: [
      {
        number: "1",
        title: "상품",
        questions: [
          { id: "item", type: "choice", text: "상품", options: form.items.map((i) => i.label) },
          { id: "color", type: "choice", text: "색", options: colors },
          { id: "size", type: "choice", text: "사이즈", options: sizes },
        ],
      },
      {
        number: "2",
        title: "받을 곳",
        questions: [
          { id: "name", type: "text", text: "받는 분 이름" },
          { id: "phone", type: "text", text: "휴대폰 번호" },
          { id: "postal_code", type: "text", text: "우편번호" },
          { id: "address1", type: "text", text: "주소" },
          { id: "address2", type: "text", text: "동, 호수" },
          { id: "note", type: "text", text: "배송 메모" },
        ],
      },
    ],
  };
}

export const STAMP_BRIEFS: Record<string, StampBrief> = {
  "score-test-1213": {
    trailId: "db0c3af2-8e07-4b24-824d-b40bfdab4d70",
    revealPoints: true,
    title: "힐리힐리 [점수 따기] 테스트",
    greeting: "안녕하세요, 힐리힐리 박준섭입니다.",
    lead: "12월 13일(일) 중곡역에서 만나 아차산, 용마산, 망우산 일대에서 제가 개발한 프로그램 **[점수 따기]** 를 100분 동안 다함께 해볼려고합니다.",
    facts: [
      { label: "날짜", value: "2026-12-13(일)" },
      { label: "집결", value: "중곡역 09:30 (__중곡역 4번출구 주차장__)" },
      { label: "출발", value: "중곡역" },
      { label: "도착", value: "아차산 생태공원" },
      { label: "코스", value: "아차산, 용마산, 망우산 일대 (10km 안쪽, 각자 페이스)" },
      { label: "제한 시간", value: "100분" },
      { label: "인원", value: "10명 (조금 초과되어도 Ok!)" },
    ],
    goalsTitle: "이번에 확인할 것",
    goals: [
      "점수 따기가 실제 산에서 즐겁고 재미있게 돌아가는지 유효성이 있는지.",
      "산에서 트래커가 끊기지 않고 기록되는지 (게임은 폰 앱으로만, 트래커는 들고만 뜀)",
      "폰 앱의 거리, 점수, 위치 기록이 트래커 기록과 맞는지.",
    ],
    timelineTitle: "타임테이블",
    timelineLead: "__09:30 중곡역에 모여__ 10:00에 출발하고, 11:40에 아차산 생태공원에서 끝내요. 짐 보관은 운영진 차에 가능.",
    timeline: [
      { time: "09:10", title: "운영진 도착", detail: "트래커 켜서 신호 확인, 게임 방 만들기" },
      { time: "09:30", title: "중곡역 집결", detail: "트래커 받기, 앱 버전과 위치 권한 항상 허용 확인" },
      { time: "09:45", title: "규칙 설명", detail: "게임 방 들어가기, 몸풀기, 단체 사진" },
      { time: "10:00", title: "게임 시작", detail: "출발 포인트(중곡역) 찍고 출발", game: true },
      { time: "게임 중", title: "점수는 나만 보여요", detail: "다른 사람 점수와 등수는 도착해서 끝낼 때 공개", game: true },
      { time: "11:40", title: "제한 시간 끝", detail: "생태공원 도착, 끝내고 보기로 결과 확인, 늦으면 1분마다 10점씩 깎여요", game: true },
      { time: "11:50", title: "결과 발표", detail: "방장이 끝내기, 1, 2등, 트래커 회수, 따뜻한 물" },
      { time: "12:10", title: "뒤풀이", detail: "아차산 닭한마리 집" },
      { time: "13:10", title: "설문, 헤어지기", detail: "설문 한 번 부탁드려요" },
    ],
    rulesTitle: "점수 따기 규칙",
    rulesLead: "지도 위 포인트를 찾아가 찍어서 __점수를 가장 많이 모은 사람이 1등__이에요. 정해진 코스가 없어서 어디부터 갈지, 어디까지 갔다 올지 스스로 짜요.",
    rules: [
      "__출발 포인트(중곡역)를 먼저 찍고__ 출발해요.",
      "포인트 점수는 게임마다 새로 정해지고, 마이너스 점수는 없어요.",
      "같은 포인트도 사람마다 위치는 같지만 __점수가 달라요__.",
      "다른 사람 점수와 등수는 __게임 내내 가려져요__. 도착 지점에서 [끝내고 보기]를 누르면 바로 보여요.",
      "이 정도면 됐다 싶으면 __언제든 도착 포인트(아차산 생태공원)로 와서 [끝내고 보기]를 누르면 내 게임이 끝나요__. 제한 시간을 다 쓸 필요는 없고, 제한 시간 안에만 도착하면 돼요. 제한시간 넘기면 __1분마다 10점씩 깎여요__.",
      "다 모이면 방장이 끝내기를 눌러요. 가장 많이 모은 순서로 1, 2등이에요.",
    ],
    rulesNote: "뛰는 중에는 트래커는 베스트나 주머니에 넣어주세요.",
    prepTitle: "참가자 준비",
    prepDayTitle: "당일 앱 설치(12월 13일)",
    prepDay: ["힐리힐리 앱 설치와 가입", "__위치 권한 \"항상 허용\"__", "폰 배터리 완충"],
    gearTitle: "준비물",
    gear: ["트레일러닝화", "보온 겉옷과 장갑", "물"],
    thanksTitle: "테스트에 기꺼이 참가해주셔서 감사드립니다.",
    thanksLead: "1, 2등에게 상품을 드리고, 참가한 분 모두에게 식사와 이용권을 드려요.",
    prizes: [
      { rank: "1등", item: "Cayl Power Stretch Glove" },
      { rank: "2등", item: "Cayl Merino Blend Socks" },
    ],
    forAllTitle: "모두에게",
    forAll: [
      "동서트레일 반다나 1EA",
      "**뒤풀이 식사**: 아차산 닭한마리 한 끼",
      "**100MilerProject AI 훈련 코치 6개월 이용권** ([홈페이지](https://100milerproject.com)): 약 3만 원 상당, 지금은 베타이고 2027년부터 유료 전환 후 사용",
      "**출발 전과 도착 후**: 따뜻한 물이나 보이차",
    ],
    prizeForm: {
      title: "HILLY HEALLY x CLOUD9 점수 따기 경품 신청",
      lead: "오늘 함께해 주셔서 감사해요. 받을 상품과 사이즈를 고르고 받을 곳을 적어 주세요. 택배로 보내 드려요.",
      items: [
        {
          id: "glove",
          label: "Cayl Power Stretch Glove",
          url: "https://cayl.co.kr/product/merino-stretch-glove-black/3814/category/44/display/1/",
          note: "1등",
          sizes: ["S", "M", "L", "XL"],
          colors: [
            { id: "black", label: "블랙", image: "/images/prizes/cayl-glove-black.jpg" },
            { id: "brown", label: "브라운", image: "/images/prizes/cayl-glove-brown.jpg" },
          ],
        },
        {
          id: "socks",
          label: "Cayl Merino Blend Socks",
          url: "https://cayl.co.kr/product/merino-blend-socks-ivory/3811/category/44/display/1/",
          note: "2등",
          sizes: ["S", "M"],
          colors: [
            { id: "white", label: "화이트", image: "/images/prizes/cayl-socks-white.jpg" },
            { id: "gray", label: "그레이", image: "/images/prizes/cayl-socks-gray.jpg" },
          ],
        },
      ],
    },
  },
};

/** 관리자 지도 상세에서 — 이 지도의 행사 안내 주소(slug), 없으면 null */
export function briefSlugForTrail(trailId: string): string | null {
  for (const [slug, b] of Object.entries(STAMP_BRIEFS)) if (b.trailId === trailId) return slug;
  return null;
}
