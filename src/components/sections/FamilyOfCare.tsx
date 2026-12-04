import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { familyBrands, familyOfCare } from "@/content/home";
import { cn } from "@/lib/cn";
import { linkProps } from "@/lib/links";
import type { FamilyBrand } from "@/types";

const tile =
  "flex h-full flex-col items-center gap-4 border border-line-bold bg-linear-[160deg] from-panel-from to-panel-to px-5 pt-6 pb-7 text-center shadow-panel";

function BrandBody({ brand }: { brand: FamilyBrand }) {
  return (
    <>
      <div className="flex h-[88px] w-full items-center justify-center border border-gold bg-linear-to-b from-cream to-cream-deep px-4 py-2.5 shadow-ring">
        <Image
          src={brand.logo}
          alt=""
          width={brand.logoWidth}
          height={brand.logoHeight}
          sizes="140px"
          className="h-[66px] w-auto"
        />
      </div>
      <span className="font-display text-[15px] leading-snug tracking-[0.08em] text-gold-bright">
        {brand.name}
      </span>
      <span className="text-[17px] leading-[1.45] text-pretty text-soft">{brand.line}</span>
    </>
  );
}

/** The sister brands behind Serendib, so parents see the whole group that cares for their child. */
export function FamilyOfCare() {
  return (
    <section id="family" className="flex flex-col gap-9 pb-[120px]">
      <SectionHeading eyebrow={familyOfCare.eyebrow} title={familyOfCare.title} size="md" />
      <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 wide:grid-cols-4">
        {familyBrands.map((brand) => (
          <li key={brand.name}>
            {brand.href ? (
              <Link
                href={brand.href}
                {...linkProps(brand.href)}
                className={cn(
                  tile,
                  "transition-all duration-200 hover:border-gold-bright hover:shadow-ring-hover",
                )}
              >
                <BrandBody brand={brand} />
              </Link>
            ) : (
              <div className={tile}>
                <BrandBody brand={brand} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
