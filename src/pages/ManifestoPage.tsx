import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import Seo from "../components/Seo";
import ShareButtons from "../components/ShareButtons";
import { PROPOSAL_FORM_URL, WITH_FORM_URL } from "../lib/seo";
import {
  CITIZEN_PLEDGES,
  FLAGSHIPS,
  PILLARS,
  type PillarId,
} from "../content/manifesto";
import { riseProps, staggerContainer, staggerItem } from "../lib/motion";

/**
 * Pillar별 색상 — Navy/Cyan/Yellow 3색 안에서 톤 베리에이션.
 * 같은 hue를 중복하지 않도록 5개 다 다르게.
 */
const PILLAR_THEME: Record<
  PillarId,
  { chip: string; ring: string; accent: string; barBg: string }
> = {
  future: {
    chip: "bg-cyan-brand text-navy-900",
    ring: "ring-cyan-brand/40",
    accent: "text-cyan-brand",
    barBg: "bg-cyan-brand",
  },
  growth: {
    chip: "bg-yellow-brand text-navy-900",
    ring: "ring-yellow-brand/50",
    accent: "text-navy-900",
    barBg: "bg-yellow-brand",
  },
  safety: {
    chip: "bg-navy-900 text-white",
    ring: "ring-navy-300/50",
    accent: "text-navy-700",
    barBg: "bg-navy-900",
  },
  welfare: {
    chip: "bg-navy-700 text-cyan-brand",
    ring: "ring-navy-300/50",
    accent: "text-navy-700",
    barBg: "bg-navy-700",
  },
  coexist: {
    chip: "bg-yellow-brand-soft text-navy-900",
    ring: "ring-yellow-brand/40",
    accent: "text-navy-700",
    barBg: "bg-yellow-brand-soft",
  },
};

export default function ManifestoPage() {
  const [activePillar, setActivePillar] = useState<PillarId>(PILLARS[0]!.id);
  const current = PILLARS.find((p) => p.id === activePillar) ?? PILLARS[0]!;
  const theme = PILLAR_THEME[current.id];
  const contentRef = useRef<HTMLDivElement | null>(null);
  const userInteractedRef = useRef(false);

  const handlePillarChange = (id: PillarId) => {
    setActivePillar(id);
    userInteractedRef.current = true;
    // 모바일에서 콘텐츠가 화면 밖일 때만 살짝 끌어올림. 데스크탑은 sticky aside라 불필요.
    if (window.matchMedia("(max-width: 1023px)").matches && contentRef.current) {
      const top =
        contentRef.current.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <>
      <Seo
        title="정책공약"
        description="참좋은교육감 송영기의 정책공약. 3대 대표 · 5대 과제 25영역 · 도민 10대 약속."
        path="/manifesto"
      />

      {/* Hero */}
      <section className="relative isolate flex min-h-[70svh] items-end overflow-hidden bg-navy-900 text-white">
        <span
          aria-hidden
          className="pointer-events-none absolute -top-[6%] -right-[4%] text-[26vw] leading-[0.88] font-black tracking-[-0.045em] text-white/[0.05] select-none"
        >
          송영기
        </span>
        <div className="relative z-10 mx-auto w-full max-w-screen-2xl px-5 pt-32 pb-20 sm:px-8 sm:pt-40 sm:pb-24 lg:px-12">
          <motion.p
            {...riseProps}
            className="text-base font-bold text-yellow-brand"
          >
            송영기의 정책공약
          </motion.p>
          <motion.h1
            {...riseProps}
            transition={{ ...riseProps.transition, delay: 0.08 }}
            className="mt-6 max-w-5xl text-[clamp(40px,8vw,112px)] leading-[1.05] font-bold tracking-[-0.03em]"
          >
            현장교육전문가 송영기,
            <br />
            <span className="text-yellow-brand">교육하겠습니다.</span>
          </motion.h1>
          <motion.div
            {...riseProps}
            transition={{ ...riseProps.transition, delay: 0.18 }}
            className="mt-10 max-w-3xl space-y-3 text-pretty text-white/75"
          >
            <p className="text-lg leading-relaxed sm:text-xl">
              시민들이 뽑은 좋은 공약 블라인드 테스트에서 최다 선정된 후보
              송영기. 세 가지 대표공약과 다섯 가지 과제, 도민이 바로 체감할
              변화를 담았습니다.
            </p>
            <p className="text-sm leading-relaxed text-white/55">
              * 제9대 지방선거 정책·공약 블라인드 테스트 유권자 토론회 공약
              선정 개수 1위, 송영기
            </p>
          </motion.div>
          <div className="mt-12">
            <ShareButtons
              title="참좋은교육감 송영기 정책공약"
              text="아이가 먼저인 경남교육, 정책과 약속으로 일하는 교육감이 되겠습니다."
            />
          </div>
        </div>
      </section>

      {/* 3대 핵심 약속 — 큰 리스트 */}
      <section className="bg-white">
        <div className="mx-auto max-w-screen-xl px-5 py-20 sm:px-6 sm:py-24 lg:px-8">
          <p className="text-base font-bold text-cyan-brand">
            약속합니다
          </p>
          <h2 className="mt-3 text-3xl leading-tight font-bold tracking-[-0.025em] text-navy-900 sm:text-5xl">
            세 가지 대표공약
          </h2>

          <motion.ol
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.12 }}
            className="mt-12 space-y-6 sm:mt-16"
          >
            {FLAGSHIPS.map((f) => (
              <motion.li
                key={f.no}
                variants={staggerItem}
                className="grid gap-5 border-t border-navy-100 py-10 sm:grid-cols-[6rem_1fr] sm:gap-10"
              >
                <span className="text-6xl leading-none font-bold tracking-[-0.02em] text-cyan-brand sm:text-7xl">
                  {String(f.no).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-2xl leading-snug font-bold tracking-[-0.02em] text-navy-900 sm:text-3xl">
                    {f.title}
                  </h3>
                  <p className="mt-4 max-w-3xl text-lg leading-relaxed text-pretty text-navy-500">
                    {f.summary}
                  </p>
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {f.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex gap-3 text-base leading-relaxed text-navy-700"
                      >
                        <span
                          aria-hidden
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-brand"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* 5대 과제 — 탭 */}
      <section className="bg-navy-50/60">
        <div className="mx-auto max-w-screen-xl px-5 py-20 sm:px-6 sm:py-24 lg:px-8">
          <p className="text-base font-bold text-cyan-brand">
            더 촘촘히 챙기겠습니다
          </p>
          <h2 className="mt-3 text-3xl leading-tight font-bold tracking-[-0.025em] text-navy-900 sm:text-5xl">
            5대 과제, 25개 영역
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-navy-500">
            경남교육을 어디서부터 어떻게 바꿀지, 영역별로 분명하게 정리했습니다.
          </p>

          {/* Pillar 탭 */}
          <div
            role="tablist"
            aria-label="5대 과제"
            className="mt-10 -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
            style={{ scrollbarWidth: "none" }}
          >
            <div className="flex gap-2 pb-2">
              {PILLARS.map((p) => {
                const active = p.id === activePillar;
                const t = PILLAR_THEME[p.id];
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handlePillarChange(p.id)}
                    className={`group relative flex shrink-0 flex-col items-start gap-2 rounded-2xl border px-5 py-4 text-left transition-all ${
                      active
                        ? "border-navy-900 bg-navy-900 text-white shadow-[0_8px_28px_-12px_rgba(13,18,25,0.5)]"
                        : "border-navy-100 bg-white text-navy-700 hover:-translate-y-0.5 hover:border-navy-300"
                    }`}
                  >
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                        active ? t.chip : "bg-navy-50 text-navy-500"
                      }`}
                    >
                      [{p.tag}]
                    </span>
                    <span className="text-lg leading-tight font-bold tracking-[-0.02em] sm:text-xl">
                      {p.short}
                    </span>
                    {/* 활성 표시 — 하단 색 바 */}
                    <span
                      aria-hidden
                      className={`absolute right-4 bottom-1.5 left-4 h-[3px] rounded-full transition-opacity ${
                        active ? `opacity-100 ${t.barBg}` : "opacity-0"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pillar 내용 */}
          <div
            key={current.id}
            ref={contentRef}
            className="mt-10 grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-12"
          >
            <motion.aside
              {...riseProps}
              transition={{ ...riseProps.transition, duration: 0.5 }}
              className="lg:sticky lg:top-24 lg:self-start"
            >
              <span
                className={`inline-block rounded-full px-3 py-1 text-sm font-bold ${theme.chip}`}
              >
                [{current.tag}]
              </span>
              <h3 className="mt-4 text-3xl leading-tight font-bold tracking-[-0.025em] text-navy-900 sm:text-4xl">
                {current.lines.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </h3>
              <p className="mt-5 text-lg leading-relaxed text-pretty text-navy-500">
                {current.blurb}
              </p>
            </motion.aside>

            <motion.div
              key={current.id + "-areas"}
              variants={staggerContainer}
              initial="hidden"
              animate="show"
              className="space-y-6"
            >
              {current.areas.map((area) => (
                <motion.article
                  key={area.id}
                  variants={staggerItem}
                  className={`rounded-3xl bg-white p-6 ring-1 sm:p-8 ${theme.ring}`}
                >
                  <h4 className="text-xl leading-tight font-bold tracking-[-0.02em] text-navy-900 sm:text-2xl">
                    {area.label}
                  </h4>
                  <div className="mt-6 space-y-6">
                    {area.items.map((item, idx) => (
                      <div key={idx}>
                        <p className="flex items-baseline gap-2 text-lg leading-snug font-bold text-navy-900">
                          <span className={`text-xl ${theme.accent}`}>
                            {item.no}
                          </span>
                          <span className="flex-1">{item.title}</span>
                        </p>
                        {item.bullets.length > 0 && (
                          <ul className="mt-3 space-y-1.5 pl-7">
                            {item.bullets.map((b, j) => (
                              <li
                                key={j}
                                className="relative pl-4 text-base leading-relaxed text-navy-500 before:absolute before:top-3 before:left-0 before:h-1 before:w-1 before:rounded-full before:bg-navy-300"
                              >
                                {b}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 도민 10대 — 큰 카드 그리드 */}
      <section className="bg-white">
        <div className="mx-auto max-w-screen-xl px-5 py-20 sm:px-6 sm:py-24 lg:px-8">
          <p className="text-base font-bold text-cyan-brand">
            도민 곁으로, 경남교육
          </p>
          <h2 className="mt-3 text-3xl leading-tight font-bold tracking-[-0.025em] text-navy-900 sm:text-5xl">
            생활 속 약속 10가지
          </h2>

          <motion.ol
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-2"
          >
            {CITIZEN_PLEDGES.map((p) => (
              <motion.li
                key={p.no}
                variants={staggerItem}
                className="group flex items-start gap-5 rounded-3xl border border-navy-100 bg-white p-6 transition-all hover:border-navy-300 hover:shadow-sm sm:p-8"
              >
                <span className="text-5xl leading-none font-bold tracking-[-0.02em] text-navy-200 transition-colors group-hover:text-yellow-brand sm:text-6xl">
                  {String(p.no).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl leading-snug font-bold tracking-[-0.02em] text-navy-900 sm:text-2xl">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-navy-500 sm:text-lg">
                    {p.detail}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy-900">
        <div className="mx-auto max-w-screen-xl px-5 py-20 text-white sm:px-6 sm:py-28 lg:px-8">
          <p className="text-base font-bold text-yellow-brand uppercase">
            한 아이도 포기하지 않는 경남교육
          </p>
          <h2 className="mt-5 max-w-3xl text-4xl leading-tight font-bold sm:text-6xl">
            함께해 주십시오.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-white/70">
            지지의 뜻을 보내주시고, 교육에 바라는 말씀도 남겨주십시오. 도민의 목소리를
            정책으로 잇겠습니다.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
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
              title="참좋은교육감 송영기 정책공약"
              text="아이가 먼저인 경남교육, 정책과 약속으로 일하는 교육감이 되겠습니다."
              className="ml-auto"
            />
          </div>
        </div>
      </section>
    </>
  );
}
