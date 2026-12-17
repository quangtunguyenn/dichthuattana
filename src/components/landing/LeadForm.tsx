"use client";

import { CheckCircle2, Send } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { site } from "@/content/site";
import { serviceKeys, type Dictionary, type ServiceKey } from "@/content/types";
import { apiFetch } from "@/lib/api-client";
import { SERVICE_EVENT } from "./ServiceLink";

type Status = "idle" | "submitting" | "success" | "error";

const PHONE_RE = /^(\+?84|0)\d{9}$/;

export function LeadForm({
  t,
  locale,
  source,
  className = "",
  compact = false,
}: {
  t: Dictionary["form"];
  locale: Dictionary["locale"];
  source: string;
  className?: string;
  /** Một hàng ngang: tên, SĐT, dịch vụ, nút gửi (dùng dưới hero). */
  compact?: boolean;
}) {
  const id = useId();
  const [service, setService] = useState<ServiceKey>("korea");
  const [status, setStatus] = useState<Status>("idle");
  const [phoneError, setPhoneError] = useState(false);

  useEffect(() => {
    const onSelect = (e: Event) => setService((e as CustomEvent<ServiceKey>).detail);
    window.addEventListener(SERVICE_EVENT, onSelect);
    return () => window.removeEventListener(SERVICE_EVENT, onSelect);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (!PHONE_RE.test(data.phone.replace(/[\s.\-()]/g, ""))) {
      setPhoneError(true);
      return;
    }
    setPhoneError(false);
    setStatus("submitting");
    try {
      await apiFetch("/leads", {
        method: "POST",
        body: JSON.stringify({ ...data, locale, source }),
      });
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success" && compact) {
    return (
      <div className={`flex flex-wrap items-center gap-3 py-2 ${className}`} role="status">
        <CheckCircle2 className="size-8 shrink-0 text-leaf" aria-hidden />
        <div className="min-w-0 flex-1">
          <p className="font-bold text-blue-900">{t.successTitle}</p>
          <p className="text-sm text-muted">{t.successText}</p>
        </div>
        <button type="button" onClick={() => setStatus("idle")} className="text-sm font-medium text-blue-900 underline">
          {t.again}
        </button>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div className={`flex flex-col items-center py-8 text-center ${className}`} role="status">
        <CheckCircle2 className="size-14 text-leaf" aria-hidden />
        <p className="mt-4 text-xl font-bold text-blue-900">{t.successTitle}</p>
        <p className="mt-2 text-muted">{t.successText}</p>
        <a href={`tel:${site.hotline.tel}`} className="mt-4 text-lg font-bold text-brand">
          {site.hotline.display}
        </a>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm font-medium text-blue-900 underline">
          {t.again}
        </button>
      </div>
    );
  }

  const field =
    "mt-1.5 block w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-ink placeholder:text-muted/60 focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/20";
  const label = "text-sm font-medium text-ink";

  return (
    <form
      onSubmit={onSubmit}
      className={
        compact
          ? `grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] ${className}`
          : `space-y-4 ${className}`
      }
    >
      <div>
        <label htmlFor={`${id}-name`} className={label}>
          {t.name} <span className="text-brand">*</span>
        </label>
        <input
          id={`${id}-name`}
          name="name"
          required
          minLength={2}
          maxLength={80}
          autoComplete="name"
          placeholder={t.namePlaceholder}
          className={field}
        />
      </div>
      <div>
        <label htmlFor={`${id}-phone`} className={label}>
          {t.phone} <span className="text-brand">*</span>
        </label>
        <input
          id={`${id}-phone`}
          name="phone"
          type="tel"
          required
          inputMode="tel"
          autoComplete="tel"
          placeholder={t.phonePlaceholder}
          aria-invalid={phoneError}
          aria-describedby={phoneError ? `${id}-phone-err` : undefined}
          className={`${field} ${phoneError ? "border-brand" : ""}`}
        />
        {phoneError && (
          <p id={`${id}-phone-err`} className="mt-1 text-sm text-brand">
            {t.invalidPhone}
          </p>
        )}
      </div>
      <div className={compact ? "contents" : "grid gap-4 sm:grid-cols-2"}>
        <div>
          <label htmlFor={`${id}-service`} className={label}>
            {t.service}
          </label>
          <select
            id={`${id}-service`}
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value as ServiceKey)}
            className={field}
          >
            {serviceKeys.map((k) => (
              <option key={k} value={k}>
                {t.services[k]}
              </option>
            ))}
          </select>
        </div>
        <div className={compact ? "hidden" : ""}>
          <label htmlFor={`${id}-office`} className={label}>
            {t.office}
          </label>
          <select id={`${id}-office`} name="office" defaultValue="hanoi" className={field}>
            {site.offices.map((o) => (
              <option key={o.key} value={o.key}>
                {t.offices[o.key]}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className={compact ? "hidden" : ""}>
        <label htmlFor={`${id}-note`} className={label}>
          {t.note}
        </label>
        <textarea id={`${id}-note`} name="note" rows={2} maxLength={1000} placeholder={t.notePlaceholder} className={field} />
      </div>
      {/* Honeypot chống spam: ẩn với người dùng */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      {status === "error" && (
        <p className={`rounded-lg bg-brand-50 px-3 py-2 text-sm text-brand-600 ${compact ? "sm:col-span-2 lg:order-last lg:col-span-4" : ""}`} role="alert">
          {t.error}
        </p>
      )}

      {!compact && (
        <div className="space-y-2.5">
          {/* Chỉ mang tính tượng trưng: không bắt buộc, không dẫn đi đâu */}
          <label className="flex cursor-pointer items-start gap-3 text-sm text-ink">
            <input type="checkbox" className="mt-0.5 size-4.5 shrink-0 cursor-pointer rounded border-line accent-blue" />
            {t.agree}
          </label>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="ml-7.5 inline-block border-b border-ink/40 pb-0.5 text-sm text-muted hover:text-blue-900"
          >
            {t.policy}
          </a>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className={`inline-flex w-full items-center justify-center gap-2 rounded-lg bg-cta px-5 text-base font-semibold whitespace-nowrap text-white shadow-sm transition-colors hover:bg-cta-600 disabled:opacity-70 ${
          compact ? "py-2.75 sm:col-span-2 lg:col-span-1 lg:mt-7" : "py-3.5"
        }`}
      >
        <Send className="size-4" aria-hidden />
        {status === "submitting" ? t.submitting : t.submit}
      </button>
    </form>
  );
}
