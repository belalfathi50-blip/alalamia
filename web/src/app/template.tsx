"use client";
import { useEffect, useState, type ReactNode } from "react";

let navigated = false;

/** انتقال خفيف بين الصفحات. لا يعمل في أول تحميل حتى لا يؤخر ظهور المحتوى. */
export default function Template({ children }: { children: ReactNode }) {
  const [animate] = useState(() => navigated);
  useEffect(() => { navigated = true; }, []);
  return <div className={animate ? "page-in" : undefined}>{children}</div>;
}
