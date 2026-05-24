import { useEffect } from "react";
import Seo from "../components/Seo";
import { WITH_FORM_URL } from "../lib/seo";

export default function WithPage() {
  useEffect(() => {
    // 외부 지지선언 폼으로 즉시 이동
    window.location.replace(WITH_FORM_URL);
  }, []);

  return (
    <>
      <Seo title="함께하기" path="/with" noindex />
      <section className="mx-auto flex min-h-[60svh] max-w-screen-xl flex-col items-start justify-center px-5 py-24 sm:px-6 lg:px-8">
        <p className="text-base font-bold text-cyan-brand">
          함께하기
        </p>
        <h1 className="mt-3 text-3xl leading-tight font-bold tracking-[-0.025em] text-navy-900 sm:text-5xl">
          지지선언 페이지로 이동합니다.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-500">
          잠시 후 자동으로 이동합니다. 이동되지 않는다면 아래 버튼을 눌러
          주십시오.
        </p>
        <a
          href={WITH_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-yellow-brand px-7 py-4 text-base font-bold tracking-[-0.01em] text-navy-900 hover:-translate-y-0.5"
        >
          지지선언 함께하기
        </a>
      </section>
    </>
  );
}
