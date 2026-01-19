# Next.js 16 Starter with i18n

2026년 최신 안정 버전으로 구성된 다국어 지원 Next.js 프로젝트 스타터입니다.

## 🚀 기술 스택

- **Next.js 16** - Active LTS 버전
- **React 19.2.3** - 최신 안정 버전 (보안 패치 포함)
- **TypeScript 5** - 최신 타입 시스템
- **Tailwind CSS 4** - 최신 유틸리티 CSS 프레임워크
- **next-intl** - App Router 최적화 i18n 라이브러리
- **Biome** - 빠른 린터 및 포매터
- **Husky** - Git hooks 관리

## 🌍 다국어 지원

이 프로젝트는 `next-intl`을 사용하여 다국어를 지원합니다.

### 지원 언어
- 한국어 (ko) - 기본 언어
- 영어 (en)

### URL 구조
- `/` - 한국어 (기본)
- `/ko` - 한국어 (명시적)
- `/en` - 영어

### 번역 추가하기

1. `messages/ko.json` 또는 `messages/en.json` 파일에 번역 추가:

```json
{
  "HomePage": {
    "title": "제목"
  }
}
```

2. 컴포넌트에서 사용:

```tsx
import { useTranslations } from 'next-intl'

export default function Component() {
  const t = useTranslations('HomePage')
  return <h1>{t('title')}</h1>
}
```

### 새 언어 추가하기

1. `src/i18n/routing.ts`의 `locales` 배열에 언어 코드 추가:

```typescript
export const routing = defineRouting({
  locales: ['ko', 'en', 'ja'], // 일본어 추가
  defaultLocale: 'ko',
})
```

2. `messages/ja.json` 파일 생성

3. `src/middleware.ts`의 `matcher`에 언어 코드 추가:

```typescript
export const config = {
  matcher: ['/', '/(ko|en|ja)/:path*'],
}
```

## 📦 설치

```bash
npm install
```

## 🛠️ 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 결과를 확인하세요.

## 📝 주요 스크립트

- `npm run dev` - 개발 서버 실행
- `npm run build` - 프로덕션 빌드
- `npm run start` - 프로덕션 서버 실행
- `npm run lint` - Biome 린트 검사
- `npm run format` - Biome 코드 포맷팅

## 📂 프로젝트 구조

```
next-js-starter/
├── src/
│   ├── app/
│   │   ├── [locale]/          # 다국어 라우팅
│   │   │   ├── layout.tsx     # 로케일별 레이아웃
│   │   │   └── page.tsx       # 홈 페이지
│   │   └── globals.css        # 전역 스타일
│   ├── components/
│   │   └── LanguageSwitcher.tsx  # 언어 전환 컴포넌트
│   ├── i18n/
│   │   ├── request.ts         # next-intl 설정
│   │   └── routing.ts         # 라우팅 설정
│   └── middleware.ts          # i18n 미들웨어
├── messages/
│   ├── ko.json                # 한국어 번역
│   └── en.json                # 영어 번역
├── next.config.ts             # Next.js 설정
├── tsconfig.json              # TypeScript 설정
└── package.json               # 의존성 관리
```

## 🔒 보안 사항

- React 19.2.3은 CVE-2025-55182 (React2Shell) 취약점이 패치된 버전입니다.
- Node.js 20.9 이상을 권장합니다.

## 📚 추가 정보

- [Next.js 문서](https://nextjs.org/docs)
- [React 문서](https://react.dev)
- [next-intl 문서](https://next-intl-docs.vercel.app/)
- [Tailwind CSS 문서](https://tailwindcss.com/docs)
- [Biome 문서](https://biomejs.dev/)

## 🎨 커스터마이징

필요에 따라 다음 라이브러리들을 추가할 수 있습니다:

- **상태 관리**: Zustand, Redux Toolkit, Jotai
- **데이터 페칭**: TanStack Query (React Query), SWR
- **UI 컴포넌트**: shadcn/ui, Material-UI, Mantine
- **폼 관리**: React Hook Form, Formik
- **테스팅**: Jest, Playwright, Cypress

## 📄 라이선스

MIT
