import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import Seo from "../components/Seo";
import ShareButtons from "../components/ShareButtons";
import { PROPOSAL_FORM_URL, WITH_FORM_URL } from "../lib/seo";
import { FLAGSHIPS } from "../content/manifesto";
import {
  CAREER_EVENTS,
  CORE_QUOTES,
  HIGHLIGHT_NUMBERS,
  INTRO_CLOSING,
  INTRO_PARAGRAPHS,
  LIFE_STORY,
  PERSONAL_FACTS,
  PROFILE_HEADLINE,
  ROLES,
  SLOGAN,
} from "../content/profile";

const VARIANTS = {
  rise: {
    initial: { opacity: 0, y: 36 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
    viewport: { once: true, amount: 0.4 },
  },
  fade: {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    transition: { duration: 0.9 },
    viewport: { once: true, amount: 0.3 },
  },
} as const;

const stagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function SongPage() {
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const titleY = useTransform(heroProgress, [0, 1], ["0%", reduce ? "0%" : "-30%"]);
  const titleOpacity = useTransform(heroProgress, [0, 1], [1, 0.2]);
  const bgScale = useTransform(heroProgress, [0, 1], [1, reduce ? 1 : 1.15]);

  const current = ROLES.filter((r) => r.period === "현");
  const previous = ROLES.filter((r) => r.period === "전");

  return (
    <div className="font-serif [text-wrap:pretty]">
      <Seo
        title="송영기는?"
        description="교실 35년, 한 아이도 포기하지 않은 사람. 송영기의 발자취."
        path="/song"
      />

      {/* === 인트로 — 풀스크린 === */}
      <section
        ref={heroRef}
        className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-navy-900 text-white"
      >
        {/* 배경 — 거대 한자 워드마크 + 라디얼 */}
        <motion.div
          aria-hidden
          style={{ scale: bgScale }}
          className="pointer-events-none absolute inset-0"
        >
          <span className="absolute -bottom-[8vh] -left-[3vw] text-[28vw] leading-[0.88] font-black tracking-[-0.045em] text-white/[0.045] select-none">
            걸어온
            <br />
            길
          </span>
          <div
            className="absolute inset-0 mix-blend-soft-light opacity-[0.18]"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.7'/></svg>\")",
            }}
          />
        </motion.div>

        {/* 상단 라벨 */}
        <div className="absolute inset-x-0 top-0 z-10 px-5 pt-24 sm:px-8 sm:pt-28">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-wrap items-baseline gap-x-6 gap-y-2"
          >
            <p className="text-base font-bold text-yellow-brand">
              1965 — 현재
            </p>
            <p className="text-sm font-bold text-white/60">
              {PROFILE_HEADLINE}
            </p>
          </motion.div>
        </div>

        {/* 본문 */}
        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="relative z-10 mx-auto w-full max-w-screen-2xl px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12"
        >
          {/* 거대 이름 — 글자 시퀀스 등장 */}
          <motion.h1
            initial="hidden"
            animate="show"
            variants={{
              show: {
                transition: { staggerChildren: 0.12, delayChildren: 0.25 },
              },
            }}
            className="text-[clamp(72px,22vw,260px)] leading-[0.88] font-black tracking-[-0.05em]"
          >
            {["송", "영", "기"].map((ch, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 60, rotate: reduce ? 0 : -3 },
                  show: {
                    opacity: 1,
                    y: 0,
                    rotate: 0,
                    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="inline-block"
              >
                {ch}
              </motion.span>
            ))}
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-base text-white/70 sm:text-lg"
          >
            <span>경상남도교육감 후보</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="mt-10 max-w-2xl text-2xl leading-snug font-bold text-balance text-white sm:text-4xl"
          >
            {SLOGAN.main}.
            <br />
            <span className="text-yellow-brand">{SLOGAN.sub}.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1.1 }}
            className="mt-12 flex items-center gap-3 text-base font-bold text-white/70"
          >
            <ArrowDown className="h-5 w-5 animate-bounce" />
            <span>아래로 이어 보십시오</span>
          </motion.div>
        </motion.div>
      </section>

      {/* === 숫자 — 강한 사실 === */}
      <section className="bg-white">
        <div className="mx-auto max-w-screen-xl px-5 py-20 sm:px-6 sm:py-28 lg:px-8">
          <motion.p
            {...VARIANTS.rise}
            className="text-base font-bold text-cyan-brand"
          >
            아이들과 함께한 시간
          </motion.p>
          <motion.h2
            {...VARIANTS.rise}
            transition={{ duration: 0.8, delay: 0.05 }}
            className="mt-3 text-3xl leading-tight font-bold tracking-[-0.025em] text-navy-900 sm:text-5xl"
          >
            35년 현장교육전문가 송영기
          </motion.h2>

          <motion.ul
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
          >
            {HIGHLIGHT_NUMBERS.map((n) => (
              <motion.li
                key={n.label}
                variants={item}
                className="rounded-3xl border border-navy-100 bg-white p-6 sm:p-8"
              >
                <p className="flex items-baseline gap-1">
                  <span className="text-6xl leading-none font-bold text-navy-900 sm:text-7xl">
                    {n.value}
                  </span>
                  <span className="text-2xl font-bold text-cyan-brand sm:text-3xl">
                    {n.suffix}
                  </span>
                </p>
                <p className="mt-3 text-base leading-snug font-bold text-navy-500 sm:text-lg">
                  {n.label}
                </p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* === 큰 인용 — 풀폭 yellow === */}
      <section className="bg-yellow-brand">
        <div className="mx-auto max-w-screen-xl px-5 py-24 sm:px-6 sm:py-32 lg:px-8">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="max-w-5xl text-4xl leading-[1.2] font-bold tracking-[-0.025em] text-navy-900 sm:text-6xl lg:text-7xl"
          >
            {CORE_QUOTES.map((line) => (
              <motion.p
                key={line}
                variants={item}
                className="text-balance"
              >
                {line}
              </motion.p>
            ))}
          </motion.div>
        </div>
      </section>

      {/* === 인사말 === */}
      <section className="bg-white">
        <div className="mx-auto max-w-screen-xl px-5 py-20 sm:px-6 sm:py-28 lg:px-8">
          <motion.p
            {...VARIANTS.rise}
            className="text-base font-bold text-cyan-brand"
          >
            후보 인사말
          </motion.p>
          <motion.h2
            {...VARIANTS.rise}
            transition={{ duration: 0.8, delay: 0.05 }}
            className="mt-3 text-3xl leading-tight font-bold tracking-[-0.025em] text-navy-900 sm:text-5xl"
          >
            안녕하세요. 송영기입니다.
          </motion.h2>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
            <div>
              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                className="space-y-6 text-xl leading-relaxed text-pretty text-navy-700 sm:text-2xl"
              >
                {INTRO_PARAGRAPHS.slice(1).map((p, i) => (
                  <motion.p key={i} variants={item}>
                    {p}
                  </motion.p>
                ))}
              </motion.div>

              <motion.div
                {...VARIANTS.rise}
                className="mt-10 border-l-[6px] border-cyan-brand bg-navy-50/60 p-6 sm:p-8"
              >
                <p className="text-xl leading-snug font-bold text-navy-900 sm:text-2xl">
                  {INTRO_CLOSING.emphasis}
                </p>
                <p className="mt-2 text-lg text-navy-700 sm:text-xl">
                  {INTRO_CLOSING.body}
                </p>
                <p className="mt-3 text-xl font-bold text-navy-900 sm:text-2xl">
                  {INTRO_CLOSING.promise}
                </p>
                <p className="mt-6 text-base text-navy-500">
                  — 경상남도교육감 후보 송영기 드림
                </p>
              </motion.div>
            </div>

            <motion.figure
              {...VARIANTS.rise}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="lg:sticky lg:top-24 lg:self-start"
            >
              <div className="overflow-hidden rounded-3xl bg-navy-100">
                <img
                  src="/assets/photo/interview.webp"
                  alt="선거사무소에서 인터뷰 중인 송영기 후보"
                  className="aspect-[4/5] h-auto w-full object-cover"
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-4 text-sm text-navy-500">
                선거사무소에서 인터뷰 중인 송영기 후보 (2026.05.07)
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </section>

      {/* === 삶의 궤적 === */}
      <section className="bg-navy-50/60">
        <div className="mx-auto max-w-screen-xl px-5 py-20 sm:px-6 sm:py-28 lg:px-8">
          <motion.p
            {...VARIANTS.rise}
            className="text-base font-bold text-cyan-brand"
          >
            지나온 길
          </motion.p>
          <motion.h2
            {...VARIANTS.rise}
            transition={{ duration: 0.8, delay: 0.05 }}
            className="mt-3 max-w-4xl text-3xl leading-tight font-bold tracking-[-0.025em] text-navy-900 sm:text-5xl"
          >
            1990년, 하동 옥종중학교에 처음 출근한 날을 기억합니다.
          </motion.h2>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              className="space-y-7 text-lg leading-relaxed text-pretty text-navy-700 sm:text-xl"
            >
              {LIFE_STORY.map((p, i) => (
                <motion.p key={i} variants={item}>
                  {p}
                </motion.p>
              ))}
            </motion.div>

            <motion.dl
              {...VARIANTS.rise}
              className="h-fit space-y-4 rounded-3xl bg-white p-7 sm:p-8"
            >
              {PERSONAL_FACTS.map((f) => (
                <div
                  key={f.label}
                  className="grid grid-cols-[6rem_1fr] items-baseline gap-4 border-b border-navy-100 pb-3 last:border-0 last:pb-0"
                >
                  <dt className="text-sm font-bold text-navy-400">
                    {f.label}
                  </dt>
                  <dd className="text-base font-bold text-navy-900 sm:text-lg">
                    {f.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>
        </div>
      </section>

      {/* === 풀폭 사진 배너 === */}
      <section className="relative isolate overflow-hidden bg-navy-900">
        <img
          src="/assets/photo/morning-greet.webp"
          alt="창원대로에서 출근인사를 하는 송영기 후보 (2026.04.21)"
          className="h-[60svh] w-full object-cover opacity-80"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/30 to-transparent" />
        <div className="absolute right-0 bottom-0 left-0 mx-auto max-w-screen-xl px-5 pb-10 sm:px-6 sm:pb-14 lg:px-8">
          <p className="max-w-2xl text-2xl leading-snug font-bold tracking-[-0.02em] text-white sm:text-4xl">
            아이 곁에, 보호자 곁에, 선생님 곁에.
          </p>
          <p className="mt-3 text-sm text-white/70 sm:text-base">
            창원대로 출근인사 · 2026.04.21
          </p>
        </div>
      </section>

      {/* === 발자취 — 세로 챕터 리스트 === */}
      <section className="bg-navy-900 text-white">
        <div className="mx-auto max-w-screen-2xl px-5 pt-20 sm:px-8 sm:pt-28 lg:px-12">
          <motion.p
            {...VARIANTS.rise}
            className="text-base font-bold text-yellow-brand"
          >
            지나온 길
          </motion.p>
          <motion.h2
            {...VARIANTS.rise}
            transition={{ duration: 0.8, delay: 0.05 }}
            className="mt-3 max-w-3xl text-3xl leading-tight font-bold tracking-[-0.025em] sm:text-5xl"
          >
            학교에서 학교로, 사람 곁으로.
          </motion.h2>
        </div>

        <ol className="mx-auto mt-12 max-w-screen-2xl divide-y divide-white/10 border-y border-white/10 sm:mt-16">
          {CAREER_EVENTS.map((e) => (
            <motion.li
              key={e.year + e.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-6 px-5 py-14 sm:gap-10 sm:px-8 sm:py-20 lg:grid-cols-[14rem_1fr] lg:gap-16 lg:px-12"
            >
              {/* 좌측 — 큰 연도 (sticky on desktop) */}
              <div className="lg:sticky lg:top-28 lg:self-start">
                <p
                  className={`text-6xl leading-none font-black tracking-[-0.04em] sm:text-7xl lg:text-[8rem] ${
                    e.highlight ? "text-yellow-brand" : "text-white/85"
                  }`}
                >
                  {e.year}
                </p>
              </div>

              {/* 우측 — 본문 */}
              <div className="max-w-3xl">
                <h3
                  className={`text-2xl leading-snug font-bold tracking-[-0.02em] sm:text-3xl ${
                    e.highlight ? "text-yellow-brand" : "text-white"
                  }`}
                >
                  {e.title}
                </h3>
                <p className="mt-6 text-base leading-[1.85] text-pretty text-white/75 sm:text-lg">
                  {e.body}
                </p>
                {e.photo && (
                  <figure className="mt-8 overflow-hidden rounded-3xl bg-white/5">
                    <img
                      src={e.photo.src}
                      alt={e.photo.alt}
                      className="aspect-[4/3] h-auto w-full object-cover"
                      loading="lazy"
                    />
                    {e.photo.caption && (
                      <figcaption className="px-5 py-3 text-sm text-white/60">
                        {e.photo.caption}
                      </figcaption>
                    )}
                  </figure>
                )}
              </div>
            </motion.li>
          ))}
        </ol>

        <div className="h-20 sm:h-28" aria-hidden />
      </section>

      {/* === 약력 === */}
      <section className="bg-white">
        <div className="mx-auto max-w-screen-xl px-5 py-20 sm:px-6 sm:py-28 lg:px-8">
          <motion.p
            {...VARIANTS.rise}
            className="text-base font-bold text-cyan-brand"
          >
            현재와 지나온 자리
          </motion.p>
          <motion.h2
            {...VARIANTS.rise}
            transition={{ duration: 0.8, delay: 0.05 }}
            className="mt-3 text-3xl leading-tight font-bold text-navy-900 sm:text-5xl"
          >
            교실 안과 밖, 같은 마음으로 걸어왔습니다.
          </motion.h2>

          <div className="mt-12 grid gap-10 md:grid-cols-[1fr_1.4fr]">
            <motion.section {...VARIANTS.rise}>
              <h3 className="text-sm font-bold text-navy-400 uppercase">
                현직
              </h3>
              <ul className="mt-4 space-y-3">
                {current.map((r) => (
                  <li
                    key={r.title}
                    className="rounded-3xl bg-cyan-brand/10 p-6 ring-1 ring-cyan-brand/30"
                  >
                    <span className="inline-block rounded-full bg-cyan-brand px-3 py-1 text-sm font-bold text-navy-900">
                      현
                    </span>
                    <p className="mt-3 text-lg leading-snug font-bold text-navy-900 sm:text-xl">
                      {r.title}
                    </p>
                  </li>
                ))}
              </ul>
            </motion.section>

            <motion.section
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
            >
              <h3 className="text-sm font-bold text-navy-400 uppercase">
                전직
              </h3>
              <ul className="mt-4 space-y-2.5">
                {previous.map((r) => (
                  <motion.li
                    key={r.title}
                    variants={item}
                    className="flex items-baseline gap-4 border-b border-navy-100 py-3 text-base text-navy-700 sm:text-lg"
                  >
                    <span className="rounded-full bg-navy-100 px-2.5 py-0.5 text-xs font-bold text-navy-500">
                      전
                    </span>
                    <span className="flex-1">{r.title}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.section>
          </div>
        </div>
      </section>

      {/* === 3대 약속 짧게 → manifesto 유도 === */}
      <section className="bg-navy-50/60">
        <div className="mx-auto max-w-screen-xl px-5 py-20 sm:px-6 sm:py-28 lg:px-8">
          <motion.p
            {...VARIANTS.rise}
            className="text-base font-bold text-cyan-brand"
          >
            송영기의 약속
          </motion.p>
          <motion.h2
            {...VARIANTS.rise}
            transition={{ duration: 0.8, delay: 0.05 }}
            className="mt-3 text-3xl leading-tight font-bold text-navy-900 sm:text-5xl"
          >
            세 가지 대표공약을 먼저 보십시오.
          </motion.h2>

          <motion.ol
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-12 grid gap-4 md:grid-cols-3"
          >
            {FLAGSHIPS.map((f) => (
              <motion.li
                key={f.no}
                variants={item}
                className="rounded-3xl bg-white p-7"
              >
                <span className="text-5xl leading-none font-bold text-cyan-brand">
                  {String(f.no).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-xl leading-snug font-bold text-navy-900 sm:text-2xl">
                  {f.title}
                </h3>
                <p className="mt-3 line-clamp-4 text-base leading-relaxed text-navy-500 sm:text-lg">
                  {f.summary}
                </p>
              </motion.li>
            ))}
          </motion.ol>

          <div className="mt-10">
            <Link
              to="/manifesto"
              className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-7 py-4 text-base font-bold text-white hover:bg-navy-700"
            >
              전체 정책공약 보기
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* === 마무리 CTA === */}
      <section className="bg-navy-900 text-white">
        <div className="mx-auto max-w-screen-xl px-5 py-24 sm:px-6 sm:py-32 lg:px-8">
          <motion.div {...VARIANTS.fade}>
            <p className="text-base font-bold text-yellow-brand">
              송영기의 약속
            </p>
            <h2 className="mt-6 max-w-4xl text-4xl leading-[1.05] font-bold tracking-[-0.03em] sm:text-7xl lg:text-8xl">
              경남교육,
              <br />
              <span className="text-yellow-brand">아이가 먼저다.</span>
            </h2>
          </motion.div>

          <motion.div
            {...VARIANTS.rise}
            className="mt-12 flex flex-wrap items-center gap-3"
          >
            <a
              href={WITH_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-yellow-brand px-7 py-4 text-base font-bold text-navy-900 transition-transform hover:-translate-y-0.5"
            >
              지지선언 함께하기
              <ArrowRight className="h-5 w-5" />
            </a>
            <a
              href={PROPOSAL_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-7 py-4 text-base font-bold text-white transition-colors hover:border-white hover:bg-white hover:text-navy-900"
            >
              도민제안 보내기
            </a>
            <ShareButtons
              title="참좋은교육감 송영기"
              text="아이가 먼저인 경남교육, 송영기의 약속과 정책을 함께 봐주십시오."
              className="ml-auto"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
