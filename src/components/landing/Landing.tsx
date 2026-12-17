"use client";

import Image from "next/image";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Globe,
  MapPin,
  Phone,
} from "lucide-react";
import { useState } from "react";
import type { Dictionary, IconName, Locale } from "@/content/types";
import { mapLink, site, type OfficeKey } from "@/content/site";
import { Icon } from "./Icon";
import { LangToggle } from "./LangToggle";
import { LeadForm } from "./LeadForm";
import { DESKTOP, MediaImage, MOBILE } from "./MediaImage";
import { MobileMenu } from "./MobileMenu";
import {
  CountUp,
  Reveal,
  usePinnedProgress,
  useScrollProgress,
} from "./motion";
import { OfficeMap } from "./OfficeMap";
import { ZaloIcon, ZaloMono } from "./brand-icons";
import { ServiceLink } from "./ServiceLink";
import { useLocale } from "./useLocale";
import { Container, Logo, SectionHeading, btn } from "./ui";

type LangProps = { t: Dictionary; setLocale: (l: Locale) => void };

export function Landing() {
  const { t, setLocale } = useLocale();
  return (
    <>
      <TopBar t={t} />
      <Header t={t} setLocale={setLocale} />
      <main className="pb-16 lg:pb-0">
        <Hero t={t} />
        <QuickForm t={t} />
        <About t={t} />
        <OfficeMap t={t} />
        <Offer t={t} />
        <Marquee t={t} />
        <Services t={t} />
        <ProcessTabs t={t} />
        <CtaBanner t={t} />
        <Purposes t={t} />
        <Pricing t={t} />
        <Gallery t={t} />
        <Faq t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} setLocale={setLocale} />
      <FloatingContact t={t} />
      <JsonLd t={t} />
    </>
  );
}

/* Nền chấm kiểu bản đồ thế giới cho các section tối */
const dotPattern =
  "bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] bg-size-[22px_22px]";

/* ---------- Header ---------- */

function TopBar({ t }: { t: Dictionary }) {
  const tb = t.topbar;
  return (
    <div className="hidden bg-blue-950 text-[13px] text-white/70 md:block">
      <Container className="flex h-10 items-center justify-between gap-6">
        <div className="flex min-w-0 items-center gap-5">
          <span className="shrink-0 font-medium text-white">{tb.services}</span>
          <span className="hidden items-center gap-2 truncate lg:inline-flex">
            <MapPin className="size-3.5 shrink-0 text-[#ff5b60]" aria-hidden />
            {tb.offices}
          </span>
        </div>
        <div className="flex shrink-0 items-center">
          <a
            href={`tel:${site.hotline2.tel}`}
            className="inline-flex items-center gap-2 border-r border-white/15 pr-4 transition-colors hover:text-white"
          >
            <Phone className="size-3.5 text-[#ff5b60]" aria-hidden />
            <span>
              {tb.hotline} <b className="font-semibold text-white">{site.hotline2.display}</b>
            </span>
          </a>
          <a
            href={site.translationSite}
            target="_blank"
            rel="noopener"
            className="hidden items-center gap-1.5 border-r border-white/15 px-4 transition-colors hover:text-white xl:inline-flex"
          >
            <Globe className="size-3.5" aria-hidden />
            dichthuattana.com
          </a>
          <a
            href={site.facebook}
            target="_blank"
            rel="noopener"
            aria-label="Facebook"
            className="ml-4 inline-flex transition-transform hover:scale-110"
          >
            <Image src="/images/communication.png" alt="" width={22} height={22} className="size-5.5" />
          </a>
        </div>
      </Container>
    </div>
  );
}

function Header({ t, setLocale }: LangProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <Container className="relative flex h-18 items-center justify-between gap-4">
        <a href="#" aria-label="Tân Á" className="shrink-0">
          <Logo className="h-11 w-auto" eager />
        </a>
        <nav className="hidden lg:block" aria-label="Main">
          <ul className="flex items-center gap-7 text-[15px] font-medium text-ink">
            {t.nav.items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="transition-colors hover:text-brand"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={`tel:${site.hotline.tel}`}
            className="hidden items-center gap-2.5 xl:flex"
          >
            <span className="flex size-10 items-center justify-center rounded-full bg-brand text-white">
              <Phone className="size-4.5" aria-hidden />
            </span>
            <span className="leading-tight">
              <span className="block text-xs text-muted">{t.nav.hotline}</span>
              <span className="block font-bold text-blue-900">
                {site.hotline.display}
              </span>
            </span>
          </a>
          <a
            href="#lien-he"
            className={`${btn.cta} px-4 py-2.5 whitespace-nowrap max-md:hidden`}
          >
            {t.nav.cta}
          </a>
          <LangToggle
            locale={t.locale}
            onChange={setLocale}
            label={t.nav.switchLabel}
          />
          <MobileMenu nav={t.nav} />
        </div>
      </Container>
    </header>
  );
}

/* ---------- Hero: nội dung trái, ảnh hero bên phải trôi theo cuộn ---------- */

function Hero({ t }: { t: Dictionary }) {
  const h = t.hero;
  const art = useScrollProgress<HTMLDivElement>(0.3, -0.7);
  const [years] = t.stats;
  return (
    <section className="relative isolate overflow-hidden bg-blue-900 text-white">
      {/* Mobile: ảnh hero làm nền mờ */}
      <div aria-hidden className="absolute inset-0 -z-10 lg:hidden">
        <MediaImage
          media={MOBILE}
          src="/images/hero-image.jpg"
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="scale-110 object-cover object-top opacity-25 blur-[6px]"
        />
        <div className="absolute inset-0 bg-linear-to-b from-blue-900/70 via-blue-900/85 to-blue-900" />
      </div>
      <div
        aria-hidden
        className="absolute -top-40 right-[-10%] -z-10 size-[720px] animate-glow rounded-full bg-blue/35 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-56 left-[-12%] -z-10 size-[520px] rounded-full bg-brand/15 blur-3xl"
      />
      <div
        aria-hidden
        className={`absolute inset-0 -z-10 ${dotPattern} mask-[linear-gradient(to_right,black,transparent_70%)]`}
      />

      <Container className="grid min-h-[560px] items-center gap-10 pt-14 pb-36 lg:min-h-[680px] lg:grid-cols-[1.15fr_0.85fr] lg:pt-16 lg:pb-44">
        <div className="max-w-2xl">
          <h1 className="animate-fade-up text-[2.1rem] leading-[1.2] font-extrabold [animation-delay:100ms] sm:text-5xl lg:text-[2.9rem] lg:leading-[1.15] xl:text-[3.3rem]">
            {h.titleLead && <>{h.titleLead} </>}
            <span className="text-[#ff6b6f] sm:whitespace-nowrap">
              {h.titleHighlight}
            </span>{" "}
            {h.titleTail}
          </h1>
          <p className="mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-white/75 [animation-delay:200ms]">
            {h.subtitle}
          </p>
          <div className="mt-9 flex animate-fade-up flex-wrap gap-3 [animation-delay:300ms]">
            <a
              href="#dang-ky"
              className={`${btn.cta} group w-full px-6 py-3.5 uppercase sm:w-auto`}
            >
              {h.ctaPrimary}
              <ArrowRight
                className="size-4.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>
            <a
              href={`tel:${site.hotline.tel}`}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg px-6 py-3.5 font-semibold text-white ring-1 ring-white/30 transition-colors hover:bg-white/10 sm:w-auto"
            >
              <Phone className="size-4.5" aria-hidden />
              {h.ctaCall}: {site.hotline.display}
            </a>
          </div>
          <ul className="mt-10 flex animate-fade-up flex-wrap gap-x-7 gap-y-3 text-sm text-white/85 [animation-delay:400ms]">
            {h.highlights.map((item) => (
              <li key={item.text} className="inline-flex items-center gap-2">
                <Icon name={item.icon} className="size-4.5 text-leaf" />
                {item.text}
              </li>
            ))}
          </ul>

          {/* Mobile/tablet: thẻ ảnh gọn, lấy phần máy bay của ảnh hero */}
          <div aria-hidden className="relative mx-auto mt-12 w-[min(78%,330px)] animate-fade-up [animation-delay:500ms] lg:hidden">
            <div className="animate-float-slow">
              <div className="relative aspect-735/1000 rotate-2 overflow-hidden rounded-3xl shadow-2xl shadow-black/50 ring-1 ring-white/20">
                <MediaImage
                  media={MOBILE}
                  src="/images/hero-image.jpg"
                  alt=""
                  fill
                  // Cùng sizes với ảnh nền mobile ở trên -> cùng URL, trình duyệt chỉ tải một lần
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="absolute bottom-[8%] -left-[14%] flex animate-float items-center gap-3 rounded-xl bg-white px-4 py-2.5 text-ink shadow-xl shadow-black/30 ">
              <span className="flex size-10 items-center justify-center rounded-lg bg-brand text-white">
                <Icon name="award" className="size-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-xl font-bold text-blue-900">
                  {years.value}
                  {years.suffix}
                </span>
                <span className="block text-xs text-muted">{years.label}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Desktop: ảnh hero dạng thẻ, trôi nhẹ và dịch lên theo cuộn */}
        <div
          ref={art}
          aria-hidden
          className="relative hidden animate-fade-in [animation-delay:250ms] lg:block"
        >
          <div
            className="relative mx-auto w-[min(100%,390px)]"
            style={{
              transform: "translate3d(0, calc(var(--p, 0) * -80px), 0)",
            }}
          >
            <div className="animate-float-slow">
              <div className="relative aspect-735/1000 rotate-3 overflow-hidden rounded-[28px] shadow-2xl shadow-black/50 ring-1 ring-white/20">
                <MediaImage
                  media={DESKTOP}
                  src="/images/hero-image.jpg"
                  alt=""
                  fill
                  preload
                  fetchPriority="high"
                  sizes="390px"
                  className="object-cover"
                  style={{
                    transform: "scale(calc(1.04 + var(--p, 0) * 0.08))",
                  }}
                />
              </div>
            </div>
            <div className="absolute bottom-[5%] -left-8 flex animate-float xl:-left-20 items-center gap-3 rounded-xl bg-white px-4 py-3 text-ink shadow-xl shadow-black/25">
              <span className="flex size-11 items-center justify-center rounded-lg bg-brand text-white">
                <Icon name="award" className="size-5.5" />
              </span>
              <span className="leading-tight">
                <span className="block text-2xl font-bold text-blue-900">
                  {years.value}
                  {years.suffix}
                </span>
                <span className="block text-xs text-muted">{years.label}</span>
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------- Thanh đăng ký nhanh, đè lên mép dưới hero ---------- */

function QuickForm({ t }: { t: Dictionary }) {
  return (
    <div
      id="dang-ky"
      className="relative z-10 -mt-24 bg-linear-to-b from-transparent from-50% to-white to-50%"
    >
      <Container>
        <div className="animate-fade-up rounded-2xl bg-white p-5 text-ink shadow-2xl shadow-black/30 [animation-delay:500ms] sm:p-6 xl:flex xl:items-center xl:gap-8">
          <div className="mb-4 xl:mb-0 xl:w-auto xl:shrink-0">
            <p className="font-display text-xl font-bold text-blue-900">
              {t.hero.quickTitle}
            </p>
          </div>
          <LeadForm
            t={t.form}
            locale={t.locale}
            source="hero"
            compact
            className="flex-1"
          />
        </div>
      </Container>
    </div>
  );
}

/* ---------- 4 cam kết: ảnh ghép + danh sách ---------- */

function Offer({ t }: { t: Dictionary }) {
  const o = t.offer;
  const reviewed = t.stats[3];
  return (
    <section className="overflow-x-clip bg-soft py-16 lg:py-24">
      <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        {/* Ảnh ghép */}
        <Reveal
          from="left"
          className="relative mx-auto w-full max-w-lg pr-10 pb-14 lg:max-w-none"
        >
          <div className="relative aspect-4/5 overflow-hidden rounded-3xl shadow-2xl shadow-blue-900/15">
            <Image
              src="/img/office-hcm.webp"
              alt={`Tân Á · ${t.contact.offices.hcm}`}
              fill
              sizes="(min-width: 1024px) 480px, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute right-0 bottom-0 w-[48%] overflow-hidden rounded-2xl border-6 border-soft shadow-xl">
            <div className="relative aspect-square">
              <Image
                src="/img/docs-processing.webp"
                alt=""
                fill
                sizes="240px"
                className="object-cover"
              />
            </div>
          </div>
          <div className="absolute top-8 -left-4 flex animate-float items-center gap-3 rounded-2xl bg-white p-4 shadow-xl shadow-blue-900/10 sm:-left-8">
            <span className="flex size-12 items-center justify-center rounded-xl bg-brand text-white">
              <Icon name="file-check" className="size-6" />
            </span>
            <span className="leading-tight">
              <CountUp
                end={reviewed.value}
                suffix={reviewed.suffix}
                locale={t.locale}
                className="block text-2xl font-extrabold text-blue-900"
              />
              <span className="block max-w-36 text-xs text-muted">
                {reviewed.label}
              </span>
            </span>
          </div>
        </Reveal>

        {/* Nội dung */}
        <div>
          <Reveal>
            <SectionHeading
              eyebrow={o.eyebrow}
              title={o.title}
              subtitle={o.subtitle}
            />
          </Reveal>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line sm:grid-cols-2">
            {t.why.points.map((pt, i) => (
              <Reveal
                as="li"
                key={pt.title}
                delay={i * 110}
                className="group bg-white p-6 transition-colors duration-300 hover:bg-blue-50/60"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue transition-colors duration-300 group-hover:bg-blue group-hover:text-white">
                    <Icon name={pt.icon} className="size-5.5" />
                  </span>
                  <h3 className="text-lg font-bold text-blue-900">
                    {pt.title}
                  </h3>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">
                  {pt.desc}
                </p>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-8 flex flex-wrap items-center gap-5">
            <a href="#lien-he" className={`${btn.cta} px-6 uppercase`}>
              {t.why.cta}
              <ArrowRight className="size-4" aria-hidden />
            </a>
            <a
              href={`tel:${site.hotline.tel}`}
              className="inline-flex items-center gap-2.5 font-semibold text-blue-900 hover:text-brand"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-white text-brand shadow-sm ring-1 ring-line">
                <Phone className="size-4" aria-hidden />
              </span>
              {site.hotline.display}
            </a>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* ---------- Về Tân Á + thanh số liệu ---------- */

const statIcons: IconName[] = ["award", "building", "languages", "file-check"];

function About({ t }: { t: Dictionary }) {
  const w = t.why;
  return (
    <section id="ve-tan-a" className="overflow-x-clip py-16 lg:py-24">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal
            from="left"
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <div className="relative ml-4 aspect-4/5 overflow-hidden rounded-xl sm:ml-8">
              <Image
                src="/img/office-danang.webp"
                alt={w.imageAlt}
                fill
                sizes="(min-width: 1024px) 520px, 90vw"
                className="object-cover"
              />
            </div>
            <span
              aria-hidden
              className="absolute top-12 -right-3 bottom-24 w-3 rounded-r-md bg-brand"
            />
            <div className="absolute bottom-8 left-0 flex items-center gap-4 rounded-xl bg-white p-5 shadow-2xl shadow-black/15">
              <span className="flex size-14 items-center justify-center rounded-lg bg-blue-50 text-blue">
                <Icon name="award" className="size-7" />
              </span>
              <span>
                <CountUp
                  end={13}
                  suffix="+"
                  locale={t.locale}
                  className="block font-display text-4xl font-bold text-blue-900"
                />
                <span className="block text-sm font-medium text-muted">
                  {w.badgeLabel}
                </span>
              </span>
            </div>
          </Reveal>

          <Reveal from="right">
            <p
              aria-hidden
              className="font-display text-6xl leading-none font-bold bg-linear-to-r from-blue/20 to-blue/5 bg-clip-text text-transparent sm:text-7xl"
            >
              {w.outline}
            </p>
            <div className="mt-2">
              <SectionHeading eyebrow={w.eyebrow} title={w.title} />
            </div>
            <p className="mt-5 text-lg leading-relaxed text-muted">{w.desc}</p>
            <div className="mt-8 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-center">
              <ul className="space-y-5">
                {w.features.map((f) => (
                  <li key={f.title} className="flex gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue">
                      <Icon name={f.icon} className="size-5.5" />
                    </span>
                    <span>
                      <span className="block font-semibold text-blue-900">
                        {f.title}
                      </span>
                      <span className="mt-0.5 block text-sm text-muted">
                        {f.desc}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href={`tel:${site.hotline.tel}`}
                className="flex items-center gap-3 rounded-xl border border-line bg-soft px-5 py-4 transition-colors hover:border-brand/40"
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-brand text-white">
                  <Phone className="size-5" aria-hidden />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm text-muted">
                    {w.contactTitle}
                  </span>
                  <span className="mt-0.5 block text-lg font-bold text-blue-900">
                    {site.hotline.display}
                  </span>
                </span>
              </a>
            </div>
            <a href="#lien-he" className={`${btn.cta} mt-9 px-7 uppercase`}>
              {w.cta}
            </a>
          </Reveal>
        </div>

        {/* Thanh số liệu tối, đếm tăng dần */}
        <ul className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 lg:mt-20 lg:grid-cols-4">
          {t.stats.map((s, i) => (
            <Reveal
              as="li"
              key={s.label}
              delay={i * 110}
              className="flex items-start gap-4 bg-blue-900 p-6 text-white sm:p-8"
            >
              <span className="hidden size-12 shrink-0 items-center justify-center rounded-lg bg-brand sm:flex">
                <Icon name={statIcons[i] ?? "award"} className="size-6" />
              </span>
              <span>
                <CountUp
                  end={s.value}
                  suffix={s.suffix}
                  locale={t.locale}
                  className="block font-display text-4xl font-bold sm:text-5xl"
                />
                <span className="mt-2 block font-semibold">{s.label}</span>
                <span className="mt-1 block text-sm leading-snug text-white/70">
                  {s.note}
                </span>
              </span>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- Dải vé máy bay chạy ngang ---------- */

function Marquee({ t }: { t: Dictionary }) {
  const items = [...t.band, ...t.band];
  return (
    <div
      className="relative overflow-hidden bg-blue-950 py-8 sm:py-10"
      aria-label={t.band.join(", ")}
    >
      <div aria-hidden className={`absolute inset-0 ${dotPattern}`} />
      {/* Đường bay nét đứt phía sau */}
      <svg
        aria-hidden
        className="absolute inset-x-0 top-1/2 h-px w-full -translate-y-1/2"
        preserveAspectRatio="none"
      >
        <line
          x1="0"
          y1="0.5"
          x2="100%"
          y2="0.5"
          className="animate-dash stroke-white/25"
          strokeDasharray="6 10"
        />
      </svg>
      <ul
        className="relative flex w-max animate-marquee items-center hover:[animation-play-state:paused] mask-[linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
        aria-hidden
      >
        {[0, 1].map((copy) =>
          items.map((item, i) => {
            return (
              <li
                key={`${copy}-${i}`}
                className="relative mr-6 flex h-22 shrink-0 overflow-hidden rounded-xl shadow-xl shadow-black/30 sm:mr-8 sm:h-24"
              >
                {/* Cuống vé */}
                <div className="flex w-28 items-center justify-center bg-brand px-3.5 sm:w-32 sm:px-4">
                  <Logo className="h-auto w-full brightness-0 invert" />
                </div>
                {/* Đường xé răng cưa */}
                <div className="relative w-0 border-l-2 border-dashed border-line bg-white">
                  <span className="absolute -top-2.5 -left-2.5 size-5 rounded-full bg-blue-950" />
                  <span className="absolute -bottom-2.5 -left-2.5 size-5 rounded-full bg-blue-950" />
                </div>
                {/* Thân vé */}
                <div className="flex items-center gap-6 bg-white py-3 pr-4 pl-6 sm:gap-8 sm:pl-7">
                  <p className="text-lg font-extrabold whitespace-nowrap text-blue-900 uppercase sm:text-xl">
                    {item}
                  </p>
                  {/* Mã vạch */}
                  <span
                    className="h-14 w-10 rounded-sm opacity-80 sm:h-16 sm:w-12"
                    style={{
                      background:
                        "repeating-linear-gradient(90deg,#0d2463 0 2px,transparent 2px 4px,#0d2463 4px 5px,transparent 5px 8px,#0d2463 8px 11px,transparent 11px 13px)",
                    }}
                  />
                </div>
              </li>
            );
          }),
        )}
      </ul>
    </div>
  );
}

/* ---------- Dịch vụ visa: ảnh lớn toàn màn hình được ghim, cuộn tới đâu nội dung hiện tới đó ---------- */

type CountryItem = Dictionary["countries"]["items"][number];

function Services({ t }: { t: Dictionary }) {
  const c = t.countries;
  return (
    <section id="visa" className="bg-blue-950">
      <div className="bg-white">
        <Container className="pt-16 pb-12 lg:pt-24 lg:pb-16">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow={c.eyebrow}
              title={c.title}
              subtitle={c.subtitle}
            />
            <a href="#lien-he" className={`${btn.cta} shrink-0 px-6 uppercase`}>
              {c.ctaAll}
            </a>
          </Reveal>
        </Container>
      </div>

      {c.items.map((item, i) => (
        <div key={item.key}>
          <CountryMobile item={item} index={i} c={c} />
          <div className="max-lg:hidden">
            <PinnedCountry item={item} index={i} c={c} />
          </div>
        </div>
      ))}

      {/* Dịch vụ hồ sơ đi kèm */}
      <div className="bg-white">
        <Container className="py-16 lg:py-24">
          <Reveal className="max-w-2xl">
            <h3 className="font-display text-2xl font-bold text-blue-900 sm:text-3xl">
              {c.extraTitle}
            </h3>
            <p className="mt-3 text-muted">{c.extraSubtitle}</p>
          </Reveal>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.docs.items.map((item, i) => (
              <ExtraCard key={item.title} item={item} index={i} />
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}

/**
 * Một quốc gia = một sân khấu cao bằng màn hình được ghim lại.
 * Nấc 0: ảnh mở rộng ra toàn màn hình + tiêu đề. Nấc 1–4: từng diện visa hiện ra. Nấc cuối: "Tân Á hỗ trợ".
 */
/** Mobile: ảnh nền + toàn bộ diện visa và phần hỗ trợ hiện ngay, không ghim theo cuộn. */
function CountryMobile({ item, index, c }: { item: CountryItem; index: number; c: Dictionary["countries"] }) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <div className="relative isolate overflow-hidden bg-blue-950 lg:hidden">
      <div className="absolute inset-x-0 top-0 -z-10 h-[520px] sm:h-[620px]">
        <MediaImage
          media={MOBILE}
          src={item.image.replace(".webp", "-mobile.webp")}
          alt={item.imageAlt}
          fill
          quality={90}
          sizes="100vw"
          className="object-cover object-[center_62%]"
        />
        <div className="absolute inset-0 bg-linear-to-b from-blue-950/10 via-blue-950/30 via-55% to-blue-950" />
      </div>
      <Container className="pt-80 pb-14 sm:pt-104">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-white ring-1 ring-white/20 backdrop-blur">
            <span className="text-[#ff8a8d]">{num}</span>
            <span className="h-3.5 w-px bg-white/30" />
            {item.short}
          </p>
          <h3 className="mt-4 text-4xl leading-[1.1] font-extrabold text-white sm:text-5xl">{item.name}</h3>
          <p className="mt-3 text-white/80">{item.tagline}</p>
        </Reveal>
        <ol className="mt-7 space-y-2.5">
          {item.visas.map((v, j) => (
            <Reveal as="li" key={v.name} delay={j * 80} className="flex items-center gap-4 rounded-xl bg-white/10 p-4 text-white ring-1 ring-white/15 backdrop-blur-md">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold">
                {String(j + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">{v.name}</span>
                <span className="mt-0.5 block text-sm text-white/70">{v.desc}</span>
              </span>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-5 rounded-2xl bg-white p-6 text-ink shadow-2xl shadow-black/40">
          <p className="text-xs font-semibold tracking-wider text-brand uppercase">
            {item.name} · {c.includesLabel}
          </p>
          <ul className="mt-4 space-y-2.5">
            {item.includes.map((inc) => (
              <li key={inc} className="flex items-center gap-3 font-medium text-blue-900">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-blue-50">
                  <Check className="size-3.5 text-blue" strokeWidth={3} aria-hidden />
                </span>
                {inc}
              </li>
            ))}
          </ul>
          <ServiceLink service={item.key} className={`${btn.cta} mt-6 w-full`}>
            {item.cta}
            <ArrowRight className="size-4" aria-hidden />
          </ServiceLink>
        </Reveal>
      </Container>
    </div>
  );
}

function PinnedCountry({
  item,
  index,
  c,
}: {
  item: CountryItem;
  index: number;
  c: Dictionary["countries"];
}) {
  const visas = item.visas;
  const steps = visas.length + 2;
  const [ref, pinStep, passed] = usePinnedProgress<HTMLDivElement>(steps);
  const step = passed ? steps - 1 : pinStep;
  const visaStep = Math.min(visas.length, Math.max(0, step)); // số diện visa đang hiện
  const done = step >= steps - 1;
  const num = String(index + 1).padStart(2, "0");
  const ease = "duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]";

  return (
    <div
      ref={ref}
      className="relative"
      style={{
        height: passed ? "calc(100svh - 4.5rem)" : `${steps * 55 + 100}svh`,
      }}
    >
      <div className="sticky top-18 h-[calc(100svh-4.5rem)] overflow-hidden max-lg:[--q:1]">
        {/* Ảnh nền: mở từ khung bo góc ra toàn màn hình, zoom chậm suốt quãng ghim */}
        <div
          className="absolute inset-0 overflow-hidden will-change-[clip-path]"
          style={{
            clipPath:
              "inset(calc((1 - var(--q, 1)) * 10%) calc((1 - var(--q, 1)) * 12%) round calc((1 - var(--q, 1)) * 40px))",
          }}
        >
          {/* Khối ghim chỉ hiện từ lg trở lên (mobile dùng CountryMobile): ảnh ngang HD, chỉ tải trên desktop;
              zoom nhẹ để ảnh không bị vỡ */}
          <MediaImage
            media={DESKTOP}
            src={item.image.replace(".webp", "-hd.webp")}
            alt={item.imageAlt}
            fill
            quality={90}
            loading="eager"
            fetchPriority="low"
            sizes="100vw"
            className={`object-cover will-change-transform max-lg:hidden ${item.image.includes("china") ? "origin-top object-top" : "object-center"}`}
            style={{ transform: "scale(calc(1.12 - var(--q, 1) * 0.06 - var(--p, 0) * 0.06))" }}
          />
          <div className="absolute inset-0 bg-linear-to-r from-blue-950/90 via-blue-950/45 to-blue-950/5 max-lg:bg-linear-to-t max-lg:from-blue-950 max-lg:via-blue-950/70 max-lg:to-blue-950/10" />
        </div>

        <Container className="relative flex h-full flex-col justify-end gap-6 pt-8 pb-24 lg:grid lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16 lg:py-12">
          {/* Cột trái: tên quốc gia + tiến độ */}
          <div
            style={{
              opacity: "var(--q, 1)",
              transform: "translateY(calc((1 - var(--q, 1)) * 60px))",
            }}
          >
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-white ring-1 ring-white/20 backdrop-blur">
              <span className="text-[#ff8a8d]">{num}</span>
              <span className="h-3.5 w-px bg-white/30" />
              {item.short}
            </p>
            <h3 className="mt-4 text-4xl leading-[1.1] font-extrabold text-white sm:text-6xl lg:text-7xl">
              {item.name}
            </h3>
            <p className="mt-3 max-w-md text-white/80 sm:text-lg">
              {item.tagline}
            </p>

            <div className="mt-6 hidden items-center gap-4 text-white sm:flex lg:mt-10">
              <span className="text-5xl font-extrabold tabular-nums">
                {String(visaStep).padStart(2, "0")}
              </span>
              <span className="text-white/60">
                / {String(visas.length).padStart(2, "0")} {c.visaTypes}
              </span>
            </div>
            <div className="mt-4 hidden h-1 max-w-xs overflow-hidden rounded-full bg-white/15 sm:block">
              <span
                className="block h-full origin-left rounded-full bg-brand"
                style={{ transform: "scaleX(var(--p, 0))" }}
              />
            </div>
          </div>

          {/* Cột phải: các diện visa lần lượt hiện, nấc cuối chuyển sang "Tân Á hỗ trợ" */}
          <div className="relative min-h-[300px] sm:min-h-[400px] lg:min-h-[460px]">
            <ol
              className={`absolute inset-x-0 bottom-0 space-y-2.5 transition-all sm:space-y-3 lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2 ${ease} ${done ? "pointer-events-none -translate-y-6 opacity-0 lg:-translate-y-[60%]" : ""}`}
            >
              {visas.map((v, j) => {
                const on = j < visaStep;
                const current = j === visaStep - 1;
                return (
                  <li
                    key={v.name}
                    className={`flex items-center gap-4 rounded-xl p-3.5 transition-all sm:p-5 ${ease} ${
                      on
                        ? "translate-x-0 opacity-100"
                        : "translate-x-16 opacity-0"
                    } ${current ? "bg-white text-blue-900 shadow-2xl shadow-black/30" : "bg-white/10 text-white ring-1 ring-white/15 backdrop-blur-md"}`}
                  >
                    <span
                      className={`flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-bold sm:size-12 ${
                        current
                          ? "bg-brand text-white"
                          : "bg-white/15 text-white"
                      }`}
                    >
                      {String(j + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold sm:text-lg">
                        {v.name}
                      </span>
                      <span
                        className={`mt-0.5 block text-sm ${current ? "text-muted" : "text-white/70"} max-sm:hidden`}
                      >
                        {v.desc}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ol>

            <div
              className={`absolute inset-x-0 bottom-0 rounded-2xl bg-white p-6 text-ink shadow-2xl shadow-black/40 transition-all sm:p-8 lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2 ${ease} ${
                done
                  ? "opacity-100"
                  : "pointer-events-none translate-y-10 opacity-0 lg:-translate-y-[40%]"
              }`}
            >
              <p className="text-xs font-semibold tracking-wider text-brand uppercase">
                {item.name} · {c.includesLabel}
              </p>
              <ul className="mt-5 space-y-3">
                {item.includes.map((inc, k) => (
                  <li
                    key={inc}
                    className={`flex items-center gap-3 text-blue-900 transition-all ${ease} ${done ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"}`}
                    style={{
                      transitionDelay: done ? `${150 + k * 100}ms` : "0ms",
                    }}
                  >
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-blue-50">
                      <Check
                        className="size-4 text-blue"
                        strokeWidth={3}
                        aria-hidden
                      />
                    </span>
                    <span className="font-medium">{inc}</span>
                  </li>
                ))}
              </ul>
              <ServiceLink
                service={item.key}
                className={`${btn.cta} group mt-7 w-full`}
              >
                {item.cta}
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </ServiceLink>
            </div>
          </div>
        </Container>

        {/* Gợi ý cuộn ở nấc đầu */}
        <p
          aria-hidden
          className={`absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-sm text-white/70 transition-opacity duration-500 lg:flex ${step === 0 ? "opacity-100" : "opacity-0"}`}
        >
          <ChevronDown className="size-4 animate-bounce" /> {c.scrollHint}
        </p>
      </div>
    </div>
  );
}

function ExtraCard({
  item,
  index,
}: {
  item: Dictionary["docs"]["items"][number];
  index: number;
}) {
  const card = useScrollProgress<HTMLDivElement>(1, 0.4);
  return (
    <Reveal as="li" delay={index * 120}>
      <div
        ref={card}
        className="group relative aspect-3/4 overflow-hidden rounded-xl bg-blue-900"
      >
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-[scale] duration-700 group-hover:scale-105"
          style={{ transform: "scale(calc(1.18 - var(--p, 1) * 0.18))" }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-blue-900/60 to-transparent" />
        <div className="absolute bottom-0 left-4 flex w-14 flex-col items-center gap-3 rounded-t-md bg-white px-2 pt-4 pb-3">
          <span className="rotate-180 font-display text-[17px] font-bold whitespace-nowrap text-blue-900 [writing-mode:vertical-rl]">
            {item.title}
          </span>
          <span className="flex size-10 items-center justify-center rounded-md bg-brand text-white">
            <Icon name={item.icon} className="size-5" />
          </span>
        </div>
      </div>
      <p className="mt-4 text-[15px] leading-relaxed text-muted">{item.desc}</p>
    </Reveal>
  );
}

/* ---------- Quy trình dạng tab (như "Some Reasons" của template) ---------- */

const stepIcons: IconName[] = ["wallet", "file-check", "calendar", "award"];

function ProcessTabs({ t }: { t: Dictionary }) {
  const p = t.process;
  const line = useScrollProgress<HTMLDivElement>(0.85, 0.35);
  return (
    <section
      id="quy-trinh"
      className="relative overflow-x-clip bg-soft py-16 lg:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={p.eyebrow}
            title={p.title}
            subtitle={p.subtitle}
            center
          />
        </Reveal>

        <div ref={line} className="relative mt-14 lg:mt-16">
          {/* Trục nối các bước, tô đỏ dần theo cuộn */}
          <span
            aria-hidden
            className="absolute top-8 right-[12.5%] left-[12.5%] hidden h-0.5 rounded-full bg-line lg:block"
          >
            <span
              className="block h-full origin-left rounded-full bg-brand"
              style={{ transform: "scaleX(var(--p, 1))" }}
            />
          </span>

          <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {p.steps.map((s, i) => (
              <Reveal
                as="li"
                key={s.title}
                delay={i * 140}
                className="group flex flex-col"
              >
                <div className="flex items-center gap-4 lg:justify-center">
                  <span className="relative flex size-16 shrink-0 items-center justify-center rounded-2xl bg-white text-blue shadow-lg shadow-blue-900/8 ring-1 ring-line transition-colors duration-300 group-hover:bg-blue group-hover:text-white">
                    <Icon name={stepIcons[i] ?? "award"} className="size-7" />
                    <span className="absolute -top-2 -right-2 flex size-7 items-center justify-center rounded-full bg-brand text-xs font-bold text-white ring-4 ring-soft">
                      {i + 1}
                    </span>
                  </span>
                  <span className="text-sm font-bold tracking-[0.12em] text-brand uppercase lg:hidden">
                    {p.eyebrow} {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="relative mt-6 flex flex-1 flex-col overflow-hidden rounded-2xl border border-line bg-white p-6 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-brand/30 group-hover:shadow-xl group-hover:shadow-blue-900/8">
                  <span
                    aria-hidden
                    className="absolute right-3 -bottom-5 text-8xl font-extrabold text-blue-900/5 select-none"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="relative text-xl font-bold text-blue-900">
                    {s.title}
                  </h3>
                  <p className="relative mt-2.5 text-[15px] leading-relaxed text-muted">
                    {s.desc}
                  </p>
                  <ul className="relative mt-5 space-y-2.5 border-t border-line pt-5">
                    {s.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm font-medium text-ink"
                      >
                        <Check
                          className="mt-0.5 size-4 shrink-0 text-leaf"
                          strokeWidth={3}
                          aria-hidden
                        />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="mt-10 flex flex-col items-start gap-5 rounded-2xl bg-blue-900 p-6 text-white sm:p-8 md:flex-row md:items-center md:justify-between lg:mt-14">
          <div className="flex items-center gap-4">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-white">
              <Image
                src="/Tan-A-favicon-full/favicon-192.png"
                alt=""
                width={48}
                height={48}
                className="size-11 object-contain"
              />
            </span>
            <div>
              <p className="text-lg font-bold sm:text-xl">
                {t.hero.quickTitle}
              </p>
            </div>
          </div>
          <div className="flex w-full flex-wrap gap-3 md:w-auto">
            <a
              href="#lien-he"
              className={`${btn.cta} flex-1 px-5 whitespace-nowrap uppercase md:flex-none`}
            >
              {t.why.cta}
              <ArrowRight className="size-4" aria-hidden />
            </a>
            <a
              href={`tel:${site.hotline.tel}`}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-5 py-3 font-semibold whitespace-nowrap ring-1 ring-white/30 transition-colors hover:bg-white/10 md:flex-none"
            >
              <Phone className="size-4" aria-hidden /> {site.hotline.display}
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------- Banner gọi khẩn (thay video của template) ---------- */

function CtaBanner({ t }: { t: Dictionary }) {
  const c = t.ctaBanner;
  return (
    <section className="relative isolate overflow-hidden py-20 text-white lg:py-28">
      <Image
        src="/img/docs-processing.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-blue-900/85" />
      <Container className="flex flex-col items-center text-center">
        <a
          href={`tel:${site.hotline.tel}`}
          aria-label={`${c.call} ${site.hotline.display}`}
          className="relative flex size-20 items-center justify-center rounded-full bg-cta"
        >
          <span
            aria-hidden
            className="absolute inset-0 animate-ring rounded-full bg-cta"
          />
          <span
            aria-hidden
            className="absolute inset-0 animate-ring rounded-full bg-cta [animation-delay:1s]"
          />
          <Phone className="relative size-8" aria-hidden />
        </a>
        <Reveal className="mt-8 max-w-3xl">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl">{c.title}</h2>
          <p className="mt-4 text-lg text-white/75">{c.text}</p>
          <div className="mx-auto mt-8 grid w-full max-w-sm gap-3 sm:flex sm:max-w-none sm:justify-center">
            <a
              href={`tel:${site.hotline.tel}`}
              className={`${btn.cta} px-7 py-3.5 whitespace-nowrap uppercase`}
            >
              <Phone className="size-4.5" aria-hidden /> {c.call}:{" "}
              {site.hotline.display}
            </a>
            <a
              href={site.zalo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg px-7 py-3.5 font-semibold whitespace-nowrap ring-1 ring-white/30 transition-colors hover:bg-white/10"
            >
              <ZaloMono className="size-5" />{" "}
              {t.hero.ctaZalo}
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------- Theo mục đích (lưới tối như "Choose Your Country") ---------- */

// Ảnh minh hoạ (Unsplash License) theo thứ tự mục đích: du lịch, nhiều lần, thăm thân, công tác, kết hôn, khẩn
const purposeImages = [1, 2, 3, 4, 5, 6].map((n) => `/img/purpose-${n}.webp`);

function Purposes({ t }: { t: Dictionary }) {
  const p = t.purposes;
  return (
    <section className="bg-soft py-16 lg:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={p.eyebrow}
            title={p.title}
            subtitle={p.subtitle}
            center
          />
        </Reveal>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {p.items.map((item, i) => {
            return (
              <Reveal as="li" key={item.title} delay={(i % 3) * 110}>
                <a
                  href="#lien-he"
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-xl hover:shadow-blue-900/10"
                >
                  <div className="relative aspect-16/10 overflow-hidden bg-blue-900">
                    <Image
                      src={purposeImages[i] ?? purposeImages[0]}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-blue-950/40 to-transparent" />
                    <span className="absolute top-4 left-4 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-brand shadow">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <span
                    aria-hidden
                    className="h-1 origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <div className="flex flex-1 flex-col p-6 pt-5">
                    <h3 className="text-lg font-bold text-blue-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">
                      {item.desc}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue transition-colors group-hover:text-brand">
                      {t.offer.more}
                      <ArrowRight
                        className="size-4 transition-transform group-hover:translate-x-1"
                        aria-hidden
                      />
                    </span>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- Bảng giá ---------- */

function Pricing({ t }: { t: Dictionary }) {
  const d = t.docs;
  return (
    <section id="bang-gia" className="overflow-x-clip py-16 lg:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal from="left">
          <SectionHeading
            eyebrow={d.eyebrow}
            title={d.title}
            subtitle={d.subtitle}
          />
          <ul className="mt-8 space-y-4">
            {t.why.points.slice(0, 3).map((pt) => (
              <li key={pt.title} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden />
                </span>
                <span>
                  <span className="font-semibold text-blue-900">
                    {pt.title}:
                  </span>{" "}
                  <span className="text-muted">{pt.desc}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal from="right">
          <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-xl shadow-black/5">
            <p className="bg-blue-900 px-6 py-4 font-semibold text-white">
              {d.priceTitle}
            </p>
            <dl className="divide-y divide-line px-6">
              {d.priceRows.map((row) => (
                <div
                  key={row.name}
                  className="flex items-baseline justify-between gap-4 py-4"
                >
                  <dt className="text-ink">{row.name}</dt>
                  <dd className="text-right whitespace-nowrap">
                    <span className="font-display text-xl font-bold text-brand">
                      {row.price}
                    </span>{" "}
                    <span className="text-sm text-muted">{row.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <div className="bg-soft px-6 py-5">
              <p className="text-sm leading-relaxed text-muted">
                {d.priceNote}
              </p>
              <ServiceLink
                service="translation"
                className={`${btn.cta} mt-4 w-full uppercase`}
              >
                {d.priceCta}
              </ServiceLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------- Hình ảnh thực tế ---------- */

const officeImages: Record<OfficeKey, string> = {
  hanoi: "/img/office-hanoi.webp",
  danang: "/img/office-danang-photo.webp",
  hcm: "/img/office-hcm.webp",
};

function Gallery({ t }: { t: Dictionary }) {
  const n = t.network;
  return (
    <section className="bg-soft py-16 lg:py-24">
      <Container>
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={n.eyebrow}
            subtitle={n.subtitle}
          />
          <a
            href={`tel:${site.hotline.tel}`}
            className={`${btn.cta} shrink-0 px-6`}
          >
            <Phone className="size-4" aria-hidden /> {site.hotline.display}
          </a>
        </Reveal>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {site.offices.map((o, i) => (
            <Reveal
              as="li"
              key={o.key}
              delay={i * 120}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-line transition-shadow duration-300 hover:shadow-xl hover:shadow-blue-900/10"
            >
              <div className="relative aspect-4/5 overflow-hidden bg-blue-900">
                <Image
                  src={officeImages[o.key]}
                  alt={`Tân Á · ${t.contact.offices[o.key]}`}
                  fill
                  sizes="(min-width: 768px) 400px, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-blue-950/85 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold tracking-wider text-brand uppercase shadow">
                  {n.regions[o.key]}
                </span>
                <p className="absolute inset-x-0 bottom-0 p-5 text-2xl font-bold text-white">
                  {t.contact.offices[o.key]}
                </p>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="flex flex-1 items-start gap-2.5 text-[15px] text-muted">
                  <MapPin
                    className="mt-0.5 size-4.5 shrink-0 text-brand"
                    aria-hidden
                  />
                  {o.address}
                </p>
                <a
                  href={mapLink(o.address)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg border border-line py-2.5 text-sm font-semibold text-blue-900 transition-colors hover:border-brand hover:text-brand"
                >
                  {t.contact.directions}{" "}
                  <ArrowRight className="size-4" aria-hidden />
                </a>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- FAQ ---------- */

function Faq({ t }: { t: Dictionary }) {
  const f = t.faq;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="hoi-dap" className="bg-white py-16 lg:py-24">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.55fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow={f.eyebrow} title={f.title} subtitle={t.contact.subtitle} />
          <div className="mt-8 overflow-hidden rounded-2xl bg-blue-900 text-white shadow-xl shadow-blue-900/15">
            <div className="flex items-center gap-4 p-6">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-white">
                <Image src="/Tan-A-favicon-full/favicon-192.png" alt="" width={48} height={48} className="size-11 object-contain" />
              </span>
              <div className="min-w-0">
                <p className="text-sm text-white/65">{t.contact.hotlineLabel}</p>
                <a href={`tel:${site.hotline.tel}`} className="block text-2xl font-bold tracking-tight hover:text-[#ff8a8d]">
                  {site.hotline.display}
                </a>
                <a href={`tel:${site.hotline2.tel}`} className="block text-sm font-medium text-white/75 hover:text-white">
                  {site.hotline2.display}
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 border-t border-white/10">
              <a
                href={`tel:${site.hotline.tel}`}
                className="flex items-center justify-center gap-2 bg-cta py-3.5 font-semibold transition-colors hover:bg-cta-600"
              >
                <Phone className="size-4" aria-hidden /> {t.hero.ctaCall}
              </a>
              <a
                href={site.zalo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 font-semibold transition-colors hover:bg-white/10"
              >
                <ZaloMono className="size-5" /> Zalo
              </a>
            </div>
          </div>
        </Reveal>

        <ol className="border-t border-line">
          {f.items.map((item, i) => {
            const on = open === i;
            return (
              <Reveal as="li" key={item.q} delay={i * 60} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={on}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(on ? null : i)}
                    className="group flex w-full items-center gap-5 py-6 text-left"
                  >
                    <span className={`w-7 shrink-0 text-sm font-bold tabular-nums transition-colors ${on ? "text-brand" : "text-muted/60"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`flex-1 text-lg font-semibold transition-colors ${on ? "text-brand" : "text-blue-900 group-hover:text-brand"}`}>
                      {item.q}
                    </span>
                    <span
                      aria-hidden
                      className={`relative flex size-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        on ? "rotate-180 bg-brand text-white" : "bg-soft text-blue-900 ring-1 ring-line group-hover:ring-brand/40"
                      }`}
                    >
                      <span className="absolute h-0.5 w-3.5 rounded bg-current" />
                      <span className={`absolute h-3.5 w-0.5 rounded bg-current transition-transform duration-300 ${on ? "scale-y-0" : ""}`} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <p className="pr-14 pb-6 pl-12 text-[15px] leading-relaxed text-muted">{item.a}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}

/* ---------- Liên hệ ---------- */

function Contact({ t }: { t: Dictionary }) {
  const c = t.contact;
  return (
    <section
      id="lien-he"
      className="relative isolate overflow-hidden bg-blue-900 py-16 text-white lg:py-24"
    >
      <div
        aria-hidden
        className={`absolute inset-0 -z-10 ${dotPattern} mask-[linear-gradient(to_right,black,transparent_55%)]`}
      />
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow={c.eyebrow}
            title={c.title}
            subtitle={c.subtitle}
            light
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`tel:${site.hotline.tel}`} className={btn.cta}>
              <Phone className="size-4.5" aria-hidden /> {site.hotline.display}
            </a>
            <a
              href={site.zalo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg px-5 py-3 font-semibold text-white ring-1 ring-white/30 transition-colors hover:bg-white/10"
            >
              <ZaloMono className="size-5" /> Zalo
            </a>
          </div>

          <h3 className="mt-12 font-display text-xl font-bold">
            {c.officesTitle}
          </h3>
          <ul className="mt-4 space-y-3">
            {site.offices.map((o) => (
              <li
                key={o.key}
                className="flex items-start justify-between gap-4 rounded-xl bg-blue-800 p-4 ring-1 ring-white/8"
              >
                <span className="flex gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand">
                    <MapPin className="size-4.5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-semibold">
                      {c.offices[o.key]}
                    </span>
                    <span className="mt-0.5 block text-sm text-white/65">
                      {o.address}
                    </span>
                  </span>
                </span>
                <a
                  href={mapLink(o.address)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-sm font-semibold text-[#ff5b60] underline-offset-4 hover:underline"
                >
                  {c.directions}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border-t-4 border-brand bg-white p-6 text-ink shadow-2xl sm:p-8 lg:self-start">
          <h3 className="font-display text-2xl font-bold text-blue-900">
            {t.form.title}
          </h3>
          <p className="mt-1.5 mb-6 text-muted">{t.form.subtitle}</p>
          <LeadForm t={t.form} locale={t.locale} source="contact" />
        </div>
      </Container>
    </section>
  );
}

/* ---------- Footer ---------- */

function Footer({ t, setLocale }: LangProps) {
  const f = t.footer;
  return (
    <footer className="bg-blue-950 pb-20 text-sm text-white/65 lg:pb-0">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
        <div>
          <a href="#" aria-label="Tân Á" className="inline-block">
            <Logo className="h-14 w-auto brightness-0 invert sm:h-16" />
          </a>
          <span className="mt-5 block h-0.5 w-12 rounded-full bg-brand" aria-hidden />
          <p className="mt-4 max-w-sm leading-relaxed">{f.about}</p>
        </div>
        <div>
          <p className="font-semibold text-white">{f.servicesTitle}</p>
          <ul className="mt-4 space-y-2.5">
            {f.services.map((s) => (
              <li key={s}>
                <a href="#visa" className="hover:text-white">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">{f.contactTitle}</p>
          <ul className="mt-4 space-y-2.5">
            <li>
              Hotline / Zalo:{" "}
              <a
                href={`tel:${site.hotline.tel}`}
                className="font-semibold text-white"
              >
                {site.hotline.display}
              </a>
            </li>
            <li>
              Hotline:{" "}
              <a
                href={`tel:${site.hotline2.tel}`}
                className="font-semibold text-white"
              >
                {site.hotline2.display}
              </a>
            </li>
            {site.offices.map((o) => (
              <li key={o.key}>
                <span className="text-white/90">
                  {t.contact.offices[o.key]}:
                </span>{" "}
                {o.address}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">{f.linksTitle}</p>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a
                href={site.translationSite}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Globe className="size-4" aria-hidden /> {f.translationSite}
              </a>
            </li>
            <li>
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Facebook className="size-4" /> {f.facebook}
              </a>
            </li>
            <li className="pt-1">
              <LangToggle
                locale={t.locale}
                onChange={setLocale}
                label={t.nav.switchLabel}
                dark
              />
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="py-5 text-xs text-white/45">
          © {site.legalName}. {f.rights}
        </Container>
      </div>
    </footer>
  );
}

/* ---------- Liên hệ nhanh ---------- */

function FloatingContact({ t }: { t: Dictionary }) {
  return (
    <>
      <div className="fixed right-5 bottom-5 z-40 hidden flex-col gap-3 lg:flex">
        <a
          href={`tel:${site.hotline.tel}`}
          aria-label={`${t.mobileBar.call} ${site.hotline.display}`}
          className="group relative flex size-13 items-center justify-center rounded-full bg-cta text-white shadow-lg"
        >
          <span aria-hidden className="absolute inset-0 animate-ripple rounded-full bg-cta/60" />
          <Phone className="relative size-5 group-hover:animate-shake" aria-hidden />
        </a>
        <a
          href={site.zalo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Zalo"
          className="group relative block size-13 drop-shadow-lg"
        >
          <span aria-hidden className="absolute inset-0 animate-ripple rounded-[30%] bg-[#0068ff]/50 [animation-delay:1.2s]" />
          <ZaloIcon className="relative size-full group-hover:animate-shake" />
        </a>
      </div>

      <nav
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-line bg-white text-sm font-semibold lg:hidden"
        aria-label="Quick contact"
      >
        <a
          href={`tel:${site.hotline.tel}`}
          className="flex flex-col items-center gap-1 bg-cta py-2.5 text-white"
        >
          <Phone className="size-5" aria-hidden /> {t.mobileBar.call}
        </a>
        <a
          href="#lien-he"
          className="flex flex-col items-center gap-1 bg-blue-900 py-2.5 text-white"
        >
          <ChatIcon className="size-5" /> {t.mobileBar.form}
        </a>
      </nav>
    </>
  );
}

function ChatIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      aria-hidden
      {...props}
    >
      <path d="M4 4h16v12H5.17L4 17.17V4z" strokeLinejoin="round" />
      <path d="M8 9h8M8 12h5" strokeLinecap="round" />
    </svg>
  );
}

function Facebook(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9z" />
    </svg>
  );
}

/* ---------- Dữ liệu có cấu trúc cho Google ---------- */

function JsonLd({ t }: { t: Dictionary }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.legalName,
    alternateName: "Tân Á",
    description: t.meta.description,
    url: site.url,
    logo: `${site.url}/img/logo.png`,
    telephone: site.hotline.tel,
    foundingDate: String(site.since),
    sameAs: [site.facebook, site.translationSite],
    areaServed: "VN",
    address: site.offices.map((o) => ({
      "@type": "PostalAddress",
      streetAddress: o.address,
      addressCountry: "VN",
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
