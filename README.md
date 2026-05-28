# songssam.one 2.0

참좋은교육감 송영기 · 경상남도교육감 후보 공식 웹사이트.

## 스택

- Vite 7 + React 19 + TypeScript 5.9 (SPA)
- Tailwind CSS v4
- motion (스크롤·페이지 모션)
- react-router-dom 7
- SUIT Variable / GounBatang(/song 전용 명조)

게시판이나 백엔드를 두지 않습니다.
도민제안·지지선언 등 참여 기능은 외부 Google Forms로 위임합니다.

## 개발

```bash
nvm use            # .nvmrc 에 명시된 Node 사용
npm install
npm run dev        # http://localhost:5173
npm run build      # 프로덕션 빌드 → dist/
npm run preview    # 빌드 결과 미리보기
npm run typecheck  # 타입 체크만
```

## 배포

[DEPLOY.md](./DEPLOY.md) 참고. **Cloudflare Pages 무료 호스팅 + GitHub repo 자동 연동**으로 운영합니다.

## 폴더

```
src/
├── components/   Layout · Nav · Footer · Seo · ShareButtons · SocialLinks ...
├── content/      manifesto.ts · profile.ts (정책·이력 데이터)
├── lib/          motion variants · seo 상수 (WITH_FORM_URL, PROPOSAL_FORM_URL)
├── pages/        HomePage · ManifestoPage · SongPage · Terms · Privacy · 404 ...
├── App.tsx
└── main.tsx

public/
├── assets/
│   ├── bi/       logo.svg · stamp.svg · 가로 로고 라이트/다크
│   ├── photo/    인물 사진 (WebP)
│   └── data/     kidnameset.json
├── icon-*.png    PWA 아이콘
├── apple-touch-icon.png
├── favicon-*.png
├── og-image.png  · og-square.png
├── sitemap.xml
├── robots.txt
├── site.webmanifest
└── _redirects    SPA fallback (Cloudflare Pages)
```

## 외부 의존

- 도민제안: `PROPOSAL_FORM_URL` (Google Forms)
- 지지선언: `/withsong` (사이트 내부, 외부 의존 없음 — 브라우저 Canvas로 카드 합성, Web Share API로 공유)
- 폰트: jsdelivr CDN (SUIT Variable, GounBatang)

## SSOT

- [PLAN.md](./PLAN.md) — 마스터 플랜
- [PROGRESS.md](./PROGRESS.md) — 진행 체크리스트
- [HANDOFF.md](./HANDOFF.md) — 세션 인계
- [!Forwork/](./!Forwork/) — 사용자 자료 (정책·프로필·디자인 자산)
