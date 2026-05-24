import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { loadKidNames, pickRandom } from "../lib/kidNames";

const ROTATE_MS = 1400;
const HANGUL = /^[가-힣]{1,3}$/;

export default function HeroKidName() {
  const reduce = useReducedMotion();
  const [name, setName] = useState("도윤이");
  const wordsRef = useRef<string[]>(["도윤이"]);
  const lockedRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    const startTimer = () => {
      if (timerRef.current != null) return;
      timerRef.current = window.setInterval(() => {
        if (lockedRef.current) return;
        setName((prev) => {
          // 직전과 같은 이름이 연속되지 않도록
          const list = wordsRef.current;
          if (list.length <= 1) return prev;
          let next = pickRandom(list);
          let guard = 0;
          while (next === prev && guard < 5) {
            next = pickRandom(list);
            guard += 1;
          }
          return next;
        });
      }, ROTATE_MS);
    };

    (async () => {
      const list = await loadKidNames();
      if (cancelled) return;
      wordsRef.current = list;
      setName(pickRandom(list));
      startTimer();
    })();

    return () => {
      cancelled = true;
      if (timerRef.current != null) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  const handleClick = () => {
    const input = window.prompt("이름을 넣어주세요!", "");
    if (input == null) return;
    const v = input.trim();
    if (!HANGUL.test(v)) return;
    lockedRef.current = true;
    setName(v);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="group relative inline-flex items-baseline rounded-md align-baseline text-cyan-brand transition-colors hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-brand"
      aria-label="아이 이름 바꾸기"
      title="클릭하면 이름을 바꿀 수 있습니다"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={name}
          initial={
            reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: "0.5em" }
          }
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: "-0.5em" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block font-bold tracking-[-0.02em]"
        >
          {name}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
