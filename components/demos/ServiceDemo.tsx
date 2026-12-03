"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import DemoFrame from "./DemoFrame";

const services = ["Plumber", "Gardener"] as const;
type Service = (typeof services)[number];
type State = "idle" | "requested" | "accepted";

// Sample providers, only here to show the flow.
const providers: Record<Service, string[]> = {
  Plumber: ["Sample Plumber A", "Sample Plumber B"],
  Gardener: ["Sample Gardener A", "Sample Gardener B"],
};

/** Pick a service, see providers nearby, send a request and watch it get accepted. */
export default function ServiceDemo() {
  const [service, setService] = useState<Service>("Plumber");
  const [status, setStatus] = useState<Record<string, State>>({});
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const t = timers.current;
    return () => t.forEach(clearTimeout);
  }, []);

  function request(name: string) {
    setStatus((s) => ({ ...s, [name]: "requested" }));
    timers.current.push(
      window.setTimeout(() => setStatus((s) => ({ ...s, [name]: "accepted" })), 1400),
    );
  }

  return (
    <DemoFrame
      title="find help in your area"
      note="An illustration of the flow with sample providers. The real project is a C# / .NET group project."
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="Service type">
        {services.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={s === service}
            onClick={() => setService(s)}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
              s === service
                ? "border-accent bg-accent text-accent-fg"
                : "border-line text-muted hover:text-fg"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <ul className="mt-3 space-y-2">
        {providers[service].map((name) => {
          const st = status[name] ?? "idle";
          return (
            <li
              key={name}
              className="border-line bg-surface flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5"
            >
              <span className="text-sm">{name}</span>
              <button
                type="button"
                disabled={st !== "idle"}
                onClick={() => request(name)}
                className={`inline-flex min-w-28 items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ${
                  st === "accepted"
                    ? "bg-accent text-accent-fg"
                    : "border-line enabled:hover:border-accent border"
                }`}
              >
                {st === "idle" && "Request"}
                {st === "requested" && (
                  <>
                    <Loader2 size={12} className="animate-spin" aria-hidden /> Waiting
                  </>
                )}
                {st === "accepted" && (
                  <>
                    <Check size={12} aria-hidden /> Accepted
                  </>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </DemoFrame>
  );
}
