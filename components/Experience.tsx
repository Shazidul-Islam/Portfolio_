import { Plus } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { education } from "@/data/education";
import { experience, type TimelineItem } from "@/data/experience";

/** Editorial ledger: one row per entry, details fold open on click (native <details>, no JS needed). */
function Ledger({
  label,
  items,
  openFirst,
}: {
  label: string;
  items: TimelineItem[];
  openFirst?: boolean;
}) {
  return (
    <div>
      <h3 className="text-accent mb-2 font-mono text-xs">{label}</h3>
      <ul className="border-line border-b">
        {items.map((item, i) => (
          <li key={item.title + item.org} className="border-line border-t">
            <details className="group" open={openFirst && i === 0}>
              <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-start gap-x-4 gap-y-1 py-5 sm:grid-cols-[9rem_1fr_auto] [&::-webkit-details-marker]:hidden">
                <span className="text-muted col-span-2 font-mono text-xs sm:col-span-1 sm:pt-2">
                  {item.period ?? "—"}
                </span>
                <span>
                  <span
                    className="display block text-2xl sm:text-3xl"
                    style={{ lineHeight: 1.1 }}
                  >
                    {item.title}
                  </span>
                  <span className="text-muted mt-1 block text-sm">{item.org}</span>
                </span>
                <Plus
                  size={20}
                  aria-hidden
                  className="text-accent mt-1 transition-transform group-open:rotate-45"
                />
              </summary>
              {item.points && (
                <ul className="text-muted mb-5 space-y-2 pl-0 text-sm leading-relaxed sm:pl-[9rem]">
                  {item.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden className="bg-accent mt-2 h-1 w-3 shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              )}
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-[1500px] px-5 py-20 sm:px-8 lg:px-14"
    >
      <SectionHeading
        index="04"
        label="experience"
        title="Where I've worked and studied"
        intro="Click a row to unfold it."
      />
      <Reveal className="space-y-12">
        <Ledger label="experience & leadership" items={experience} openFirst />
        <Ledger label="education" items={education} />
      </Reveal>
    </section>
  );
}
