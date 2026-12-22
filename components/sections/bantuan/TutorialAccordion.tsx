"use client";

import { useMemo, useState } from "react";
import {
  TUTORIAL_CATEGORIES,
  type TutorialCategory,
  type TutorialItem,
} from "@/data/bantuan";
import {
  ChevronDownIcon,
  DownloadIcon,
  FileTextIcon,
} from "@/components/ui/Icons";

interface TutorialAccordionProps {
  items: TutorialItem[];
}

export function TutorialAccordion({ items }: TutorialAccordionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "Semua" | TutorialCategory
  >("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesCategory =
        selectedCategory === "Semua" || item.category === selectedCategory;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [items, selectedCategory, searchQuery]);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 rounded-[20px] border border-[#E3E9F4] bg-white p-4 sm:p-5 md:flex-row md:items-center md:justify-between">
        <div
          role="tablist"
          aria-label="Filter kategori tutorial"
          className="flex flex-wrap items-center gap-2"
        >
          {TUTORIAL_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-[10px] px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#D91F26] text-white shadow-sm shadow-[#D91F26]/20"
                    : "bg-[#F5F8FD] text-[#4A5B7F] hover:bg-[#EDF2FA] hover:text-[#1E3452]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari tutorial..."
            aria-label="Cari tutorial"
            className="w-full rounded-[10px] border border-[#E3E9F4] bg-[#F9FBFE] px-3.5 py-2 text-sm text-[#1E3452] placeholder:text-[#7D8CA8] focus:border-[#D91F26] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Accordion List */}
      {filteredItems.length === 0 ? (
        <div className="rounded-[20px] border border-[#E3E9F4] bg-white p-10 text-center">
          <p className="m-0 text-sm sm:text-base font-medium text-[#4A5B7F]">
            Tidak ada tutorial yang cocok dengan pencarian Anda.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filteredItems.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-[18px] border bg-white transition-colors ${
                  isOpen
                    ? "border-[#C5D3E8] shadow-sm"
                    : "border-[#E3E9F4] hover:border-[#C5D3E8]"
                }`}
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => handleToggle(item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left transition-colors hover:bg-[#F9FBFE] cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] transition-colors ${
                        isOpen
                          ? "bg-[#FDEBEC] text-[#D91F26]"
                          : "bg-[#EDF2FA] text-[#1E3452]"
                      }`}
                    >
                      <FileTextIcon className="h-5 w-5" />
                    </span>

                    <div className="min-w-0">
                      <h2 className="m-0 font-display text-base sm:text-lg font-medium text-[#1E3452]">
                        {item.title}
                      </h2>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#6B7E9F]">
                        <span className="rounded-full bg-[#F5F8FD] px-2.5 py-0.5 font-medium text-[#4A5B7F]">
                          {item.category}
                        </span>
                        <span>•</span>
                        <span>PDF ({item.pageCount} halaman)</span>
                      </div>
                    </div>
                  </div>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E3E9F4] bg-white text-[#4A5B7F] transition-transform duration-200 ${
                      isOpen ? "rotate-180 border-[#D91F26]/30 text-[#D91F26]" : ""
                    }`}
                  >
                    <ChevronDownIcon className="h-4 w-4" />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="border-t border-[#E3E9F4] bg-[#F9FBFE] p-5 sm:p-6"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <p className="m-0 text-sm leading-relaxed text-[#4A5B7F] max-w-2xl">
                        {item.summary}
                      </p>

                      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        <a
                          href={item.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center rounded-[10px] border border-[#E3E9F4] bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#1E3452] transition-colors hover:border-[#D91F26] hover:text-[#D91F26]"
                        >
                          Buka di Tab Baru
                        </a>
                        <a
                          href={item.pdfUrl}
                          download
                          className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#D91F26] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#b8191f]"
                        >
                          <DownloadIcon className="h-4 w-4" />
                          <span>Download PDF</span>
                        </a>
                      </div>
                    </div>

                    <div className="mt-5 overflow-hidden rounded-[14px] border border-[#E3E9F4] bg-white">
                      <iframe
                        src={`${item.pdfUrl}#view=FitH`}
                        title={item.title}
                        className="h-[520px] sm:h-[640px] w-full"
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
