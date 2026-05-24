import { Link } from "react-router-dom";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-navy-100 bg-white">
      <div className="mx-auto max-w-screen-xl px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <img
              src="/assets/bi/logo.svg"
              alt="참좋은교육감 송영기"
              className="h-14 w-auto sm:h-16"
            />
            <p className="mt-5 text-lg leading-snug font-bold text-navy-900">
              아이가 먼저다.
            </p>
            <p className="mt-1 text-base text-navy-500">
              참좋은교육감 송영기 · 경상남도교육감 후보
            </p>

            <div className="mt-6">
              <SocialLinks />
            </div>
          </div>

          <div className="flex flex-col gap-6 md:items-end md:text-right">
            <nav className="flex flex-wrap gap-x-6 gap-y-3 text-base font-bold md:justify-end">
              <Link to="/terms" className="text-navy-700 hover:text-navy-900">
                이용약관
              </Link>
              <Link to="/privacy" className="text-navy-700 hover:text-navy-900">
                개인정보처리방침
              </Link>
              <a
                href="mailto:peonedu@naver.com"
                className="text-navy-700 hover:text-navy-900"
              >
                문의
              </a>
            </nav>

            <dl className="space-y-1 text-sm leading-relaxed text-navy-500 sm:text-base">
              <div>
                <dt className="sr-only">운영주체</dt>
                <dd>경상남도교육감 후보 송영기 선거캠프</dd>
              </div>
              <div>
                <dt className="sr-only">개인정보 보호책임자</dt>
                <dd>
                  개인정보 보호책임자 박태영 · 010-9770-8603 ·{" "}
                  <a
                    href="mailto:peonedu@naver.com"
                    className="hover:text-navy-900"
                  >
                    peonedu@naver.com
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-10 border-t border-navy-100 pt-6 text-sm text-navy-400">
          © {new Date().getFullYear()} 참좋은교육감 송영기 선거캠프.
        </div>
      </div>
    </footer>
  );
}
