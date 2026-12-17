"use client";

import { useCallback, useEffect, useState } from "react";
import { en } from "@/content/en";
import { vi } from "@/content/vi";
import type { Dictionary, Locale } from "@/content/types";

const STORAGE_KEY = "tana-locale";
const dictionaries: Record<Locale, Dictionary> = { vi, en };

/**
 * Ngôn ngữ của trang: mặc định tiếng Việt (HTML render sẵn bằng tiếng Việt),
 * sau đó lấy theo ?lang=en trên URL hoặc lựa chọn lần trước của khách.
 */
export function useLocale() {
  const [locale, setLocaleState] = useState<Locale>("vi");

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    const saved = fromUrl ?? localStorage.getItem(STORAGE_KEY);
    // Đồng bộ với lựa chọn đã lưu trong trình duyệt sau khi hydrate
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved === "en" || saved === "vi") setLocaleState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = dictionaries[locale].meta.title;
  }, [locale]);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    localStorage.setItem(STORAGE_KEY, l);
  }, []);

  return { locale, setLocale, t: dictionaries[locale] };
}
