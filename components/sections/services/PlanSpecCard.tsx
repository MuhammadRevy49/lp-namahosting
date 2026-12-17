import { SITE_CONFIG } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { ShoppingCartIcon } from "@/components/ui/Icons";

interface PlanSpecCardProps {
  name: string;
  monthlyPrice: string;
  annualPrice?: string;
  specs: string[];
  featured?: boolean;
  orderSubject: string;
  specColumns?: 1 | 2;
  buttonVariant?: "primary" | "secondary";
}

export function PlanSpecCard({
  name,
  monthlyPrice,
  annualPrice,
  specs,
  featured = false,
  orderSubject,
  specColumns = 1,
  buttonVariant,
}: PlanSpecCardProps) {
  const waHref = `${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
    `Halo NamaHosting, saya tertarik memesan paket ${orderSubject} - ${name} (${monthlyPrice}/bulan).`
  )}`;
  const resolvedButtonVariant =
    buttonVariant ?? (featured ? "primary" : "secondary");

  const midIndex = Math.ceil(specs.length / 2);
  const leftSpecs = specs.slice(0, midIndex);
  const rightSpecs = specs.slice(midIndex);

  return (
    <div
      className={`flex flex-col rounded-[20px] border bg-white p-6 sm:p-7 transition-all duration-200 ${
        featured
          ? "border-[#D91F26] shadow-lg shadow-[#D91F26]/10"
          : "border-[#E3E9F4] hover:shadow-lg hover:shadow-[#1E3452]/5"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="m-0 font-display text-2xl font-medium text-[#1E3452]">
          {name}
        </h3>
        {featured && (
          <span className="rounded-full bg-[#FDEBEC] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#D91F26]">
            Populer
          </span>
        )}
      </div>

      <div className="mt-4 pb-5 border-b border-[#E3E9F4]">
        <div className="flex items-baseline gap-1.5">
          <span className="font-display text-3xl font-semibold text-[#1E3452]">
            {monthlyPrice}
          </span>
          <span className="text-sm text-[#6B7E9F]">/ bulan</span>
        </div>
        {annualPrice && (
          <p className="m-0 mt-1 text-xs font-medium text-[#6B7E9F]">
            {annualPrice}
          </p>
        )}
      </div>

      {specColumns === 2 ? (
        <div className="my-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-x-6">
          <ul className="m-0 flex flex-col gap-2.5 p-0 list-none text-sm text-[#4A5B7F]">
            {leftSpecs.map((spec) => (
              <li key={spec} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#D91F26] shrink-0" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
          <ul className="m-0 flex flex-col gap-2.5 p-0 list-none text-sm text-[#4A5B7F]">
            {rightSpecs.map((spec) => (
              <li key={spec} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#D91F26] shrink-0" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <ul className="my-5 flex flex-col gap-2.5 p-0 list-none text-sm text-[#4A5B7F]">
          {specs.map((spec) => (
            <li key={spec} className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#D91F26] shrink-0" />
              <span>{spec}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-2">
        <Button
          href={waHref}
          variant={resolvedButtonVariant}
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
