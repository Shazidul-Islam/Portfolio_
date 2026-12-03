import { education } from "@/data/education";

/** Education as three "report cards": the grade is the headline, the school sits under it. */
export default function Education() {
  return (
    <div>
      <h3 className="text-accent mb-4 font-mono text-xs">education</h3>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
        {education.map((e, i) => {
          const main = i === 0;
          return (
            <li
              key={e.title}
              className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 sm:p-8 ${
                main
                  ? "bg-fg text-bg border-fg md:col-span-2 lg:col-span-6"
                  : "border-line bg-surface lg:col-span-3"
              }`}
            >
              <div>
                <p className={`font-mono text-xs ${main ? "text-bg/60" : "text-muted"}`}>
                  {e.period}
                </p>
                {e.score && (
                  <p className="mt-6 flex items-baseline gap-3">
                    <span
                      className={`display ${main ? "text-8xl sm:text-9xl" : "text-7xl"}`}
                      style={{ lineHeight: 0.85 }}
                    >
                      {e.score.value}
                    </span>
                    <span
                      className={`font-mono text-xs ${main ? "text-bg/60" : "text-muted"}`}
                    >
                      / {e.score.outOf}
                    </span>
                  </p>
                )}
              </div>

              <div className="mt-8">
                <h4
                  className={`display ${main ? "text-3xl sm:text-4xl" : "text-2xl"}`}
                  style={{ lineHeight: 1.1 }}
                >
                  {e.title}
                </h4>
                <p className={`mt-2 text-sm ${main ? "text-bg/70" : "text-muted"}`}>
                  {e.org}
                </p>
                {e.points && (
                  <ul className="mt-4 space-y-1 text-sm">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span aria-hidden className="bg-accent mt-2 h-1 w-3 shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {main && (
                <span
                  aria-hidden
                  className="border-accent text-accent absolute top-5 right-5 rotate-[8deg] rounded-full border-2 px-3 py-1 font-mono text-[11px] tracking-widest uppercase"
                >
                  Dean&apos;s List ×3
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
