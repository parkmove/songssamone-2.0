import { useEffect } from "react";
import Seo from "../components/Seo";
import { PROPOSAL_FORM_URL } from "../lib/seo";

export default function ProposalPage() {
  useEffect(() => {
    // 외부 도민제안 폼으로 즉시 이동
    window.location.replace(PROPOSAL_FORM_URL);
  }, []);

  return (
    <>
      <Seo title="도민제안" path="/proposal" noindex />
      <section className="mx-auto flex min-h-[60svh] max-w-screen-xl flex-col items-start justify-center px-5 py-24 sm:px-6 lg:px-8">
        <p className="text-base font-bold text-cyan-brand">
          도민제안
        </p>
        <h1 className="mt-3 text-3xl leading-tight font-bold tracking-[-0.025em] text-navy-900 sm:text-5xl">
          도민제안 페이지로 이동합니다.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-500">
          잠시 후 자동으로 이동합니다. 이동되지 않는다면 아래 버튼을 눌러
          주십시오.
        </p>
        <a
          href={PROPOSAL_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy-900 px-7 py-4 text-base font-bold tracking-[-0.01em] text-white hover:-translate-y-0.5"
        >
          도민제안 보내기
        </a>
      </section>
    </>
  );
}
