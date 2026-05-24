import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import Seo from "../components/Seo";
import HeroKidName from "../components/HeroKidName";
import { FLAGSHIPS } from "../content/manifesto";
import { staggerContainer, staggerItem } from "../lib/motion";
import { PROPOSAL_FORM_URL, WITH_FORM_URL } from "../lib/seo";

type NavCta = {
  to: string;
  num: string;
  title: string;
  desc: string;
  external?: boolean;
};

const NAV_CTA: NavCta[] = [
  {
    to: "/song",
    num: "01",
    title: "송영기는?",
    desc: "35년 현장교육전문가, 아이 곁에, 학부모 곁에, 교사 곁에 늘 함께한 사람.",
  },
  {
    to: "/manifesto",
    num: "02",
    title: "정책공약",
    desc: "대표공약과 5대 과제, 도민이 체감할 새로운 경남교육.",
  },
  {
    to: PROPOSAL_FORM_URL,
    num: "03",
    title: "도민제안",
    desc: "도민의 이야기를 소중히 듣는 사람, 내 곁의 참좋은교육감.",
    external: true,
  },
  {
    to: WITH_FORM_URL,
    num: "04",
    title: "지지선언",
    desc: "송영기와 함께, 한 아이도 포기하지 않는 경남교육.",
    external: true,
  },
];


export default function HomePage() {
  return (
    <>
      <Seo title="" path="/" />

      {/* ============================================================ */}
      {/* § 1. Hero — 풀스크린 100svh                                  */}
      {/* ============================================================ */}
      <section className="relative isolate flex min-h-[100svh] overflow-hidden bg-white">
        {/* 배경 거대 워드마크 */}
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-[14vh] -left-[4vw] z-0 text-[26vw] leading-[0.88] font-black tracking-[-0.045em] text-navy-50 select-none"
        >
          참좋은
          <br />
          교육감
        </span>

        <div className="relative z-10 mx-auto grid w-full max-w-screen-2xl grid-cols-1 items-stretch gap-0 px-0 lg:grid-cols-[1.1fr_1fr]">
          {/* 좌측 — 슬로건 */}
          <div className="flex flex-col justify-between px-6 pt-28 pb-16 sm:px-10 sm:pt-32 sm:pb-20 lg:px-16 lg:pt-40 lg:pb-24">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="text-base font-bold text-cyan-brand sm:text-lg"
              >
                145개 시민단체가 지지하는 참좋은교육감
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-6 text-[clamp(56px,12vw,180px)] leading-[0.92] font-black tracking-[-0.035em] text-navy-900"
              >
                아이가
                <br />
                먼저다.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-8 text-xl leading-snug font-bold tracking-[-0.015em] text-navy-700 sm:text-2xl lg:text-3xl"
              >
                <HeroKidName />
                <span>가, 아이가 먼저인 교육.</span>
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.55 }}
                className="mt-10 max-w-xl space-y-4 text-lg leading-relaxed text-pretty text-navy-500"
              >
                <p>
                  교육은 한 아이의 삶을 바꾸는 약속입니다. 배움이 오늘을
                  살아가는 힘이 되고 내일의 기회가 되는 교육. 아이들의
                  가능성이 경남의 자부심이 되는 교육.
                </p>
                <p className="font-bold text-navy-900">
                  송영기가 완성하겠습니다.
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.7 }}
              className="mt-12 flex flex-col gap-6 lg:mt-0"
            >
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/manifesto"
                  className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-7 py-4 text-base font-bold tracking-[-0.01em] text-white transition-all hover:-translate-y-0.5 hover:bg-navy-700"
                >
                  정책공약 보기
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <a
                  href={WITH_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-yellow-brand px-7 py-4 text-base font-black tracking-[-0.01em] text-navy-900 transition-all hover:-translate-y-0.5"
                >
                  함께하기
                </a>
              </div>

              <div className="flex items-center gap-3 text-base font-bold text-navy-400">
                <ArrowDown className="h-5 w-5 animate-bounce" />
                <span>아래로 이어 보십시오</span>
              </div>
            </motion.div>
          </div>

          {/* 우측 — 인물 영역 */}
          <div className="relative min-h-[60vh] overflow-hidden bg-navy-900 lg:min-h-full">
            {/* fallback 워드마크 */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center text-[22vw] leading-[0.88] font-black tracking-[-0.045em] text-white/[0.06] select-none lg:text-[14vw]"
            >
              참좋은
              <br />
              교육감
            </span>

            <img
              src="/assets/photo/song-portrait.webp"
              alt="경남교육감 후보 송영기"
              className="absolute inset-x-0 bottom-0 z-10 h-full w-full object-contain object-bottom"
              onError={(e) => {
                e.currentTarget.style.visibility = "hidden";
              }}
            />

            <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-navy-900 via-navy-900/60 to-transparent p-6 pt-24 sm:p-10 sm:pt-32">
              <p className="text-sm font-bold text-yellow-brand">
                참좋은교육감
              </p>
              <p className="mt-3 text-4xl leading-tight font-bold tracking-[-0.025em] text-white sm:text-5xl">
                송영기
              </p>
              <p className="mt-2 text-lg font-bold text-white/80">
                경상남도교육감 후보
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* § 2. 신뢰 — cyan BG (중심 잡기)                              */}
      {/* ============================================================ */}
      <section className="bg-cyan-brand text-navy-900">
        <div className="mx-auto max-w-screen-2xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-base font-bold text-navy-900/70">
                참좋은교육감이 일하겠습니다
              </p>
              <h2 className="mt-4 text-4xl leading-[1.05] font-bold tracking-[-0.03em] sm:text-6xl lg:text-7xl">
                한 아이도
                <br />
                포기하지 않겠습니다.
              </h2>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="grid grid-cols-2 gap-x-6 gap-y-8"
            >
              {[
                { v: "145", u: "개", l: "함께하는 시민사회단체" },
                { v: "35", u: "년", l: "교실 현장교육전문가" },
                { v: "1", u: "곳", l: "폐교 위기에서 살린 학교" },
                { v: "기적의", u: "교장", l: "특성화고의 새 이정표를 쓰다" },
              ].map((n) => (
                <div key={n.l} className="border-t border-navy-900/20 pt-4">
                  <dt className="flex items-baseline gap-1 text-3xl font-black tracking-[-0.02em] sm:text-4xl">
                    {n.v}
                    <span className="text-base font-bold text-navy-900/70 sm:text-lg">
                      {n.u}
                    </span>
                  </dt>
                  <dd className="mt-2 text-sm font-bold text-navy-900/80 sm:text-base">
                    {n.l}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* § 3. The 3 Promises                                          */}
      {/* ============================================================ */}
      <section className="bg-white">
        <div className="mx-auto max-w-screen-xl px-5 py-24 sm:px-6 sm:py-32 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-base font-bold text-cyan-brand">
                먼저 바꾸겠습니다
              </p>
              <h2 className="mt-4 text-4xl leading-[1.05] font-bold tracking-[-0.03em] text-navy-900 sm:text-6xl lg:text-7xl">
                경남교육을 바꿀
                <br />
                3가지 약속
              </h2>
            </div>
            <Link
              to="/manifesto"
              className="inline-flex items-center gap-1 self-start text-base font-bold text-navy-700 hover:text-navy-900 sm:self-end"
            >
              전체 공약 보기
              <ArrowUpRight className="h-5 w-5" />
            </Link>
          </div>

          <motion.ol
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.12 }}
            className="mt-16 divide-y divide-navy-100 border-y border-navy-100"
          >
            {FLAGSHIPS.map((f) => (
              <motion.li
                key={f.no}
                variants={staggerItem}
                className="group grid gap-4 py-10 transition-colors hover:bg-navy-50 sm:grid-cols-[8rem_1fr_auto] sm:items-start sm:gap-10 sm:py-14"
              >
                <span className="text-7xl leading-none font-black tracking-[-0.04em] text-navy-200 transition-colors group-hover:text-cyan-brand sm:text-8xl">
                  {String(f.no).padStart(2, "0")}
                </span>
                <div className="sm:py-2">
                  <h3 className="text-3xl leading-[1.15] font-bold tracking-[-0.025em] text-navy-900 sm:text-4xl">
                    {f.title}
                  </h3>
                  <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-navy-500">
                    {f.summary}
                  </p>
                </div>
                <Link
                  to="/manifesto"
                  aria-label={`${f.title} 자세히 보기`}
                  className="hidden self-center text-base font-bold whitespace-nowrap text-navy-500 transition-colors group-hover:text-navy-900 sm:inline-flex sm:items-center sm:gap-1"
                >
                  자세히
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* ============================================================ */}
      {/* § 4. 큰 인용 (풀폭 yellow) — 이전 § 5에서 이동                */}
      {/* ============================================================ */}
      <section className="relative bg-yellow-brand">
        <div className="mx-auto max-w-screen-xl px-5 py-28 sm:px-6 sm:py-40 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl text-3xl leading-[1.35] font-bold tracking-[-0.02em] text-balance text-navy-900 sm:text-5xl lg:text-6xl"
          >
            여전히 공교육이 누군가의 꿈과 희망이 되고, 삶을 세우는 첫 번째
            빛이 되기를 꿈꿉니다. 혁신교육 12년의 길을 소중히 잇되, 경남의
            아이들이 자기 삶의 주인으로 나아가도록 한 발 더 나아가겠습니다.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-10 text-lg font-bold tracking-[0.02em] text-navy-900/70"
          >
            경남교육감 후보, 송영기 올림
          </motion.p>
        </div>
      </section>

      {/* ============================================================ */}
      {/* § 5. 메뉴 안내 — 풀폭 split 4행                              */}
      {/* ============================================================ */}
      <section className="bg-navy-50/30">
        <ul>
          {NAV_CTA.map((c) => {
            const inner = (
              <div className="mx-auto grid max-w-screen-2xl grid-cols-1 items-baseline gap-y-6 px-5 py-10 sm:grid-cols-[7rem_1fr_auto] sm:gap-x-10 sm:px-8 sm:py-14 lg:px-12">
                <span className="text-5xl leading-none font-black tracking-[-0.04em] text-navy-300 transition-colors group-hover:text-yellow-brand sm:text-7xl">
                  {c.num}
                </span>
                <div>
                  <h3 className="text-3xl leading-tight font-bold tracking-[-0.025em] text-navy-900 transition-colors group-hover:text-white sm:text-5xl">
                    {c.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-lg leading-relaxed text-navy-500 transition-colors group-hover:text-white/70">
                    {c.desc}
                  </p>
                </div>
                <ArrowUpRight className="h-10 w-10 self-center justify-self-start text-navy-300 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-yellow-brand sm:h-14 sm:w-14 sm:justify-self-end" />
              </div>
            );
            const linkClass =
              "group block w-full bg-navy-50/30 transition-colors hover:bg-navy-900";
            return (
              <li key={c.to} className="border-t border-navy-200">
                {c.external ? (
                  <a
                    href={c.to}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {inner}
                  </a>
                ) : (
                  <Link to={c.to} className={linkClass}>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
          <li className="border-t border-navy-200" aria-hidden />
        </ul>
      </section>

      {/* ============================================================ */}
      {/* § 6. CTA — 풀스크린 navy                                     */}
      {/* ============================================================ */}
      <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden bg-navy-900">
        <span
          aria-hidden
          className="pointer-events-none absolute -top-[20%] -right-[10%] text-[34vw] leading-none font-black tracking-[-0.05em] text-white/[0.04] select-none"
        >
          참좋은
        </span>

        <div className="relative z-10 mx-auto w-full max-w-screen-xl px-5 py-24 text-white sm:px-6 sm:py-32 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
            className="text-base font-bold text-yellow-brand uppercase"
          >
            함께 만드는 경남교육
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-4xl text-5xl leading-[1.05] font-bold tracking-[-0.03em] sm:text-7xl lg:text-8xl"
          >
            교실에서 시작한 약속,
            <br />
            <span className="text-yellow-brand">도민과 함께</span> 완성하겠습니다.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70"
          >
            지지의 뜻을 보내주십시오. 교육에 바라는 말씀도 남겨주십시오.
            현장의 목소리를 더 깊이 듣고 더 분명한 정책으로 답하겠습니다.
          </motion.p>
          <div className="mt-12 flex flex-wrap gap-3">
            <a
              href={WITH_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-yellow-brand px-7 py-4 text-base font-black tracking-[-0.01em] text-navy-900 transition-transform hover:-translate-y-0.5"
            >
              지지선언 함께하기
              <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href={PROPOSAL_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-7 py-4 text-base font-bold tracking-[-0.01em] text-white transition-colors hover:border-white hover:bg-white hover:text-navy-900"
            >
              도민제안 보내기
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
