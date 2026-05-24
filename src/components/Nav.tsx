import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { PROPOSAL_FORM_URL, WITH_FORM_URL } from "../lib/seo";

type NavItem = { to: string; label: string; external?: boolean };

const ITEMS: NavItem[] = [
  { to: "/song", label: "송영기는?" },
  { to: "/manifesto", label: "정책공약" },
  { to: PROPOSAL_FORM_URL, label: "도민제안", external: true },
  { to: WITH_FORM_URL, label: "함께하기", external: true },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 transition-shadow ${
        scrolled
          ? "border-b border-navy-100 bg-white/95 shadow-[0_1px_0_rgba(13,18,25,0.04),0_8px_24px_-12px_rgba(13,18,25,0.12)] backdrop-blur"
          : "border-b border-transparent bg-white/85 backdrop-blur"
      }`}
    >
      <div className="mx-auto flex h-[84px] max-w-screen-xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={close}
          className="flex items-center gap-2 text-navy-900"
          aria-label="홈"
        >
          <img
            src="/assets/bi/logo.svg"
            alt="참좋은교육감 송영기"
            className="h-12 w-auto sm:h-14"
          />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {ITEMS.map((item) =>
            item.external ? (
              <a
                key={item.to}
                href={item.to}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full px-4 py-2 text-base font-bold text-navy-700 transition-colors hover:bg-navy-50 hover:text-navy-900"
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-base font-bold transition-colors ${
                    isActive
                      ? "bg-navy-900 text-white"
                      : "text-navy-700 hover:bg-navy-50 hover:text-navy-900"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 rounded-md p-2 text-navy-900 hover:bg-navy-50 md:hidden"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
        >
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-navy-100 bg-white shadow-sm md:hidden">
          <nav className="mx-auto flex max-w-screen-xl flex-col px-3 py-2 sm:px-6">
            {ITEMS.map((item) =>
              item.external ? (
                <a
                  key={item.to}
                  href={item.to}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                  className="rounded-xl px-4 py-4 text-lg font-bold text-navy-900 hover:bg-navy-50"
                >
                  {item.label}
                </a>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={close}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-4 text-lg font-bold ${
                      isActive
                        ? "bg-navy-900 text-white"
                        : "text-navy-900 hover:bg-navy-50"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
