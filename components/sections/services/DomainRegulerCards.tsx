"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { DomainPriceCard } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { Button } from "@/components/ui/Button";
import {
  CloseIcon,
  HelpCircleIcon,
  ShoppingCartIcon,
} from "@/components/ui/Icons";

interface DomainRegulerCardsProps {
  cards: DomainPriceCard[];
}

const MODAL_TRANSITION_MS = 200;

export function DomainRegulerCards({ cards }: DomainRegulerCardsProps) {
  const [selectedCard, setSelectedCard] = useState<DomainPriceCard | null>(
    null
  );
  const [isVisible, setIsVisible] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openModal = useCallback((card: DomainPriceCard) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setSelectedCard(card);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsVisible(true);
      });
    });
  }, []);

  const closeModal = useCallback(() => {
    setIsVisible(false);
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = setTimeout(() => {
      setSelectedCard(null);
      closeTimerRef.current = null;
    }, MODAL_TRANSITION_MS);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!selectedCard) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCard, closeModal]);

  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const waHref = `${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
            `Halo NamaHosting, saya ingin membeli domain ${card.extension} (${card.price} ${card.period}).`
          )}`;

          return (
            <div
              key={card.extension}
              className="flex flex-col justify-between rounded-[20px] border border-[#E3E9F4] bg-white p-6 transition-all duration-200 hover:shadow-lg hover:shadow-[#1E3452]/5"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="m-0 font-display text-2xl font-semibold text-[#1E3452]">
                    {card.extension}
                  </h3>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {card.badge && (
                      <span
                        className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${
                          card.badge === "PROMO"
                            ? "bg-[#D91F26] text-white"
                            : "bg-[#FDEBEC] text-[#D91F26]"
                        }`}
                      >
                        {card.badge}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => openModal(card)}
                      aria-label={`Detail informasi ${card.detail.title}`}
                      title={`Lihat detail ${card.detail.title}`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#F7F8FA] text-[#4B5563] transition-colors hover:border-[#D91F26] hover:bg-[#FEF2F2] hover:text-[#D91F26] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91F26] cursor-pointer"
                    >
                      <HelpCircleIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-5">
                  {card.pricePrefix && (
                    <span className="block text-xs font-medium text-[#6B7E9F]">
                      {card.pricePrefix}
                    </span>
                  )}
                  <div className="font-display text-2xl font-semibold text-[#1E3452]">
                    {card.price}
                  </div>
                  <span className="text-xs text-[#6B7E9F]">{card.period}</span>
                </div>
              </div>

              <div className="mt-5 border-t border-[#E3E9F4] pt-4 flex flex-col gap-4">
                <p className="m-0 font-mono text-xs text-[#6B7E9F]">
                  {card.example}
                </p>
                <Button
                  href={waHref}
                  variant="primary"
                  size="sm"
                  className="w-full"
                >
                  <ShoppingCartIcon className="h-4 w-4 shrink-0" />
                  <span>Beli Sekarang</span>
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Domain Detail Modal */}
      {selectedCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="domain-detail-modal-title"
          className={`fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#111827]/60 backdrop-blur-xs transition-opacity duration-200 ease-out motion-reduce:transition-none ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
          onClick={closeModal}
        >
          <div
            className={`relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl transition-all duration-200 ease-out motion-reduce:transition-none ${
              isVisible
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-95 translate-y-2"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#E5E7EB] bg-white px-6 py-4">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#D91F26]">
                  Detail Domain
                </span>
                <h3
                  id="domain-detail-modal-title"
                  className="m-0 mt-0.5 font-display text-xl sm:text-2xl font-semibold text-[#111827]"
                >
                  {selectedCard.detail.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Tutup modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] text-[#374151] transition-colors hover:border-[#D91F26]/40 hover:bg-[#FEF2F2] hover:text-[#D91F26] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D91F26] cursor-pointer"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 flex flex-col gap-6 text-sm text-[#374151]">
              {/* Keterangan */}
              <div>
                <h4 className="m-0 mb-2 font-display text-base font-semibold text-[#111827]">
                  Keterangan
                </h4>
                <div className="flex flex-col gap-1.5 leading-relaxed">
                  {selectedCard.detail.keterangan.map((line, idx) => (
                    <p key={idx} className="m-0">
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              {/* Dokumen yang dibutuhkan */}
              <div>
                <h4 className="m-0 mb-2 font-display text-base font-semibold text-[#111827]">
                  Dokumen yang dibutuhkan
                </h4>
                <div className="flex flex-col gap-3 rounded-xl border border-[#E5E7EB] bg-[#F7F8FA] p-4">
                  {selectedCard.detail.dokumen.map((group, idx) => (
                    <div key={idx}>
                      {group.heading && (
                        <p className="m-0 mb-1.5 font-semibold text-[#111827]">
                          {group.heading}
                        </p>
                      )}
                      {group.items.length === 1 &&
                      group.items[0] === "Tidak Ada" ? (
                        <p className="m-0 text-[#4B5563]">Tidak Ada</p>
                      ) : (
                        <ul className="m-0 list-disc pl-5 flex flex-col gap-1 text-[#374151]">
                          {group.items.map((doc) => (
                            <li key={doc}>{doc}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Informasi Biaya */}
              {selectedCard.detail.biaya && (
                <div>
                  <h4 className="m-0 mb-2.5 font-display text-base font-semibold text-[#111827]">
                    Informasi Biaya
                  </h4>
                  <div className="overflow-x-auto rounded-xl border border-[#E5E7EB]">
                    <table className="w-full border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-[#E5E7EB] bg-[#F7F8FA] font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">
                          <th className="px-4 py-3">Registrasi</th>
                          <th className="px-4 py-3">Tahunan</th>
                          <th className="px-4 py-3">Transfer Domain</th>
                          <th className="px-4 py-3">Restore Domain</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="bg-white font-medium text-[#111827]">
                          <td className="px-4 py-3 whitespace-nowrap">
                            {selectedCard.detail.biaya.registrasi}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            {selectedCard.detail.biaya.tahunan}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            {selectedCard.detail.biaya.transfer}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            {selectedCard.detail.biaya.restore}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-3 border-t border-[#E5E7EB] bg-[#F7F8FA] px-6 py-4">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={closeModal}
              >
                Tutup
              </Button>
              <Button
                href={`${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
                  `Halo NamaHosting, saya ingin mendaftarkan ${selectedCard.detail.title}.`
                )}`}
                variant="primary"
                size="sm"
              >
                <ShoppingCartIcon className="h-4 w-4 shrink-0" />
                <span>Daftar via WhatsApp</span>
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
