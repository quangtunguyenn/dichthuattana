"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

// Hiệu ứng cuộn chạy bằng IntersectionObserver + CSS transition.
// Theo yêu cầu: KHÔNG kiểm tra prefers-reduced-motion, hiệu ứng luôn chạy.

type IOCallback = (entry: IntersectionObserverEntry) => void;
const observers = new Map<string, { io: IntersectionObserver; cbs: Map<Element, IOCallback> }>();

/**
 * Một IntersectionObserver dùng chung cho mọi phần tử có cùng tuỳ chọn, thay vì mỗi phần tử
 * một observer (trang có hàng chục khối Reveal) -> ít đối tượng, ít callback rời rạc mỗi frame.
 */
function observe(el: Element, threshold: number, rootMargin: string, cb: IOCallback) {
  const key = `${threshold}|${rootMargin}`;
  let entry = observers.get(key);
  if (!entry) {
    const cbs = new Map<Element, IOCallback>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) cbs.get(e.target)?.(e);
      },
      { threshold, rootMargin },
    );
    entry = { io, cbs };
    observers.set(key, entry);
  }
  const { io, cbs } = entry;
  cbs.set(el, cb);
  io.observe(el);
  return () => {
    cbs.delete(el);
    io.unobserve(el);
  };
}

/** Trả về true khi phần tử đã đi vào khung nhìn (chỉ kích hoạt một lần). */
export function useInView<T extends Element>(threshold = 0.25, rootMargin = "0px 0px -10% 0px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const stop = observe(el, threshold, rootMargin, (entry) => {
      if (entry.isIntersecting) {
        setInView(true);
        stop();
      }
    });
    return stop;
  }, [threshold, rootMargin]);

  return [ref, inView] as const;
}

const hidden = {
  up: "translate-y-8",
  left: "-translate-x-12",
  right: "translate-x-12",
  none: "",
};

export type RevealFrom = keyof typeof hidden;

/** Class cho phần tử ẩn/hiện theo cuộn. Dùng khi một khối điều khiển nhiều phần tử con. */
export function revealClass(shown: boolean, from: RevealFrom = "up") {
  return `reveal transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
    shown ? "opacity-100 translate-x-0 translate-y-0" : `opacity-0 ${hidden[from]}`
  }`;
}

export function Reveal({
  as: Tag = "div",
  from = "up",
  delay = 0,
  className = "",
  children,
}: {
  as?: "div" | "li" | "article";
  from?: RevealFrom;
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const [ref, shown] = useInView<HTMLDivElement>();
  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement & HTMLLIElement>}
      style={{ transitionDelay: shown ? `${delay}ms` : "0ms" }}
      className={`${revealClass(shown, from)} ${className}`}
    >
      {children}
    </Tag>
  );
}

/** Số đếm tăng dần từ 0 đến `end` khi cuộn tới. */
export function CountUp({
  end,
  suffix = "",
  duration = 1800,
  locale = "vi",
  className = "",
}: {
  end: number;
  suffix?: string;
  duration?: number;
  locale?: string;
  className?: string;
}) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.6, "0px");
  // HTML render sẵn số cuối (cho SEO / không có JS); khi chưa tới thì về 0 để đếm.
  const [value, setValue] = useState(end);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || started.current) return;
    const r = el.getBoundingClientRect();
    if (r.top > window.innerHeight) setValue(0);
  }, [ref]);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(end * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, end, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {value.toLocaleString(locale === "vi" ? "vi-VN" : "en-US")}
      {suffix}
    </span>
  );
}

/**
 * Hiệu ứng gắn theo vị trí cuộn: ghi biến CSS `--p` (0 → 1) lên phần tử, có làm mượt (lerp)
 * nên chuyển động trôi theo con lăn thay vì giật từng nấc. Không re-render React.
 *  - start: vị trí đỉnh phần tử (tỉ lệ chiều cao màn hình) khi --p = 0
 *  - end:   vị trí đỉnh phần tử khi --p = 1
 *  - through: true thì --p chạy suốt chiều cao phần tử (đỉnh chạm start → đáy chạm start)
 */
export function useScrollProgress<T extends HTMLElement>(start = 1, end = 0.25, through = false, smooth = 0.14) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let target = 0;
    let current = -1;
    let raf = 0;

    const measure = () => {
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      const p = (vh * start - r.top) / (through ? Math.max(1, r.height) : vh * (start - end));
      target = Math.min(1, Math.max(0, p));
    };
    const loop = () => {
      current = current < 0 ? target : current + (target - current) * smooth;
      if (Math.abs(target - current) < 0.0005) current = target;
      el.style.setProperty("--p", current.toFixed(4));
      raf = current === target ? 0 : requestAnimationFrame(loop);
    };
    const onScroll = () => {
      measure();
      if (!raf) raf = requestAnimationFrame(loop);
    };

    // Chỉ nghe cuộn khi phần tử ở gần khung nhìn (nới 50% chiều cao màn hình mỗi phía để giá trị
    // kịp bắt kịp trước khi phần tử lộ ra). Ở xa thì không đọc layout mỗi lần cuộn.
    let listening = false;
    const stop = observe(el, 0, "50% 0px", (entry) => {
      onScroll(); // đo lại lần cuối khi ra khỏi vùng, hoặc ngay khi vào vùng
      if (entry.isIntersecting && !listening) {
        listening = true;
        window.addEventListener("scroll", onScroll, { passive: true });
      } else if (!entry.isIntersecting && listening) {
        listening = false;
        window.removeEventListener("scroll", onScroll);
      }
    });

    onScroll();
    window.addEventListener("resize", onScroll);
    return () => {
      stop();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [start, end, through, smooth]);

  return ref;
}

/**
 * Dùng cho khối "ghim" (sticky toàn màn hình): khối ngoài cao hơn màn hình, sân khấu bên trong dính lại.
 *  --q: 0 → 1 khi khối đi từ đáy màn hình lên tới vị trí ghim (dùng cho hiệu ứng mở ảnh)
 *  --p: 0 → 1 trong suốt quãng đang ghim
 * Trả về thêm `step` (0..steps-1) để đổi nội dung theo từng nấc cuộn.
 */
export function usePinnedProgress<T extends HTMLElement>(steps: number, pinTop = 72, smooth = 0.12) {
  const ref = useRef<T>(null);
  const [step, setStep] = useState(0);
  // Đã cuộn qua hết khối: thu gọn khối về cao bằng màn hình để khi cuộn ngược lên không phải đi lại cả chu trình.
  const [passed, setPassed] = useState(false);
  const passedRef = useRef(false);
  const shrinkBy = useRef(0);

  useLayoutEffect(() => {
    const el = ref.current;
    if (passed && el && shrinkBy.current) {
      // Giữ nguyên vị trí mép dưới của khối trên màn hình sau khi thu gọn
      const diff = el.getBoundingClientRect().bottom - shrinkBy.current;
      window.scrollTo({ top: window.scrollY + diff, behavior: "instant" });
      shrinkBy.current = 0;
    }
  }, [passed]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let tp = 0, tq = 0, cp = -1, cq = -1, raf = 0, last = -1;
    const clamp = (v: number) => Math.min(1, Math.max(0, v));

    const measure = () => {
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      if (!passedRef.current && r.bottom < 0) {
        passedRef.current = true;
        shrinkBy.current = r.bottom || -0.01;
        setPassed(true);
      } else if (passedRef.current && r.top > vh) {
        passedRef.current = false;
        setPassed(false);
      }
      tq = clamp((vh - r.top) / Math.max(1, vh - pinTop));
      tp = clamp((pinTop - r.top) / Math.max(1, r.height - (vh - pinTop)));
      const s = Math.min(steps - 1, Math.floor(tp * steps));
      if (s !== last) {
        last = s;
        setStep(s);
      }
    };
    const loop = () => {
      cp = cp < 0 ? tp : cp + (tp - cp) * smooth;
      cq = cq < 0 ? tq : cq + (tq - cq) * smooth;
      if (Math.abs(tp - cp) < 0.0005) cp = tp;
      if (Math.abs(tq - cq) < 0.0005) cq = tq;
      el.style.setProperty("--p", cp.toFixed(4));
      el.style.setProperty("--q", cq.toFixed(4));
      raf = cp === tp && cq === tq ? 0 : requestAnimationFrame(loop);
    };
    const onScroll = () => {
      measure();
      if (!raf) raf = requestAnimationFrame(loop);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [steps, pinTop, smooth]);

  return [ref, step, passed] as const;
}
