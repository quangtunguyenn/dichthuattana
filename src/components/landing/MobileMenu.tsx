"use client";

import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import type { Dictionary } from "@/content/types";
import { site } from "@/content/site";
import { ZaloMono } from "./brand-icons";
import { Logo } from "./ui";

/** Menu mobile dạng ngăn kéo trượt từ phải, có lớp phủ mờ phía sau. */
export function MobileMenu({ nav }: { nav: Dictionary["nav"] }) {
  const [open, setOpen] = useState(false);
  // Chỉ render ngăn kéo sau khi có DOM (portal ra body để không bị header backdrop-blur giam vị trí)
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const ease = "duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]";

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={nav.menu}
        className="flex size-10 items-center justify-center rounded-lg border border-line text-blue-900"
      >
        <Menu className="size-5" />
      </button>

      {mounted &&
        createPortal(
          <>
            {/* Lớp phủ */}
            <div
              aria-hidden
              onClick={() => setOpen(false)}
              className={`fixed inset-0 z-50 bg-blue-950/50 backdrop-blur-[2px] transition-opacity ${ease} ${
                open ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            />

            {/* Ngăn kéo */}
            <nav
              id="mobile-nav"
              aria-label={nav.menu}
              aria-hidden={!open}
              inert={!open}
              className={`fixed inset-y-0 right-0 z-50 flex w-[min(86vw,360px)] flex-col bg-white shadow-2xl shadow-blue-950/30 transition-transform will-change-transform ${ease} ${
                open ? "translate-x-0" : "translate-x-full"
              }`}
            >
              <div className="flex h-18 items-center justify-between border-b border-line px-5">
                <Logo className="h-10 w-auto" />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={nav.close}
                  className="flex size-10 items-center justify-center rounded-lg border border-line text-blue-900 transition-colors hover:border-brand hover:text-brand"
                >
                  <X className="size-5" />
                </button>
              </div>

              <ul className="flex-1 overflow-y-auto px-5 py-3">
                {nav.items.map((item, i) => (
                  <li
                    key={item.href}
                    className={`transition-all ${ease} ${open ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}
                    style={{
                      transitionDelay: open ? `${120 + i * 50}ms` : "0ms",
                    }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between border-b border-line py-4 text-[17px] font-semibold text-blue-900"
                    >
                      {item.label}
                      <ArrowRight className="size-4 text-muted transition-all group-hover:translate-x-1 group-hover:text-brand" />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="space-y-3 border-t border-line p-5">
                <a
                  href={`tel:${site.hotline.tel}`}
                  className="flex items-center justify-center gap-2 rounded-lg bg-cta py-3.5 font-semibold text-white"
                >
                  <Phone className="size-4.5" /> {site.hotline.display}
                </a>
                <a
                  href={site.zalo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg py-3.5 font-semibold text-blue-900 ring-1 ring-line"
                >
                  <ZaloMono className="size-5" /> Zalo
                </a>
              </div>
            </nav>
          </>,
          document.body,
        )}
    </div>
  );
}
