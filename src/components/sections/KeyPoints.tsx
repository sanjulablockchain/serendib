import { keyPoints } from "@/content/home";

export function KeyPoints() {
  return (
    <section
      aria-label="Why families choose Serendib"
      className="mx-auto max-w-site px-5 pb-11 nav:px-7 nav:pb-14"
    >
      <ul
        data-stagger
        className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 wide:grid-cols-4"
      >
        {keyPoints.map((point) => (
          <li
            key={point.title}
            className="flex flex-col gap-2 border border-line bg-linear-to-r from-stat-from to-stat-to px-6 py-[22px]"
          >
            <h2 className="m-0 font-display text-[15px] leading-snug tracking-[0.08em] text-gold-bright">
              {point.title}
            </h2>
            <p className="m-0 text-[17px] leading-normal text-pretty text-soft">{point.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
