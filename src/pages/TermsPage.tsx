import Seo from "../components/Seo";

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: "제1조 (목적)",
    body: [
      "이 약관은 경상남도교육감 후보 송영기 선거캠프(이하 “캠프”)가 운영하는 웹사이트 songssam.one(이하 “사이트”)의 이용과 관련하여 캠프와 이용자의 권리·의무 및 책임사항, 그 밖의 필요한 사항을 규정하는 것을 목적으로 합니다.",
    ],
  },
  {
    title: "제2조 (용어의 정의)",
    body: [
      "1. “사이트”란 캠프가 후보 소개, 정책공약, 도민제안, 지지선언 등 정보를 제공할 목적으로 운영하는 https://songssam.one 도메인의 웹사이트를 말합니다.",
      "2. “이용자”란 사이트에 접속하여 이 약관에 따라 사이트가 제공하는 정보를 이용하는 모든 자를 말합니다.",
      "3. “게시물”이란 이용자가 사이트에 게시하거나 외부 폼을 통해 제출한 글, 사진, 영상, 의견 등 일체의 정보를 말합니다.",
    ],
  },
  {
    title: "제3조 (약관의 효력 및 변경)",
    body: [
      "1. 이 약관은 사이트 화면에 게시함으로써 효력이 발생합니다.",
      "2. 캠프는 관련 법령을 위반하지 않는 범위에서 이 약관을 개정할 수 있으며, 약관을 개정할 경우에는 적용일자와 개정사유를 명시하여 사이트에 공지합니다.",
      "3. 개정된 약관은 공지한 시점부터 효력을 발생합니다.",
    ],
  },
  {
    title: "제4조 (서비스의 제공)",
    body: [
      "1. 캠프는 사이트를 통해 다음 각 호의 서비스를 제공합니다.",
      "  ① 후보자 소개 및 약력 정보",
      "  ② 정책공약 및 관련 자료",
      "  ③ 도민제안 및 지지선언 안내(외부 Google Forms 연결)",
      "  ④ 그 밖에 캠프가 정하는 정보의 제공",
      "2. 캠프는 사이트의 기획, 운영상 필요에 따라 서비스의 내용을 변경할 수 있으며, 변경 사항은 사이트에 공지합니다.",
    ],
  },
  {
    title: "제5조 (이용자의 의무)",
    body: [
      "이용자는 다음 행위를 하여서는 안 됩니다.",
      "  ① 타인의 정보를 도용하는 행위",
      "  ② 사이트에 게시된 정보를 무단으로 변경하거나 사이트의 정상적인 운영을 방해하는 행위",
      "  ③ 캠프 또는 제3자의 명예를 훼손하거나 권리를 침해하는 행위",
      "  ④ 「공직선거법」 등 관련 법령에 위반되는 행위",
    ],
  },
  {
    title: "제6조 (저작권의 귀속)",
    body: [
      "1. 사이트에 게시된 콘텐츠의 저작권은 캠프 또는 정당한 권리자에게 귀속됩니다.",
      "2. 이용자는 사이트에서 얻은 정보를 캠프의 사전 동의 없이 영리 목적으로 이용하거나 제3자에게 제공할 수 없습니다.",
      "3. 정책공약·후보 소개 등 공익 목적의 내용은 출처를 명확히 표기하는 조건으로 인용·공유할 수 있습니다.",
    ],
  },
  {
    title: "제7조 (책임의 한계)",
    body: [
      "1. 캠프는 천재지변, 통신장애, 외부 서비스 장애 등 불가항력 사유로 인하여 사이트를 제공할 수 없는 경우에는 책임이 면제됩니다.",
      "2. 사이트가 연결한 외부 사이트(Google Forms 등)에서 발생한 사항에 대하여 캠프는 별도의 책임을 지지 않습니다.",
      "3. 이용자가 사이트에 게시한 정보의 신뢰도, 정확성 등에 대한 책임은 해당 이용자에게 있습니다.",
    ],
  },
  {
    title: "제8조 (준거법 및 관할)",
    body: [
      "이 약관과 관련된 분쟁은 대한민국 법을 준거법으로 하며, 분쟁이 발생할 경우 민사소송법상의 관할 법원에서 해결합니다.",
    ],
  },
  {
    title: "부칙",
    body: ["이 약관은 2026년 5월 24일부터 시행합니다."],
  },
];

export default function TermsPage() {
  return (
    <>
      <Seo
        title="이용약관"
        description="참좋은교육감 송영기 사이트 이용약관"
        path="/terms"
      />
      <section className="mx-auto max-w-screen-md px-5 pt-24 pb-32 sm:px-6 sm:pt-32 lg:px-8">
        <p className="text-base font-bold text-cyan-brand">이용약관</p>
        <h1 className="mt-3 text-3xl leading-tight font-bold tracking-[-0.025em] text-navy-900 sm:text-5xl">
          songssam.one 이용약관
        </h1>
        <p className="mt-6 text-base text-navy-500">시행일: 2026년 5월 24일</p>

        <div className="mt-12 space-y-12">
          {SECTIONS.map((s) => (
            <section key={s.title}>
              <h2 className="text-xl leading-snug font-bold tracking-[-0.02em] text-navy-900 sm:text-2xl">
                {s.title}
              </h2>
              <div className="mt-4 space-y-3 text-base leading-[1.85] text-navy-700 sm:text-lg">
                {s.body.map((p, i) => (
                  <p key={i} className="whitespace-pre-line">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
