import { Link } from "react-router-dom";
import Seo from "../components/Seo";

export default function NotFoundPage() {
  return (
    <>
      <Seo title="페이지를 찾을 수 없어요" path="/404" noindex />
      <section className="mx-auto max-w-screen-xl px-5 pt-24 pb-32 text-center sm:px-6 lg:px-8">
        <p className="text-lg font-bold text-cyan-brand">404</p>
        <h1 className="mt-3 text-4xl leading-tight font-bold text-navy-900 sm:text-6xl">
          찾으시는 페이지가 없습니다.
        </h1>
        <p className="mt-5 text-lg text-navy-500">
          주소를 다시 확인해 주십시오. 첫 화면으로 돌아가 다시 보실 수 있습니다.
        </p>
        <Link
          to="/"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-navy-900 px-7 py-4 text-base font-bold text-white hover:bg-navy-700"
        >
          처음으로
        </Link>
      </section>
    </>
  );
}
