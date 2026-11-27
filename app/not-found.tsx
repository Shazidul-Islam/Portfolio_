import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main
      id="main"
      className="mx-auto flex min-h-[70vh] max-w-[1100px] flex-col justify-center px-5 py-20 sm:px-8"
    >
      <p className="text-accent font-mono text-xs tracking-wider">404 / not found</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
        This page doesn&apos;t exist.
      </h1>
      <p className="text-muted mt-4 max-w-md leading-relaxed text-pretty">
        The link may be old, or the project hasn&apos;t been published yet.
      </p>
      <Link
        href="/"
        className="border-line bg-surface text-fg hover:border-accent/50 hover:text-accent mt-6 inline-flex h-10 w-fit items-center gap-2 rounded-lg border px-4 font-mono text-xs transition-colors"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back home
      </Link>
    </main>
  );
}
