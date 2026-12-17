"use client";
import { useEffect, useState } from "react";
import { restore } from "../lib/storage";
export default function Missing() {
  const [en, lang] = useState(false);
  useEffect(() => {
    try {
      lang(restore().en);
    } catch {}
  }, []);
  return (
    <main
      className="site center"
      dir={en ? "ltr" : "rtl"}
      lang={en ? "en" : "ar"}
    >
      <h1>404</h1>
      <h2>{en ? "Page not found" : "الصفحة غير موجودة"}</h2>
      <a href="/">{en ? "Return to Honjora" : "العودة إلى حنجرة"}</a>
    </main>
  );
}
