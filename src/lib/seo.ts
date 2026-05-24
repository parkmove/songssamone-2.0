export const SITE_NAME = "참좋은교육감 송영기";
export const SITE_URL = "https://songssam.one";

/** 외부 지지선언 폼 (Google Forms) — 사이트 내 모든 "함께하기/지지선언" 버튼이 여기로 */
export const WITH_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSe0Vqy0O_b5U-LiYw5BLayMMU9UJVZfyAbBq3jY3aZlD58nZw/viewform?usp=header";

/** 외부 도민제안 폼 (Google Forms) — 사이트 내 모든 "도민제안" 버튼이 여기로 */
export const PROPOSAL_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfC-6CKpIfLiMXtRdBo3GjBaIEJdhV2T6iz3o9zVBVwNr-pLg/viewform?usp=sharing&ouid=101610131402535917348";
export const SITE_DESCRIPTION =
  "경남교육, 아이가 먼저다. 경남교육감 후보 송영기의 온라인 정책공약집.";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

export type SeoMeta = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noindex?: boolean;
};

export function buildTitle(title?: string): string {
  if (!title) return SITE_NAME;
  return `${title} · ${SITE_NAME}`;
}

export function canonicalUrl(path?: string): string {
  if (!path) return SITE_URL;
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
