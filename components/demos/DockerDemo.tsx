"use client";

import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import DemoFrame from "./DemoFrame";

const steps = [
  {
    who: "Developer",
    title: "Asks an LLM for a base image",
    body: "“Which Docker image should I use for a fast nginx reverse proxy?”",
    tone: "plain",
  },
  {
    who: "LLM",
    title: "Answers confidently",
    body: "FROM example-org/fast-nginx:latest",
    tone: "code",
  },
  {
    who: "Registry",
    title: "That image does not exist (yet)",
    body: "docker pull example-org/fast-nginx → not found. The name is free for anyone to register.",
    tone: "warn",
  },
  {
    who: "Attacker",
    title: "Registers the name and waits",
    body: "The next developer who trusts the same suggestion pulls and runs the attacker's image. That is the supply-chain risk.",
    tone: "bad",
  },
] as const;

// Counts come from the README of the public replication package.
const stats = [
  { n: "370", label: "LLM responses collected" },
  { n: "314", label: "in scope for analysis" },
  { n: "79", label: "repair-study attempts" },
];

export default function DockerDemo() {
  const [step, setStep] = useState(0);
  const last = step === steps.length - 1;

  return (
    <DemoFrame
      title="how a hallucinated image becomes an attack"
      note="The image name in the steps is an invented example to explain the idea, not data from the study. The counts above come from the study's replication package."
    >
      <ol className="space-y-2">
        {steps.slice(0, step + 1).map((s, i) => {
          return (
            <li
              key={s.who}
              className={`rounded-lg border border-line bg-surface px-3 py-2.5 ${
                i === step ? "ring-1 ring-accent" : ""
              }`}
            >
              <p className="flex items-center gap-2 font-mono text-[11px] text-muted">
                <span className="text-accent">0{i + 1}</span> {s.who}
              </p>
              <p className="mt-1 text-sm font-medium">{s.title}</p>
              <p
                className={`mt-1 text-sm ${
                  s.tone === "code"
                    ? "rounded bg-bg px-2 py-1 font-mono text-code-str"
                    : "text-muted"
                } ${s.tone === "bad" ? "text-fg" : ""}`}
              >
                {s.body}
              </p>
            </li>
          );
        })}
      </ol>

      <div className="mt-3 flex gap-2">
        {!last ? (
          <button
            type="button"
            onClick={() => setStep((s) => s + 1)}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-xs font-medium text-accent-fg hover:opacity-90"
          >
            Next step <ArrowRight size={14} aria-hidden />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setStep(0)}
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-medium hover:border-accent"
          >
            <RotateCcw size={14} aria-hidden /> Replay
          </button>
        )}
      </div>

      <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-line pt-4">
        {stats.map((s) => (
          <div key={s.label}>
            <dt className="text-xs text-muted">{s.label}</dt>
            <dd className="display mt-1 text-3xl">{s.n}</dd>
          </div>
        ))}
      </dl>
    </DemoFrame>
  );
}
