"use client";

import { useState, type FormEvent } from "react";
import { SITE_CONFIG } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";

interface DomainCheckerBoxProps {
  heading: string;
  placeholder: string;
  extensions: string[];
}

export function DomainCheckerBox({
  heading,
  placeholder,
  extensions,
}: DomainCheckerBoxProps) {
  const [domainName, setDomainName] = useState("");
  const [selectedExt, setSelectedExt] = useState(extensions[0] ?? ".id");
  const [checkedDomain, setCheckedDomain] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = domainName
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//, "")
      .replace(/^www\./, "")
      .replace(/\s+/g, "");

    if (!cleaned) {
      setErrorMsg("Silakan masukkan nama domain yang ingin dicek.");
      setCheckedDomain(null);
      return;
    }

    const fullDomain = cleaned.includes(".") ? cleaned : `${cleaned}${selectedExt}`;
    setErrorMsg(null);
    setCheckedDomain(fullDomain);
  };

  const whatsappMessage = checkedDomain
    ? `Halo NamaHosting, saya ingin cek ketersediaan dan mendaftarkan domain ${checkedDomain}.`
    : "";
  const whatsappHref = `${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <div className="rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-8 shadow-sm">
      <h2 className="m-0 mb-5 font-display text-xl sm:text-2xl font-medium text-[#1E3452]">
        {heading}
      </h2>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
      >
        <div className="flex flex-1 items-center rounded-[12px] border border-[#C5D2EC] bg-[#F5F8FD] focus-within:border-[#D91F26] focus-within:ring-2 focus-within:ring-[#D91F26]/20 focus-within:bg-white transition-all overflow-hidden">
          <span className="pl-4 pr-2 font-mono text-xs sm:text-sm font-medium text-[#6B7E9F] select-none shrink-0">
            WWW.
          </span>
          <input
            type="text"
            value={domainName}
            onChange={(e) => setDomainName(e.target.value)}
            placeholder={placeholder}
            aria-label="Nama domain"
            className="w-full bg-transparent py-3.5 pr-3 text-sm sm:text-base text-[#1E3452] placeholder:text-[#8B9BB9] focus:outline-none"
          />
          <select
            value={selectedExt}
            onChange={(e) => setSelectedExt(e.target.value)}
            aria-label="Ekstensi domain"
            className="border-l border-[#C5D2EC] bg-white px-3 sm:px-4 py-3.5 font-mono text-sm font-medium text-[#1E3452] focus:outline-none cursor-pointer"
          >
            {extensions.map((ext) => (
              <option key={ext} value={ext}>
                {ext}
              </option>
            ))}
          </select>
        </div>

        <Button type="submit" variant="primary" size="md" className="py-3.5 shrink-0">
          Cek Nama Domain
        </Button>
      </form>

      {errorMsg && (
        <p className="m-0 mt-3 text-sm font-medium text-[#D91F26]">{errorMsg}</p>
      )}

      {checkedDomain && (
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-[12px] border border-[#E3E9F4] bg-[#F5F8FD] px-4 py-3.5">
          <p className="m-0 text-sm text-[#1E3452]">
            Siap mendaftarkan{" "}
            <span className="font-mono font-semibold text-[#D91F26]">
              {checkedDomain}
            </span>
            ? Hubungi tim kami untuk pengecekan & aktivasi.
          </p>
          <Button
            href={whatsappHref}
            variant="secondary"
            size="sm"
            className="shrink-0"
          >
            <span>Tanya via WhatsApp</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Button>
        </div>
      )}
    </div>
  );
}
