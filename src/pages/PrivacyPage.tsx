import Seo from "../components/Seo";

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: "1. 개인정보의 수집 항목과 방법",
    body: [
      "경상남도교육감 후보 송영기 선거캠프(이하 “캠프”)가 운영하는 웹사이트 songssam.one(이하 “사이트”)은 별도의 회원가입 절차를 두고 있지 않으며, 사이트 내에서 이용자의 개인정보를 직접 수집하지 않습니다.",
      "도민제안·지지선언 등 이용자의 참여를 받는 기능은 외부 서비스인 Google Forms를 통해 운영되며, 해당 폼에서 수집되는 정보의 항목·이용 목적·보유 기간은 각 Google Forms 화면 내 별도 안내를 따릅니다.",
      "사이트 접속 시 일반적인 웹 운영을 위해 IP 주소, 브라우저 종류, 접속 시간 등 비식별 접속 로그가 호스팅 서비스(Cloudflare Pages)에 의해 자동으로 기록될 수 있습니다.",
    ],
  },
  {
    title: "2. 개인정보의 이용 목적",
    body: [
      "캠프는 다음의 목적을 위해 외부 폼을 통해 수집된 정보를 이용합니다.",
      "  ① 도민제안 내용의 검토 및 정책 반영",
      "  ② 지지선언 의사의 확인 및 캠페인 자료로의 활용",
      "  ③ 본인 확인 및 회신이 필요한 경우의 연락",
      "  ④ 「공직선거법」 등 관련 법령에 따른 통계 및 보고",
    ],
  },
  {
    title: "3. 개인정보의 보유 및 파기",
    body: [
      "외부 폼을 통해 수집된 개인정보는 수집 목적이 달성되거나 본 선거가 종료된 후 「공직선거법」 등 관련 법령이 정한 기간이 경과한 시점에 지체 없이 파기합니다.",
      "전자적 파일 형태의 정보는 복구할 수 없는 방법으로 영구 삭제하며, 종이 문서 형태의 정보는 분쇄 또는 소각하여 파기합니다.",
    ],
  },
  {
    title: "4. 개인정보의 제3자 제공",
    body: [
      "캠프는 이용자의 개인정보를 본 방침에 명시한 목적 범위 외에 제3자에게 제공하지 않습니다. 다만, 다음의 경우에는 예외로 합니다.",
      "  ① 이용자가 사전에 동의한 경우",
      "  ② 법령의 규정에 의하거나 수사 목적으로 법령에 정한 절차와 방법에 따라 수사기관의 요구가 있는 경우",
    ],
  },
  {
    title: "5. 이용자의 권리",
    body: [
      "이용자는 본인의 개인정보에 대한 열람·정정·삭제 및 처리 정지를 언제든지 요구할 수 있습니다.",
      "외부 폼을 통해 제출한 정보의 열람 또는 삭제는 아래 개인정보관리책임자에게 연락하여 요청해 주십시오.",
    ],
  },
  {
    title: "6. 쿠키와 분석 도구",
    body: [
      "사이트는 별도의 광고용 추적 쿠키를 사용하지 않습니다. 향후 방문자 통계 등을 위해 분석 도구를 도입하는 경우, 본 방침을 갱신하여 사전에 공지합니다.",
    ],
  },
  {
    title: "7. 개인정보 보호책임자",
    body: [
      "캠프는 이용자의 개인정보를 보호하고 관련 민원을 처리하기 위하여 아래와 같이 개인정보 보호책임자를 지정하고 있습니다.",
      "  · 운영주체: 경상남도교육감 후보 송영기 선거캠프",
      "  · 개인정보 보호책임자: 박태영",
      "  · 연락처: 010-9770-8603",
      "  · 이메일: peonedu@naver.com",
    ],
  },
  {
    title: "8. 방침의 변경",
    body: [
      "본 개인정보처리방침은 법령 및 운영 정책의 변경에 따라 개정될 수 있으며, 변경 시 변경일자와 변경 내용을 사이트에 사전 공지합니다.",
    ],
  },
  {
    title: "부칙",
    body: ["이 방침은 2026년 5월 24일부터 시행합니다."],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Seo
        title="개인정보처리방침"
        description="참좋은교육감 송영기 사이트 개인정보처리방침"
        path="/privacy"
      />
      <section className="mx-auto max-w-screen-md px-5 pt-24 pb-32 sm:px-6 sm:pt-32 lg:px-8">
        <p className="text-base font-bold text-cyan-brand">
          개인정보처리방침
        </p>
        <h1 className="mt-3 text-3xl leading-tight font-bold tracking-[-0.025em] text-navy-900 sm:text-5xl">
          songssam.one 개인정보처리방침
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
