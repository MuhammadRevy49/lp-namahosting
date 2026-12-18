import type { Metadata } from "next";
import { REGULASI_DATA, type RegulasiDocument } from "@/data/aturan";
import { Container } from "@/components/ui/Container";
import { DownloadIcon, FileTextIcon } from "@/components/ui/Icons";
import { ServicePageHeader } from "@/components/sections/services/ServicePageHeader";

export const metadata: Metadata = {
  title: "Regulasi – NamaHosting",
  description: REGULASI_DATA.description,
};

export default function RegulasiPage() {
  return (
    <>
      <ServicePageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Aturan" },
          { label: "Regulasi" },
        ]}
        eyebrow="ATURAN & KEBIJAKAN"
        title={REGULASI_DATA.title}
        description={REGULASI_DATA.description}
      />

      <section className="py-12 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[280px_1fr] items-start">
            {/* Sidebar Quick Navigation */}
            <aside className="rounded-[20px] border border-[#E3E9F4] bg-white p-5 lg:sticky lg:top-24">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#D91F26]">
                Daftar Kebijakan
              </span>
              <nav aria-label="Daftar kategori regulasi" className="mt-3">
                <ul className="m-0 flex flex-col gap-1.5 p-0 list-none">
                  {REGULASI_DATA.categories.map((category) => (
                    <li key={category.id}>
                      <a
                        href={`#${category.id}`}
                        className="block rounded-[10px] px-3 py-2 text-sm font-medium text-[#4A5B7F] transition-colors hover:bg-[#F5F8FD] hover:text-[#1E3452]"
                      >
                        {category.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            {/* Main Content */}
            <div className="flex flex-col gap-6">
              {REGULASI_DATA.categories.map((category, index) => (
                <article
                  key={category.id}
                  id={category.id}
                  className="scroll-mt-24 rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-8"
                >
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D91F26]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="m-0 mt-1.5 mb-5 font-display text-xl sm:text-2xl font-medium text-[#1E3452]">
                    {category.title}
                  </h2>

                  <ul className="m-0 flex flex-col gap-3 p-0 list-none">
                    {category.documents.map((doc: RegulasiDocument) => (
                      <li
                        key={doc.title}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-[14px] border border-[#E3E9F4] bg-[#F9FBFE] px-4 py-3.5 transition-colors hover:border-[#C5D3E8] hover:bg-white"
                      >
                        <div className="flex items-start sm:items-center gap-3 min-w-0">
                          <span className="mt-0.5 sm:mt-0 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#EDF2FA] text-[#1E3452]">
                            <FileTextIcon className="h-4 w-4" />
                          </span>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm sm:text-base font-medium text-[#1E3452]">
                              {doc.title}
                            </span>
                            {doc.isNew && (
                              <span className="rounded-full bg-[#FDEBEC] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#D91F26]">
                                New
                              </span>
                            )}
                          </div>
                        </div>

                        {doc.pdfUrl ? (
                          <a
                            href={doc.pdfUrl}
                            download
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[10px] border border-[#E3E9F4] bg-white px-3.5 py-2 text-xs font-semibold text-[#1E3452] transition-colors hover:border-[#D91F26] hover:text-[#D91F26]"
                          >
                            <DownloadIcon className="h-3.5 w-3.5" />
                            <span>Download PDF</span>
                          </a>
                        ) : (
                          <a
                            href="#dokumen-pdf"
                            aria-disabled="true"
                            title="File PDF belum tersedia"
                            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[10px] border border-[#E3E9F4] bg-white px-3.5 py-2 text-xs font-semibold text-[#1E3452] transition-colors hover:border-[#D91F26] hover:text-[#D91F26]"
                          >
                            <DownloadIcon className="h-3.5 w-3.5" />
                            <span>Download PDF</span>
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
