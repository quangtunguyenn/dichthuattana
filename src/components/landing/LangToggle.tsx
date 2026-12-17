"use client";

import type { Locale } from "@/content/types";
import { FlagUK, FlagVN } from "./brand-icons";

const options: { value: Locale; full: string; Flag: typeof FlagVN }[] = [
  { value: "vi", full: "Tiếng Việt", Flag: FlagVN },
  { value: "en", full: "English", Flag: FlagUK },
];

/** Nút chuyển ngôn ngữ Việt/Anh ngay trên trang, không tải lại. */
export function LangToggle({
  locale,
  onChange,
  label,
  dark = false,
}: {
  locale: Locale;
  onChange: (l: Locale) => void;
  label: string;
  dark?: boolean;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`inline-flex shrink-0 rounded-lg p-0.5 text-sm font-semibold ${
        dark ? "bg-white/10 ring-1 ring-white/20" : "bg-soft ring-1 ring-line"
      }`}
    >
      {options.map((o) => {
        const active = o.value === locale;
        return (
          <button
            key={o.value}
            type="button"
            lang={o.value}
            title={o.full}
            aria-pressed={active}
            onClick={() => onChange(o.value)}
            aria-label={o.full}
            className={`flex items-center rounded-md px-2 py-1.5 transition-all ${
              active
                ? dark
                  ? "bg-white/20 shadow-sm"
                  : "bg-white shadow-sm ring-1 ring-line"
                : "opacity-45 grayscale-[60%] hover:opacity-100 hover:grayscale-0"
            }`}
          >
            <o.Flag className="h-4 w-6 overflow-hidden rounded-[3px] shadow-[0_0_0_1px_rgba(0,0,0,0.08)]" />
          </button>
        );
      })}
    </div>
  );
}
