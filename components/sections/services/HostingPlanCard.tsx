"use client";

import { useState } from "react";
import type { HostingPlan } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { ChevronDownIcon, ShoppingCartIcon } from "@/components/ui/Icons";

interface HostingPlanCardProps {
  plan: HostingPlan;
}

export function HostingPlanCard({ plan }: HostingPlanCardProps) {
  const [expanded, setExpanded] = useState(false);

  const waHref = `${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
    `Halo NamaHosting, saya tertarik memesan paket Hosting cPanel ${plan.name} (${plan.monthlyPrice}/bulan).`
  )}`;

  return (
    <div
      className={`flex flex-col rounded-[20px] border bg-white p-6 sm:p-7 transition-all duration-200 ${
        plan.featured
          ? "border-[#D91F26] shadow-lg shadow-[#D91F26]/10"
          : "border-[#E3E9F4] hover:shadow-lg hover:shadow-[#1E3452]/5"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="m-0 font-display text-2xl font-medium text-[#1E3452]">
          {plan.name}
        </h3>
        {plan.featured && (
          <span className="rounded-full bg-[#FDEBEC] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#D91F26]">
            Populer
          </span>
        )}
      </div>

      <div className="mt-4 pb-5 border-b border-[#E3E9F4]">
        <div className="flex items-baseline gap-1.5">
          <span className="font-display text-3xl font-semibold text-[#1E3452]">
            {plan.monthlyPrice}
          </span>
          <span className="text-sm text-[#6B7E9F]">/ bulan</span>
        </div>
        <p className="m-0 mt-1 text-xs font-medium text-[#6B7E9F]">
          {plan.annualPrice}
        </p>
      </div>

      <ul className="my-5 flex flex-col gap-2.5 text-sm text-[#4A5B7F]">
        {plan.highlights.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D91F26] shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="mb-4 flex w-full items-center justify-between rounded-[10px] border border-[#E3E9F4] bg-[#F5F8FD] px-3.5 py-2.5 text-left text-xs font-semibold text-[#1E3452] transition-colors hover:bg-[#EDF2FA] cursor-pointer"
      >
        <span className={plan.freeDomain ? "" : "line-through text-[#8B9BB9]"}>
          Gratis Nama Domain
        </span>
        <span className="flex items-center gap-1 text-[#D91F26]">
          <span>{expanded ? "Tutup detail" : "Lihat fitur"}</span>
          <ChevronDownIcon
            className={`h-4 w-4 transition-transform duration-200 ${
              expanded ? "rotate-180" : ""
            }`}
          />
        </span>
      </button>

      {expanded && (
        <ul className="mb-5 flex flex-col gap-1.5 rounded-[12px] border border-[#E3E9F4] bg-[#F9FBFE] p-3.5 text-xs text-[#4A5B7F]">
          {plan.details.map((detail) => (
            <li key={detail} className="flex items-start gap-2">
              <span className="mt-1.5 h-1 w-1 rounded-full bg-[#6B7E9F] shrink-0" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-2">
        <Button
          href={waHref}
          variant={plan.featured ? "primary" : "secondary"}
          size="md"
          className="w-full"
        >
          <ShoppingCartIcon className="h-4 w-4 shrink-0" />
          <span>Beli Sekarang</span>
        </Button>
      </div>
    </div>
  );
}
