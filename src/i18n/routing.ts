import { createNavigation } from "next-intl/navigation";
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // 지원할 언어 목록
  locales: ["ko", "en"],

  // 기본 언어
  defaultLocale: "ko",

  // URL에 기본 언어를 표시하지 않음 (예: /ko 대신 /)
  localePrefix: "as-needed",
});

// 타입 안전한 네비게이션 함수
export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);
