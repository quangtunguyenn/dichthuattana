"use client";

import Image from "next/image";
import { Navigation } from "lucide-react";
import { useState } from "react";
import type { Dictionary } from "@/content/types";
import { mapLink, site, type OfficeKey } from "@/content/site";
import { Reveal, useInView } from "./motion";
import { Container, SectionHeading } from "./ui";
import { VN_PATH, VN_VIEWBOX, vnPoint } from "./vietnam-map";

const [, , VW, VH] = VN_VIEWBOX.split(" ").map(Number);

// Toạ độ (kinh độ, vĩ độ) của từng văn phòng
const coords: Record<OfficeKey, [number, number]> = {
  hanoi: [105.81, 21.03],
  danang: [108.22, 16.06],
  hcm: [106.68, 10.79],
};
const pos = (k: OfficeKey) => {
  const [x, y] = vnPoint(...coords[k]);
  return { x, y, left: `${(x / VW) * 100}%`, top: `${(y / VH) * 100}%` };
};

// Cụm đảo: vài chấm nhỏ quanh tâm
const cluster = (lon: number, lat: number, pts: [number, number][]) => {
  const [cx, cy] = vnPoint(lon, lat);
  return pts.map(([dx, dy]) => [cx + dx, cy + dy] as const);
};
const paracel = cluster(112, 16.5, [[0, 0], [9, -5], [16, 4], [6, 9], [-8, 6], [22, -3]]);
const spratly = cluster(114, 9.9, [[0, 0], [10, 7], [-9, 10], [4, -10], [18, -4], [-14, -6], [12, 18], [-4, 20]]);

export function OfficeMap({ t }: { t: Dictionary }) {
  const n = t.network;
  const [active, setActive] = useState<OfficeKey | null>(null);
  const [mapRef, shown] = useInView<HTMLDivElement>(0.35);
  const hn = pos("hanoi"), dn = pos("danang"), hcm = pos("hcm");
  const route = `M${hn.x} ${hn.y} Q ${hn.x + 120} ${hn.y + 90} ${dn.x} ${dn.y} Q ${dn.x + 30} ${dn.y + 130} ${hcm.x} ${hcm.y}`;

  return (
    <section id="van-phong" className="overflow-x-clip bg-white py-16 lg:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <Reveal>
            <SectionHeading eyebrow={n.eyebrow} title={n.title} subtitle={n.subtitle} />
          </Reveal>
          <ol className="mt-9 space-y-4">
            {site.offices.map((o, i) => (
              <Reveal as="li" key={o.key} delay={i * 120}>
                <div
                  onMouseEnter={() => setActive(o.key)}
                  onMouseLeave={() => setActive(null)}
                  className={`group flex gap-4 rounded-xl border bg-white p-5 transition-all duration-300 ${
                    active === o.key ? "border-brand/50 shadow-lg shadow-blue-900/5" : "border-line"
                  }`}
                >
                  <span
                    className={`flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors ${
                      active === o.key ? "bg-brand text-white" : "bg-blue-50 text-blue"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold tracking-wider text-brand uppercase">{n.regions[o.key]}</p>
                    <p className="mt-0.5 text-lg font-bold text-blue-900">{t.contact.offices[o.key]}</p>
                    <p className="mt-1 text-[15px] text-muted">{o.address}</p>
                  </div>
                  <a
                    href={mapLink(o.address)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 self-start text-sm font-semibold text-blue hover:text-brand"
                  >
                    <Navigation className="size-4" aria-hidden />
                    <span className="max-sm:sr-only">{t.contact.directions}</span>
                  </a>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal from="right">
          <div
            ref={mapRef}
            className="relative overflow-hidden rounded-3xl bg-linear-to-br from-blue-900 via-blue-900 to-blue-950 px-6 py-8 sm:px-10 sm:py-10"
          >
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.09)_1px,transparent_1px)] bg-size-[18px_18px]" />
            <div aria-hidden className="absolute -top-24 -right-24 size-80 animate-glow rounded-full bg-blue/40 blur-3xl" />

            <div className="relative mx-auto w-full max-w-[440px]" style={{ aspectRatio: `${VW} / ${VH}` }}>
              <svg viewBox={VN_VIEWBOX} className="absolute inset-0 size-full overflow-visible" role="img" aria-label={n.mapLabel}>
                <path d={VN_PATH} className="fill-white/12 stroke-white/50" strokeWidth={1} strokeLinejoin="round" />
                {[...paracel, ...spratly].map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r={2.2} className="fill-white/60" />
                ))}
                <text x={paracel[0][0] - 14} y={paracel[0][1] + 26} className="fill-white/60 text-[13px] font-medium">
                  {n.paracel}
                </text>
                <text x={spratly[0][0] - 52} y={spratly[0][1] + 40} className="fill-white/60 text-[13px] font-medium">
                  {n.spratly}
                </text>
                <text x={VW * 0.62} y={VH * 0.66} className="fill-white/25 text-[20px] font-semibold tracking-[0.25em] uppercase">
                  {n.sea}
                </text>

                {/* Tuyến nối 3 văn phòng, vẽ dần khi cuộn tới */}
                <path
                  d={route}
                  pathLength={1}
                  fill="none"
                  className="stroke-[#ff6b6f] transition-[stroke-dashoffset] delay-500 duration-[1800ms] ease-out"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeDasharray="1 1"
                  strokeDashoffset={shown ? 0 : 1}
                />
                <path d={route} fill="none" className="stroke-white/40" strokeWidth={1} strokeDasharray="3 6" />
                {/* Chấm sáng chạy dọc tuyến */}
                <circle r={4} className="fill-white">
                  <animateMotion dur="5s" repeatCount="indefinite" path={route} keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="linear" />
                </circle>
                <circle r={9} className="fill-white/25">
                  <animateMotion dur="5s" repeatCount="indefinite" path={route} keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="linear" />
                </circle>
              </svg>

              {(["hanoi", "danang", "hcm"] as const).map((k, i) => {
                const p = pos(k);
                const on = active === k;
                const labelLeft = k === "danang";
                return (
                  <div
                    key={k}
                    className={`absolute transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
                      shown ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0"
                    }`}
                    style={{ left: p.left, top: p.top, transitionDelay: shown ? `${300 + i * 250}ms` : "0ms" }}
                    onMouseEnter={() => setActive(k)}
                    onMouseLeave={() => setActive(null)}
                  >
                    <span aria-hidden className="absolute top-0 left-0 size-12 -translate-1/2 animate-ping rounded-full bg-brand/40 [animation-duration:2.2s]" />
                    <span
                      className={`absolute top-0 left-0 flex size-11 -translate-1/2 items-center justify-center rounded-full bg-white shadow-lg shadow-brand/40 ring-3 ring-brand transition-transform duration-300 ${
                        on ? "scale-125" : ""
                      }`}
                    >
                      <Image src="/Tan-A-favicon-full/favicon-192.png" alt="" width={44} height={44} className="size-9 object-contain" />
                    </span>
                    <span
                      className={`absolute top-0 -translate-y-1/2 rounded-lg px-3 py-1.5 text-sm font-bold whitespace-nowrap shadow-xl transition-colors duration-300 ${
                        labelLeft ? "right-8" : "left-8"
                      } ${on ? "bg-brand text-white" : "bg-white text-blue-900"}`}
                    >
                      {t.contact.offices[k]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
