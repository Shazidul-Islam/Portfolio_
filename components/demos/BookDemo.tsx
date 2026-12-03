"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import DemoFrame from "./DemoFrame";

const books = [
  { title: "Sample Book 1", mark: "▓" },
  { title: "Sample Book 2", mark: "▒" },
  { title: "Sample Book 3", mark: "░" },
  { title: "Sample Book 4", mark: "▚" },
];
const pageCount = 4;

/** Browse a shelf, open a book, page through it, all in one window (like the Swing app). */
export default function BookDemo() {
  const [open, setOpen] = useState<number | null>(null);
  const [page, setPage] = useState(1);

  return (
    <DemoFrame
      title="browse, then read in the same window"
      note="An illustration of the flow. The real app is a Java Swing desktop program and opens real PDFs."
    >
      {open === null ? (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {books.map((b, i) => (
            <li key={b.title}>
              <button
                type="button"
                onClick={() => {
                  setOpen(i);
                  setPage(1);
                }}
                className="group w-full text-left"
              >
                <span className="border-fg bg-surface text-accent flex aspect-[3/4] items-center justify-center border-2 font-mono text-4xl shadow-[4px_4px_0_var(--fg)] transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-[6px_6px_0_var(--accent)]">
                  {b.mark}
                </span>
                <span className="text-muted group-hover:text-fg mt-3 block font-mono text-xs">
                  {b.title}
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="border-fg bg-surface rounded-lg border-2">
          <div className="border-fg flex items-center justify-between border-b-2 px-3 py-2 font-mono text-xs">
            <span>{books[open].title}.pdf</span>
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Close the book"
              className="text-muted hover:text-fg inline-flex items-center gap-1"
            >
              <X size={14} aria-hidden /> close
            </button>
          </div>
          <div className="space-y-2 px-5 py-5" aria-hidden>
            <div className="bg-fg h-3 w-1/2" />
            {Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className="bg-line h-2"
                style={{ width: `${88 - ((i * 7 + page * 5) % 28)}%` }}
              />
            ))}
          </div>
          <div className="border-fg flex items-center justify-between border-t-2 px-3 py-2 font-mono text-xs">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              aria-label="Previous page"
              className="text-muted enabled:hover:text-fg inline-flex items-center disabled:opacity-30"
            >
              <ChevronLeft size={16} aria-hidden /> prev
            </button>
            <span>
              page {page} / {pageCount}
            </span>
            <button
              type="button"
              disabled={page === pageCount}
              onClick={() => setPage((p) => p + 1)}
              aria-label="Next page"
              className="text-muted enabled:hover:text-fg inline-flex items-center disabled:opacity-30"
            >
              next <ChevronRight size={16} aria-hidden />
            </button>
          </div>
        </div>
      )}
    </DemoFrame>
  );
}
