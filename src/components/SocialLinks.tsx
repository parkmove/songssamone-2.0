import { Facebook, Instagram, Youtube } from "lucide-react";
import type { ComponentType, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const NaverBlogIcon = (props: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    {...props}
  >
    <path d="M3 3v18h18V3H3zm14.39 14.86h-2.7l-3.61-5.39v5.39H8.41V6.13h2.66l3.61 5.4V6.13h2.7v11.73z" />
  </svg>
);

const ThreadsIcon = (props: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    {...props}
  >
    <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.78 3.631 2.695 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291 1.07-.06 2.071-.014 2.998.144-.123-.764-.376-1.371-.762-1.81-.526-.601-1.345-.907-2.433-.907-.93 0-1.972.262-2.797.778l-1.193-1.747c1.046-.659 2.41-1.043 3.99-1.043 1.732 0 3.142.547 4.196 1.628.99 1.014 1.532 2.45 1.622 4.288.404.183.812.41 1.214.683 1.4.95 2.169 2.262 2.234 3.793.077 1.836-.523 3.466-1.747 4.74-1.62 1.687-3.804 2.547-6.78 2.587zm-2.61-9.566c-.78.044-1.413.245-1.834.583-.348.281-.518.626-.494 1.001.026.461.275.79.79 1.04.45.218 1.045.32 1.692.288 1.252-.061 2.235-.535 2.847-1.37.443-.603.738-1.42.876-2.43-.95-.176-1.94-.235-2.94-.176z" />
  </svg>
);

export type SocialLink = {
  name: string;
  href: string;
  Icon: ComponentType<IconProps>;
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "페이스북",
    href: "https://www.facebook.com/songyk1965/",
    Icon: Facebook,
  },
  {
    name: "인스타그램",
    href: "https://www.instagram.com/victory_song26/",
    Icon: Instagram,
  },
  {
    name: "유튜브",
    href: "https://www.youtube.com/@%EC%86%A1%EC%98%81%EA%B8%B02026",
    Icon: Youtube,
  },
  {
    name: "쓰레드",
    href: "https://www.threads.com/@victory_song26/",
    Icon: ThreadsIcon,
  },
  {
    name: "네이버 블로그",
    href: "https://blog.naver.com/yongkissam",
    Icon: NaverBlogIcon,
  },
];

type Props = {
  variant?: "default" | "inverted";
  size?: "sm" | "md";
  className?: string;
};

export default function SocialLinks({
  variant = "default",
  size = "md",
  className,
}: Props) {
  const sizeClasses = size === "sm" ? "h-9 w-9" : "h-10 w-10";
  const iconSize = size === "sm" ? "h-4 w-4" : "h-5 w-5";
  const colorClasses =
    variant === "inverted"
      ? "border-white/20 bg-transparent text-white hover:border-white hover:bg-white hover:text-navy-900"
      : "border-navy-100 bg-white text-navy-500 hover:border-navy-300 hover:bg-navy-50 hover:text-navy-900";

  return (
    <ul className={"flex flex-wrap gap-2 " + (className ?? "")}>
      {SOCIAL_LINKS.map(({ name, href, Icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`송영기 ${name}`}
            title={name}
            className={`inline-flex items-center justify-center rounded-full border transition-colors ${sizeClasses} ${colorClasses}`}
          >
            <Icon className={iconSize} />
          </a>
        </li>
      ))}
    </ul>
  );
}
