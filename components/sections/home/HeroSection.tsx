"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import { HERO_DATA } from "@/data/home";
import { SITE_CONFIG } from "@/data/site";
import { ArrowRightIcon } from "@/components/ui/Icons";

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isFocusPaused, setIsFocusPaused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const [domainName, setDomainName] = useState("");
  const [extension, setExtension] = useState<string>(
    HERO_DATA.domainExtensions[0]
  );
  const [showMoreExtensions, setShowMoreExtensions] = useState(false);
  const [checkMessage, setCheckMessage] = useState<string | null>(null);

  const touchStartX = useRef<number | null>(null);
  const moreExtRef = useRef<HTMLDivElement>(null);

  const slides = HERO_DATA.slides;
  const totalSlides = slides.length;

  const goToNext = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  // Pause autoplay when browser tab is hidden
  useEffect(() => {
    const handleVisibility = () => setIsTabHidden(document.hidden);
    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  // Preload next slide to avoid crossfade flicker
  useEffect(() => {
    if (totalSlides <= 1) return;
    const nextIndex = (activeSlide + 1) % totalSlides;
    const preloadImg = new window.Image();
    preloadImg.src = slides[nextIndex].src;
  }, [activeSlide, slides, totalSlides]);

  // Autoplay every 5s unless paused or reduced-motion
  useEffect(() => {
    if (
      totalSlides <= 1 ||
      isHoverPaused ||
      isFocusPaused ||
      isTabHidden ||
      prefersReducedMotion
    ) {
      return;
    }
    const timer = setInterval(goToNext, 5000);
    return () => clearInterval(timer);
  }, [
    totalSlides,
    isHoverPaused,
    isFocusPaused,
    isTabHidden,
    prefersReducedMotion,
    goToNext,
  ]);

  // Close "+20 ekstensi" dropdown when clicking outside
  useEffect(() => {
    if (!showMoreExtensions) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        moreExtRef.current &&
        !moreExtRef.current.contains(e.target as Node)
      ) {
        setShowMoreExtensions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showMoreExtensions]);

  const handleSliderKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goToNext();
    }
  };

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartX.current = e.changedTouches[0].clientX;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) >= 40) {
      if (deltaX > 0) {
        goToPrev();
      } else {
        goToNext();
      }
    }
  };

  const handleDomainCheck = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = domainName.trim().toLowerCase().replace(/\s+/g, "");
    if (!cleaned) {
      setCheckMessage("Silakan masukkan nama domain yang ingin dicek.");
      return;
    }
    const fullDomain = cleaned.includes(".")
      ? cleaned
      : `${cleaned}${extension}`;
    setCheckMessage(
      `Siap mendaftarkan ${fullDomain}? Hubungi tim kami via WhatsApp untuk pengecekan & aktivasi instan.`
    );
  };

  const handleSelectExtension = (ext: string) => {
    setExtension(ext);
    setShowMoreExtensions(false);
  };

  return (
    <div id="cek-domain" className="bg-[#FDFDFE] pb-4">
      <h1 className="sr-only">{HERO_DATA.srHeadline}</h1>

      {/* Full-Bleed Crossfade Hero Slider */}
      <section
        role="region"
        aria-roledescription="carousel"
        aria-label="Banner promo"
        onMouseEnter={() => setIsHoverPaused(true)}
        onMouseLeave={() => setIsHoverPaused(false)}
        onFocusCapture={() => setIsFocusPaused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsFocusPaused(false);
          }
        }}
        onKeyDown={handleSliderKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="hero-banner group"
      >
        {/* Slides */}
        <div className="relative h-full w-full">
          {slides.map((slide, index) => {
            const isActive = activeSlide === index;
            return (
              <div
                key={slide.src}
                aria-hidden={!isActive}
                className={`hero-slide ${
                  isActive
                    ? "is-active z-[1]"
                    : "z-0 pointer-events-none"
                }`}
              >
                <picture className="block h-full w-full">
                  {/* TODO: tambahkan gambar mobile (rasio ±4:5, lebar 1080px) via <source media="(max-width: 768px)" srcSet="..." /> */}
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    width={slide.width}
                    height={slide.height}
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : "auto"}
                    decoding="async"
                    className="block h-full w-full object-cover object-center"
                  />
                </picture>
              </div>
            );
          })}
        </div>

        {/* Subtle Prev/Next Controls (visible on hover/focus on desktop) */}
        {totalSlides > 1 && (
          <>
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Slide sebelumnya"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm transition-opacity duration-200 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:bg-black/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={goToNext}
              aria-label="Slide berikutnya"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-sm transition-opacity duration-200 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:bg-black/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>

            {/* Indicator Dots (above the 49px search card overlap) */}
            <div
              role="group"
              aria-label="Pilih slide"
              className="absolute bottom-[68px] sm:bottom-[76px] left-1/2 -translate-x-1/2 z-10 flex items-center gap-2"
            >
              {slides.map((slide, index) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Tampilkan slide ${index + 1} dari ${totalSlides}`}
                  aria-current={activeSlide === index ? "true" : undefined}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    activeSlide === index
                      ? "w-6 bg-white"
                      : "w-2 bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </section>

      {/* Overlapping Domain Search Card */}
      <div
        className="relative z-[5] mx-auto w-[calc(100%-24px)] sm:w-[min(704px,calc(100%-32px))] rounded-[20px] border border-[#E4E8F2] bg-[#F5F7FC]/96 p-4 pb-[19px]"
        style={{ marginTop: "-49px" }}
      >
        <form
          onSubmit={handleDomainCheck}
          className="flex flex-col sm:flex-row sm:items-center gap-2 rounded-[16px] bg-white p-[11px] shadow-[0_8px_24px_rgba(15,32,56,0.12)]"
        >
          <input
            type="text"
            name="domain"
            id="hero-domain-input"
            value={domainName}
            onChange={(e) => {
              setDomainName(e.target.value);
              if (checkMessage) setCheckMessage(null);
            }}
            aria-label="Nama domain"
            placeholder={HERO_DATA.domainPlaceholder}
            className="min-w-0 flex-1 border-0 bg-transparent px-3 sm:pl-[17px] py-2.5 text-base text-[#1E3452] placeholder:text-[#8A94A6] focus:outline-none"
          />

          <div className="flex items-center gap-2">
            <select
              name="extension"
              id="hero-domain-extension"
              aria-label="Ekstensi domain"
              value={extension}
              onChange={(e) => setExtension(e.target.value)}
              className="h-[50px] w-[107px] rounded-[12px] border-0 bg-[#EEF2F8] px-3 font-mono text-sm font-semibold text-[#0E1D33] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D91F26] cursor-pointer"
            >
              {HERO_DATA.allExtensions.map((ext) => (
                <option key={ext} value={ext}>
                  {ext}
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="h-[50px] flex-1 sm:flex-none sm:w-[141px] rounded-[12px] bg-[#D91F26] px-4 text-base font-semibold text-white transition-colors hover:bg-[#b8191f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91F26] focus-visible:ring-offset-2 cursor-pointer shrink-0"
            >
              Cek Domain
            </button>
          </div>
        </form>

        {/* Extension Chips */}
        <div className="mt-3.5 flex justify-center items-center gap-2">
          {HERO_DATA.domainExtensions.map((ext) => {
            const isSelected = extension === ext;
            return (
              <button
                key={ext}
                type="button"
                onClick={() => handleSelectExtension(ext)}
                className={`inline-flex h-[26px] items-center rounded-full px-[14px] font-mono text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91F26] ${
                  isSelected
                    ? "bg-[#D91F26] text-white"
                    : "bg-[#2B4068] text-white hover:bg-[#223354]"
                }`}
              >
                {ext}
              </button>
            );
          })}

          <div ref={moreExtRef} className="relative">
            <button
              type="button"
              aria-expanded={showMoreExtensions}
              onClick={() => setShowMoreExtensions((prev) => !prev)}
              className="inline-flex h-[26px] items-center rounded-full bg-[#6F7E9C] px-[14px] font-mono text-xs text-[#FFFFFF] transition-colors hover:bg-[#5E6D8B] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B4068]"
            >
              {HERO_DATA.extraExtensionBadge}
            </button>

            {showMoreExtensions && (
              <div className="absolute left-0 top-full mt-2 z-20 w-[260px] rounded-xl border border-[#E4E8F2] bg-white p-2.5 shadow-lg shadow-[#0E1D33]/15">
                <p className="mb-2 px-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#6F7E9C]">
                  Pilih Ekstensi Domain
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {HERO_DATA.allExtensions.map((ext) => (
                    <button
                      key={ext}
                      type="button"
                      onClick={() => handleSelectExtension(ext)}
                      className={`rounded-full px-2.5 py-1 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                        extension === ext
                          ? "bg-[#D91F26] text-white"
                          : "bg-[#EEF2F8] text-[#1E3452] hover:bg-[#DCE4F2]"
                      }`}
                    >
                      {ext}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Domain Check Feedback */}
        {checkMessage && (
          <div className="mt-3 rounded-xl border border-[#DCE5F2] bg-white px-4 py-3 text-sm text-[#1E3452] shadow-sm flex flex-wrap items-center justify-between gap-3">
            <span>{checkMessage}</span>
            <a
              href={SITE_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold p-1 text-[#D91F26] hover:text-[#b8191f] flex items-center gap-1"
            >
              Chat WhatsApp <ArrowRightIcon/>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
