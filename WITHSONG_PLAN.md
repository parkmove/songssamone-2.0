# /withsong 지지선언 페이지 기획

작성일: 2026-05-27
작성자: Claude (박태영 확인 대기)

---

## 1. 목표

기존 `/fair`(Supabase 사진 게시판)를 떼어내고, **시민이 직접 만들어 바로 공유하는 지지선언 카드** 생성기로 전환한다.

- 게시판/관리자 승인 없음. 서버 저장 안 함.
- 사용자가 자기 사진 한 장 → 캠프 프레임이 씌워진 1080×1350 카드 1장 생성 → 다운로드 / 카카오톡 공유.
- 모바일 우선. PC에서도 동작.

---

## 2. URL 및 라우팅 변경

| 변경 전 | 변경 후 |
|---|---|
| `/fair` (FairPage) | `/withsong` (WithSongPage) |
| `/fair/admin` (AdminPage, Supabase 관리) | **삭제** |

- `src/App.tsx`에서 `/fair`, `/fair/admin` 라우트 제거 → `/withsong` 라우트 추가.
- `src/pages/FairPage.tsx`, `src/pages/AdminPage.tsx`는 삭제.
- `src/lib/supabase.ts`도 다른 곳에서 안 쓰면 삭제 (확인 후).
- Header/Footer 등 다른 위치의 `/fair` 링크 → `/withsong`으로 일괄 치환.
- `public/sitemap.xml`, `public/robots.txt`도 점검.

---

## 3. 화면 흐름 (단일 페이지, 다이얼로그 없음)

기존 FairPage는 "갤러리 + 업로드 다이얼로그" 구조였지만, /withsong은 갤러리가 없으므로 **한 화면에서 1) 사진 선택 → 2) 크롭 → 3) 결과 미리보기 + 공유** 흐름으로 전환.

### 3.1. Hero (상단)
- 타이틀: "지지선언, 한 장으로 함께해주세요."
- 부제: 정중 평서체 카피 1~2줄 (예: "사진 한 장에 마음을 담아 친구에게 전해주세요.")
- 컬러: navy-900 배경 + yellow-brand 강조, SUIT 700 (메모리 톤 가이드 준수)

### 3.2. 입력 영역
1. 사진 선택 (기존 react-easy-crop 그대로 활용, aspect=1)
2. 정방형으로 크롭
3. **(선택) 이름 입력** — 프레임 디자인에 이름 자리가 있으면 합성, 없으면 생략 → **사용자 결정 필요**

### 3.3. 결과 영역
- 1080×1350 캔버스 합성 결과를 화면에 표시 (다운 스케일된 미리보기)
- 버튼 2개:
  - **이미지 저장** — `<a download>`로 PNG 다운로드
  - **카카오톡 공유** — Web Share API 우선, 미지원 시 fallback

---

## 4. 이미지 합성 (Canvas)

### 4.1. 최종 출력 사양
- 캔버스 크기: **1080 × 1350 px**
- 포맷: PNG (프레임 투명도 보존)

### 4.2. 합성 순서
```
1) 1080×1350 캔버스 생성
2) 사용자 정방형 사진을 [지정된 좌표]에 1080×1080 또는 그보다 작은 크기로 drawImage
3) 그 위에 1080×1350 프레임 PNG를 drawImage(0, 0)
4) (옵션) 이름 텍스트 drawText
5) toBlob('image/png')
```

### 4.3. **결정 필요: 사진 배치 영역**
프레임 디자인이 정해져야 사진을 어디에 어떻게 넣을지 확정된다. 옵션 예시:

- **A. Top-Fit**: 캔버스 (0,0) ~ (1080,1080)에 사진, 하단 270px은 프레임의 슬로건/이름 영역
- **B. Center**: 사진을 가운데 두고 위·아래 프레임 띠
- **C. Frame Hole**: 프레임 PNG에 투명 구멍이 뚫려 있고, 사진을 그 구멍에 맞게 위치

→ 박태영님이 **프레임 PNG 시안**을 주시면 좌표를 그에 맞춰 정합니다.

### 4.4. 프레임 PNG 위치
- `public/withsong-frame.png` (1080×1350, 투명 배경)
- 또는 `src/assets/withsong-frame.png` 후 import

---

## 5. 카카오톡 공유 방식

세 가지 안 중 택1:

### 안 1. **Web Share API (권장)**
- `navigator.share({ files: [imageFile] })`
- 모바일 사파리/크롬에서 시스템 공유 시트 → 카카오톡 선택 가능
- PC/일부 브라우저 미지원 → fallback으로 다운로드만 노출
- **장점**: 카카오 SDK 키 발급 불필요, 가장 간단
- **단점**: PC에서는 카톡 공유 버튼이 안 보임

### 안 2. **Kakao JavaScript SDK**
- `VITE_KAKAO_JS_KEY` 환경변수 필요 (developers.kakao.com 앱 등록)
- `Kakao.Share.uploadImage()`로 blob 업로드 → `Kakao.Share.sendDefault()`
- **장점**: PC에서도 공유 가능 (카톡 PC 앱으로 전송)
- **단점**: SDK 키 발급/도메인 등록 필요, 카카오 서버에 이미지 업로드됨

### 안 3. **하이브리드**
- 모바일: Web Share API
- PC: 카카오 SDK
- → 코드 복잡도 ↑

→ **권장: 안 1 (Web Share API)**. 어차피 지지선언 카드는 모바일에서 만들고 카톡으로 보내는 게 주 시나리오라고 봄. PC 사용자는 "이미지 저장" 후 카톡 PC앱에 직접 첨부.

---

## 6. 삭제/유지 항목 정리

### 삭제
- `src/pages/FairPage.tsx`
- `src/pages/AdminPage.tsx`
- `src/lib/supabase.ts` (다른 곳에서 안 쓴다는 전제)
- `@supabase/supabase-js`, `@marsidev/react-turnstile` 패키지 (확인 후)
- `supabase/` 폴더 (마이그레이션 파일)
- `.env.example`의 supabase/turnstile 항목

### 유지
- `react-easy-crop` (정방형 크롭 그대로 사용)
- 페이지 톤/디자인 시스템 (navy/cyan/yellow 3색, SUIT 700)

### 신규
- `src/pages/WithSongPage.tsx`
- `public/withsong-frame.png` (사용자 제공)

---

## 7. 박태영님께 확인 요청 (코드 작성 전 합의 필요)

1. **프레임 PNG 시안**: 1080×1350 투명 배경 PNG 한 장. 사진이 들어갈 자리(좌표·크기)도 함께.
2. **이름 합성 여부**: 프레임에 이름 자리를 만들어 텍스트로 합성할지, 사진만 넣을지.
3. **카카오 공유 방식**: Web Share API(권장) vs Kakao SDK vs 하이브리드.
4. **/fair 흔적 완전 제거 OK?**: AdminPage, supabase.ts, supabase/ 폴더 통째로 정리.
5. **헤더/푸터 내비게이션 노출**: `/withsong`을 헤더 메뉴에 새로 노출할지, 별도 진입 동선만 둘지.

확인 주시면 코드 작업 시작합니다.
