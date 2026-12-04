import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyCompare, whyCompareRows } from "@/content/home";
import { cn } from "@/lib/cn";
import type { CompareRow } from "@/types";

const label = "font-display text-[12px] tracking-[0.16em]";
const rowFrame = "border border-line-mid bg-linear-to-r from-row-from to-row-to";

function Check() {
  return (
    <span className="inline-flex items-center gap-2 font-display text-[20px] leading-none text-gold-bright">
      <span aria-hidden="true">✓</span>
      <span className="sr-only">{whyCompare.yes}</span>
    </span>
  );
}

function Note({ row }: { row: CompareRow }) {
  if (row.noteLink) {
    return (
      <Link
        href={row.noteLink.href}
        className="inline-flex min-h-11 items-center text-[17px] leading-[1.4] text-gold-bright underline decoration-line-strong underline-offset-4 hover:decoration-gold-bright"
      >
        {row.noteLink.label}
      </Link>
    );
  }
  return row.note ? (
    <span className="text-[17px] leading-[1.4] text-pretty text-subtle">{row.note}</span>
  ) : null;
}

/** Every reason to choose Serendib at once, as a side by side with a typical IPA. */
export function WhyCompare() {
  return (
    <section id="plan" className="flex scroll-mt-[150px] flex-col gap-[30px] pt-[72px]">
      <div className="flex max-w-[640px] flex-col gap-[18px]">
        <SectionHeading eyebrow={whyCompare.eyebrow} title={whyCompare.title} />
        <p className="m-0 text-[19px] leading-[1.6] text-pretty text-soft">
          {whyCompare.description}
        </p>
      </div>

      {/* Phones and tablets: one card per row so nothing is squeezed or scrolls sideways. */}
      <ul data-stagger className="m-0 flex list-none flex-col gap-3 p-0 nav:hidden">
        {whyCompareRows.map((row) => (
          <li key={row.label} className={cn(rowFrame, "flex flex-col gap-3 px-5 py-4")}>
            <div className="flex flex-col gap-1">
              <span className="font-display text-[15px] leading-snug tracking-[0.06em] text-heading">
                {row.label}
              </span>
              <Note row={row} />
            </div>
            <dl className="m-0 grid grid-cols-2 gap-3 border-t border-line-mid pt-3">
              <div className="flex flex-col gap-1">
                <dt className={cn(label, "text-gold-bright")}>{whyCompare.columns.serendib}</dt>
                <dd className="m-0">
                  <Check />
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className={cn(label, "text-subtle")}>{whyCompare.columns.typical}</dt>
                <dd className="m-0 text-[17px] leading-tight text-subtle">{row.typical}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>

      {/* Desktop: a real table with row and column headers for screen readers. */}
      <table className="hidden w-full border-separate border-spacing-y-2.5 nav:table">
        <caption className="sr-only">{whyCompare.caption}</caption>
        <thead>
          <tr>
            <th scope="col" className={cn(label, "pb-1 pl-5 text-left font-normal text-subtle")}>
              {whyCompare.columns.feature}
            </th>
            <th
              scope="col"
              className={cn(label, "w-40 pb-1 text-center font-normal text-gold-bright")}
            >
              {whyCompare.columns.serendib}
            </th>
            <th scope="col" className={cn(label, "w-48 pb-1 text-center font-normal text-subtle")}>
              {whyCompare.columns.typical}
            </th>
          </tr>
        </thead>
        <tbody>
          {whyCompareRows.map((row) => (
            <tr key={row.label}>
              <th
                scope="row"
                className="border-y border-l border-line-mid bg-linear-to-r from-row-from to-row-to py-3.5 pr-4 pl-5 text-left font-normal"
              >
                <span className="flex flex-col gap-[3px]">
                  <span className="font-display text-[15px] tracking-[0.06em] text-heading">
                    {row.label}
                  </span>
                  <Note row={row} />
                </span>
              </th>
              <td className="border-y border-line-mid bg-row-to text-center">
                <Check />
              </td>
              <td className="border-y border-r border-line-mid bg-row-to px-4 text-center text-[17px] text-subtle">
                {row.typical}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
