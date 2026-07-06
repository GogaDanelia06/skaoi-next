import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Next.js 16 renamed the `middleware` convention to `proxy` (Node.js runtime).
// next-intl's request handler works unchanged as the default export here.
export default createMiddleware(routing);

export const config = {
  // Skip all internal paths (_next), API routes, and files with an extension
  // (e.g. images in /img). Everything else gets locale-prefixed.
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
