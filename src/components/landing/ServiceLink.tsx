"use client";

import type { ServiceKey } from "@/content/types";

export const SERVICE_EVENT = "tana:select-service";

/** Nút chọn sẵn dịch vụ trong form tư vấn rồi cuộn tới form liên hệ. */
export function ServiceLink({
  service,
  className,
  children,
}: {
  service: ServiceKey;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href="#lien-he"
      className={className}
      onClick={() => window.dispatchEvent(new CustomEvent(SERVICE_EVENT, { detail: service }))}
    >
      {children}
    </a>
  );
}
