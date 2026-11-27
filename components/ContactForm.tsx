"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { site } from "@/data/site";

/**
 * No backend: the form builds a mailto: link with the subject and body
 * already filled in, then hands off to the visitor's email app.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(`Portfolio message from ${name.trim()}`);
    const body = encodeURIComponent(
      `${message.trim()}\n\n— ${name.trim()}\n${email.trim()}`,
    );

    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  const fieldClass =
    "mt-1.5 w-full rounded-lg border border-muted/70 bg-bg px-3 py-2.5 text-sm text-fg placeholder:text-muted transition-colors focus:border-accent";
  const labelClass = "block text-xs font-medium text-fg";

  return (
    <form
      onSubmit={handleSubmit}
      className="border-line bg-surface rounded-xl border p-5 sm:p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className={fieldClass}
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-message" className={labelClass}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="What would you like to talk about?"
          className={`${fieldClass} resize-y`}
        />
      </div>

      <button
        type="submit"
        className="bg-accent text-accent-ink mt-4 inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition-opacity hover:opacity-90"
      >
        Send message
        <Send className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      <p className="text-muted mt-3 font-mono text-[10px] leading-relaxed">
        This opens your email app with the message prefilled. Nothing is sent to a server.
      </p>
    </form>
  );
}
