import type { Metadata } from "next";
import { SYARAT_KETENTUAN_DATA } from "@/data/aturan";
import { Container } from "@/components/ui/Container";
import { ServicePageHeader } from "@/components/sections/services/ServicePageHeader";

export const metadata: Metadata = {
  title: "Syarat dan Ketentuan – NamaHosting",
  description: SYARAT_KETENTUAN_DATA.description,
};

const SECTION_NAV = [
  { id: "ketentuan-umum", label: "Ketentuan Umum" },
  { id: "ketentuan-spesifik", label: "Ketentuan Spesifik" },
  { id: "kebijakan", label: "Kebijakan" },
  { id: "ketentuan-penamaan", label: "Ketentuan Penamaan" },
  { id: "siklus-nama-domain", label: "Siklus Nama Domain" },
];

export default function SyaratDanKetentuanPage() {
  return (
    <>
      <ServicePageHeader
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Aturan" },
          { label: "Syarat dan Ketentuan" },
        ]}
        eyebrow="ATURAN & KEBIJAKAN"
        title={SYARAT_KETENTUAN_DATA.title}
        description={SYARAT_KETENTUAN_DATA.description}
      />

      <section className="py-12 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr] items-start">
            {/* Sidebar Quick Navigation */}
            <aside className="rounded-[20px] border border-[#E3E9F4] bg-white p-5 lg:sticky lg:top-24">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#D91F26]">
                Daftar Isi
              </span>
              <nav aria-label="Daftar isi syarat dan ketentuan" className="mt-3">
                <ul className="m-0 flex flex-col gap-1.5 p-0 list-none">
                  {SECTION_NAV.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block rounded-[10px] px-3 py-2 text-sm font-medium text-[#4A5B7F] transition-colors hover:bg-[#F5F8FD] hover:text-[#1E3452]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            {/* Main Content */}
            <div className="flex flex-col gap-8">
              {/* 1. Ketentuan Umum */}
              <article
                id="ketentuan-umum"
                className="scroll-mt-24 rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-8"
              >
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D91F26]">
                  01
                </span>
                <h2 className="m-0 mt-1.5 mb-5 font-display text-2xl font-medium text-[#1E3452]">
                  Ketentuan Umum
                </h2>
                <ol className="m-0 flex flex-col gap-3 pl-5 text-sm sm:text-base leading-relaxed text-[#4A5B7F] list-decimal">
                  {SYARAT_KETENTUAN_DATA.ketentuanUmum.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </article>

              {/* 2. Ketentuan Spesifik */}
              <article
                id="ketentuan-spesifik"
                className="scroll-mt-24 rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-8"
              >
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D91F26]">
                  02
                </span>
                <h2 className="m-0 mt-1.5 mb-5 font-display text-2xl font-medium text-[#1E3452]">
                  Ketentuan Spesifik
                </h2>
                <dl className="m-0 flex flex-col gap-4">
                  {SYARAT_KETENTUAN_DATA.ketentuanSpesifik.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-[14px] border border-[#E3E9F4] bg-[#F5F8FD] p-4 sm:p-5"
                    >
                      <dt className="font-display text-base font-semibold text-[#1E3452]">
                        {item.label}
                      </dt>
                      <dd className="m-0 mt-1.5 text-sm sm:text-base leading-relaxed text-[#4A5B7F]">
                        {item.text}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>

              {/* 3. Kebijakan */}
              <article
                id="kebijakan"
                className="scroll-mt-24 rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-8"
              >
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D91F26]">
                  03
                </span>
                <h2 className="m-0 mt-1.5 font-display text-2xl font-medium text-[#1E3452]">
                  Kebijakan
                </h2>
                <p className="m-0 mt-2 mb-5 text-sm sm:text-base leading-relaxed text-[#4A5B7F]">
                  {SYARAT_KETENTUAN_DATA.kebijakanIntro}
                </p>

                <div className="overflow-x-auto rounded-[14px] border border-[#E3E9F4]">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#E3E9F4] bg-[#F5F8FD] font-mono text-xs uppercase tracking-wider text-[#6B7E9F]">
                        <th className="py-3.5 px-5 w-36">Ekstensi</th>
                        <th className="py-3.5 px-5">Peruntukan</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E3E9F4]">
                      {SYARAT_KETENTUAN_DATA.kebijakanItems.map((row) => (
                        <tr key={row.extension}>
                          <td className="py-3.5 px-5 font-mono font-semibold text-[#1E3452]">
                            {row.extension}
                          </td>
                          <td className="py-3.5 px-5 text-[#4A5B7F]">
                            {row.purpose}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>

              {/* 4. Ketentuan Penamaan */}
              <article
                id="ketentuan-penamaan"
                className="scroll-mt-24 rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-8"
              >
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D91F26]">
                  04
                </span>
                <h2 className="m-0 mt-1.5 mb-5 font-display text-2xl font-medium text-[#1E3452]">
                  Ketentuan Penamaan
                </h2>
                <ol className="m-0 flex flex-col gap-3 pl-5 text-sm sm:text-base leading-relaxed text-[#4A5B7F] list-decimal">
                  {SYARAT_KETENTUAN_DATA.ketentuanPenamaan.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              </article>

              {/* 5. Siklus Nama Domain */}
              <article
                id="siklus-nama-domain"
                className="scroll-mt-24 rounded-[20px] border border-[#E3E9F4] bg-white p-6 sm:p-8"
              >
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D91F26]">
                  05
                </span>
                <h2 className="m-0 mt-1.5 mb-5 font-display text-2xl font-medium text-[#1E3452]">
                  Siklus Nama Domain
                </h2>
                <div className="flex flex-col gap-4">
                  {SYARAT_KETENTUAN_DATA.siklusDomain.map((stage, idx) => (
                    <div
                      key={stage.name}
                      className="rounded-[14px] border border-[#E3E9F4] bg-[#F5F8FD] p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="m-0 font-display text-lg font-semibold text-[#1E3452]">
                          {idx + 1}. {stage.name}
                        </h3>
                        <span className="rounded-full bg-[#FDEBEC] px-3 py-1 font-mono text-xs font-semibold text-[#D91F26]">
                          {stage.duration}
                        </span>
                      </div>
                      {stage.calculation && (
                        <p className="m-0 mt-2 font-mono text-xs text-[#6B7E9F]">
                          {stage.calculation}
                        </p>
                      )}
                      <p className="m-0 mt-2.5 text-sm sm:text-base leading-relaxed text-[#4A5B7F]">
                        {stage.description}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
