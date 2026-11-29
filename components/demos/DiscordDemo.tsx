"use client";

import { useEffect, useRef, useState } from "react";
import { Clock, UserPlus, RotateCcw } from "lucide-react";
import DemoFrame from "./DemoFrame";

interface Msg {
  id: number;
  kind: "join" | "welcome" | "reminder";
  text: string;
}

const names = ["Member01", "Member02", "Member03", "Member04"];

/** Simulates the two things the bot does: welcome new members, post scheduled @everyone reminders. */
export default function DiscordDemo() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [joined, setJoined] = useState(0);
  const idRef = useRef(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const t = timers.current;
    return () => t.forEach(clearTimeout);
  }, []);

  function botSays(msg: Omit<Msg, "id">) {
    setTyping(true);
    timers.current.push(
      window.setTimeout(() => {
        setTyping(false);
        setMsgs((m) => [...m, { ...msg, id: idRef.current++ }]);
      }, 700),
    );
  }

  function join() {
    const name = names[joined % names.length];
    setJoined((j) => j + 1);
    setMsgs((m) => [
      ...m,
      { id: idRef.current++, kind: "join", text: `${name} joined the server` },
    ]);
    botSays({
      kind: "welcome",
      text: `Welcome to the server, @${name}! Glad to have you here. 👋`,
    });
  }

  function remind() {
    botSays({
      kind: "reminder",
      text: "@everyone Reminder: the weekly meetup starts in 30 minutes.",
    });
  }

  function reset() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setMsgs([]);
    setTyping(false);
    setJoined(0);
  }

  return (
    <DemoFrame
      title="simulate the bot"
      note="A simulation of what the bot does. The message wording here is illustrative, not copied from the real bot."
    >
      <div className="border-line bg-surface overflow-hidden rounded-lg border">
        <div className="border-line text-muted border-b px-3 py-2 font-mono text-xs">
          # general
        </div>
        <div
          className="h-52 space-y-3 overflow-y-auto px-3 py-3 text-sm"
          aria-live="polite"
        >
          {msgs.length === 0 && !typing && (
            <p className="text-muted pt-16 text-center font-mono text-xs">
              quiet server. press a button ↓
            </p>
          )}
          {msgs.map((m) =>
            m.kind === "join" ? (
              <p key={m.id} className="text-muted font-mono text-xs">
                <span className="text-accent">→</span> {m.text}
              </p>
            ) : (
              <div key={m.id} className="flex gap-3">
                <span
                  aria-hidden
                  className="bg-accent text-accent-fg mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold"
                >
                  B
                </span>
                <div>
                  <p className="text-xs">
                    <span className="font-semibold">WelcomeBot</span>{" "}
                    <span className="bg-accent text-accent-fg rounded px-1 py-px font-mono text-[10px]">
                      BOT
                    </span>
                  </p>
                  <p
                    className={
                      m.kind === "reminder"
                        ? "bg-accent/15 mt-0.5 rounded px-1.5 py-0.5"
                        : "mt-0.5"
                    }
                  >
                    {m.text}
                  </p>
                </div>
              </div>
            ),
          )}
          {typing && (
            <p className="text-muted font-mono text-xs">WelcomeBot is typing…</p>
          )}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={join}
          className="bg-accent text-accent-fg inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium hover:opacity-90"
        >
          <UserPlus size={14} aria-hidden /> A member joins
        </button>
        <button
          type="button"
          onClick={remind}
          className="border-line hover:border-accent inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium"
        >
          <Clock size={14} aria-hidden /> Reminder time arrives
        </button>
        <button
          type="button"
          onClick={reset}
          aria-label="Reset the demo"
          className="text-muted hover:text-fg inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs"
        >
          <RotateCcw size={14} aria-hidden /> reset
        </button>
      </div>
    </DemoFrame>
  );
}
