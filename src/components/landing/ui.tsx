import Image from "next/image";

export function Container({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}
    >
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`text-base font-bold uppercase tracking-[0.08em] ${
        light ? "text-[#ff5b60]" : "text-brand"
      }`}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
  light = false,
}: {
  eyebrow: string;
  title?: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      {title && (
        <h2
          className={`mt-3 text-3xl font-bold tracking-tight sm:text-4xl ${light ? "text-white" : "text-blue-900"}`}
        >
          {/* "\n" trong tiêu đề = xuống dòng bắt buộc; dòng sau giữ nguyên một hàng */}
          {title.split("\n").map((line, i) => (
            <span
              key={i}
              className={i ? `block sm:whitespace-nowrap ${center ? "" : "pl-8 sm:pl-14"}` : "block"}
            >
              {line}
            </span>
          ))}
        </h2>
      )}
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? "text-white/75" : "text-muted"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function Logo({
  className = "h-11 w-auto",
  eager = false,
}: {
  className?: string;
  eager?: boolean;
}) {
  return (
    <Image
      src="/img/logo.png"
      alt="Tân Á"
      width={505}
      height={267}
      // Logo hiển thị rộng tối đa ~128px (header ~83px, vé marquee 128px, footer ~121px).
      // Cùng một `sizes` cho mọi chỗ -> một URL duy nhất, tải một lần thay vì bản 640/1080px.
      sizes="128px"
      loading={eager ? "eager" : "lazy"}
      className={className}
    />
  );
}

export const btn = {
  cta: "inline-flex items-center justify-center gap-2 rounded-lg bg-cta px-5 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-cta-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta",
  outline:
    "inline-flex items-center justify-center gap-2 rounded-lg border border-blue-900/20 bg-white px-5 py-3 font-semibold text-blue-900 transition-colors hover:border-blue hover:bg-blue-50",
};
