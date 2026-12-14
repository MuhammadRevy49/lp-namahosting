"use client";

import { useState, type FormEvent } from "react";
import { HERO_DATA } from "@/data/home";
import { SITE_CONFIG } from "@/data/site";
import { Container } from "@/components/ui/Container";

export function HeroSection() {
  const [domainName, setDomainName] = useState("");
  const [extension, setExtension] = useState(HERO_DATA.domainExtensions[0]);
  const [checkMessage, setCheckMessage] = useState<string | null>(null);

  const handleDomainCheck = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = domainName.trim().toLowerCase().replace(/\s+/g, "");
    if (!cleaned) {
      setCheckMessage("Silakan masukkan nama domain yang ingin dicek.");
      return;
    }
    const fullDomain = cleaned.includes(".") ? cleaned : `${cleaned}${extension}`;
    setCheckMessage(
      `Siap mendaftarkan ${fullDomain}? Hubungi tim kami via WhatsApp untuk pengecekan & aktivasi instan.`
    );
  };

  return (
    <section
      id="cek-domain"
      className="relative overflow-hidden bg-gradient-to-br from-[#14243D] via-[#1E3452] to-[#243E63] text-white pt-32 pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Subtle decorative radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#D91F26]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[320px] w-[320px] rounded-full bg-[#4B79B8]/15 blur-3xl"
      />

      <Container className="relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-14">
          {/* Left Column */}
          <div className="flex-1 flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-full bg-[#2A4468] px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#FFB3B6]">
                {HERO_DATA.badge}
              </span>
              <span className="text-xs text-[#C9D4EE]">
                Support 24×7 · WA {SITE_CONFIG.contact.whatsappDisplay}
              </span>
            </div>

            <h1 className="m-0 text-4xl font-extrabold leading-[1.08] tracking-[-1px] sm:text-5xl lg:text-[54px]">
              {HERO_DATA.headline}
            </h1>

            <p className="m-0 max-w-[540px] text-base leading-[1.65] text-[#C9D4EE] sm:text-[18px]">
              {HERO_DATA.subheadlinePrefix}
              <strong className="text-[#FF6B70] font-bold">
                {HERO_DATA.subheadlineHighlight}
              </strong>
              .
            </p>

            {/* Domain Checker Form */}
            <form
              onSubmit={handleDomainCheck}
              className="mt-1 flex flex-wrap sm:flex-nowrap items-stretch gap-2 rounded-[18px] bg-white p-2.5 max-w-[600px] shadow-xl shadow-[#101D32]/30"
            >
              <input
                type="text"
                value={domainName}
                onChange={(e) => {
                  setDomainName(e.target.value);
                  if (checkMessage) setCheckMessage(null);
                }}
                aria-label="Nama domain"
                placeholder={HERO_DATA.domainPlaceholder}
                className="min-w-0 flex-1 rounded-[10px] border-0 bg-transparent px-4 py-3 text-[15px] text-[#1E3452] placeholder:text-[#7D8CA8] focus:outline-none"
              />
              <select
                aria-label="Ekstensi domain"
                value={extension}
                onChange={(e) => setExtension(e.target.value)}
                className="rounded-[10px] border-0 bg-[#F0F4FB] px-3.5 py-3 text-sm font-bold text-[#1E3452] focus:outline-none cursor-pointer"
              >
                {HERO_DATA.domainExtensions.map((ext) => (
                  <option key={ext} value={ext}>
                    {ext}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="w-full sm:w-auto rounded-[10px] bg-[#D91F26] px-6 py-3 text-sm font-extrabold text-white transition-colors hover:bg-[#b8191f] cursor-pointer shrink-0"
              >
                Cek Domain
              </button>
            </form>

            {checkMessage && (
              <div className="max-w-[600px] rounded-xl border border-white/15 bg-[#2A4468]/80 px-4 py-3 text-sm text-[#E8EEF9] flex flex-wrap items-center justify-between gap-3">
                <span>{checkMessage}</span>
                <a
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#FFB3B6] hover:text-white underline underline-offset-4"
                >
                  Chat WhatsApp →
                </a>
              </div>
            )}

            {/* Extension Chips */}
            <div className="flex flex-wrap gap-2">
              {HERO_DATA.domainExtensions.map((ext) => (
                <button
                  key={ext}
                  type="button"
                  onClick={() => setExtension(ext)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    extension === ext
                      ? "bg-[#D91F26] text-white"
                      : "bg-[#2A4468] text-white/90 hover:bg-[#355582]"
                  }`}
                >
                  {ext}
                </button>
              ))}
              <span className="rounded-full bg-[#2A4468]/70 px-3 py-1 text-xs font-semibold text-[#C9D4EE]">
                {HERO_DATA.extraExtensionBadge}
              </span>
            </div>
          </div>

          {/* Right Column: Infrastructure Stats */}
          <div className="w-full lg:w-[400px] shrink-0 grid grid-cols-2 gap-4">
            <div className="col-span-2 rounded-[20px] border border-white/10 bg-[#2A4468]/85 p-6 backdrop-blur-sm">
              <div className="text-[44px] font-extrabold leading-none text-[#FF6B70]">
                {HERO_DATA.stats.primary.value}
              </div>
              <div className="mt-2 text-sm text-[#C9D4EE]">
                {HERO_DATA.stats.primary.label}
              </div>
            </div>

            {HERO_DATA.stats.secondary.map((stat) => (
              <div
                key={stat.value}
                className="rounded-[20px] border border-white/10 bg-[#2A4468]/85 p-6 backdrop-blur-sm"
              >
                <div className="text-[28px] sm:text-[32px] font-extrabold leading-tight text-white">
                  {stat.value}
                </div>
                <div className="mt-1.5 text-[13px] leading-snug text-[#C9D4EE]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
