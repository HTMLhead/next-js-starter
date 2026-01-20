import { createNavigation } from "next-intl/navigation";
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ko", "en"],
  defaultLocale: "ko",

  localePrefix: "always",
}) as any;

// 타입 안전한 네비게이션 함수
export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);
