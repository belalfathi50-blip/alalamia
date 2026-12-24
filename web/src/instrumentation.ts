import type { Instrumentation } from "next";

/** أخطاء السيرفر بصيغة JSON، فتظهر قابلة للبحث في Vercel Logs. يمكن ربط Sentry من هنا لاحقاً. */
export const onRequestError: Instrumentation.onRequestError = (error, request, context) => {
  const e = error as Error & { digest?: string };
  console.error(
    JSON.stringify({ event: "request_error", message: e.message, digest: e.digest, path: request.path, method: request.method, route: context.routePath }),
  );
};
