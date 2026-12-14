import { WHY_US_DATA } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function WhyUsSection() {
  return (
    <section className="py-16 lg:py-20">
      <Container>
        <div className="rounded-[28px] border border-[#E3E9F4] bg-white p-8 sm:p-10 lg:p-14 flex flex-col lg:flex-row gap-10 lg:gap-12">
          <div className="lg:flex-[1] flex flex-col gap-4">
            <SectionHeader
              eyebrow={WHY_US_DATA.eyebrow}
              title={WHY_US_DATA.title}
              description={WHY_US_DATA.description}
            />
          </div>

          <div className="lg:flex-[1.35] grid grid-cols-1 sm:grid-cols-2 gap-7">
            {WHY_US_DATA.items.map((item) => (
              <div key={item.title} className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#D91F26] shrink-0" />
                  <h3 className="m-0 text-[18px] font-extrabold text-[#1E3452]">
                    {item.title}
                  </h3>
                </div>
                <p className="m-0 pl-[18px] text-[15px] leading-[1.6] text-[#4A5B7F]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
