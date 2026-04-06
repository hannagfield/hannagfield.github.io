"use client";

import { useState } from "react";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to send message");
      }

      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong");
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="border border-sage p-8 text-center">
        <p className="font-display text-2xl text-bark">Thank you.</p>
        <p className="text-sm text-warm-gray mt-2">
          Your message has been sent. I&#39;ll be in touch soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid sm:grid-cols-2 gap-6">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-xs uppercase tracking-widest text-warm-gray">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            className="border border-sand bg-transparent px-4 py-2.5 text-sm text-bark placeholder:text-warm-gray focus:outline-none focus:border-bark transition-colors"
            placeholder="Your name"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-xs uppercase tracking-widest text-warm-gray">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            className="border border-sand bg-transparent px-4 py-2.5 text-sm text-bark placeholder:text-warm-gray focus:outline-none focus:border-bark transition-colors"
            placeholder="your@email.com"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="subject" className="text-xs uppercase tracking-widest text-warm-gray">
          Subject
        </label>
        <select
          id="subject"
          name="subject"
          required
          value={form.subject}
          onChange={handleChange}
          className="border border-sand bg-cream px-4 py-2.5 text-sm text-bark focus:outline-none focus:border-bark transition-colors"
        >
          <option value="" disabled>
            Select a subject
          </option>
          <option value="commissions">Commission inquiry</option>
          <option value="prints">Print purchase</option>
          <option value="teaching">Teaching / workshops</option>
          <option value="press">Press / collaboration</option>
          <option value="general">General</option>
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-xs uppercase tracking-widest text-warm-gray">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          value={form.message}
          onChange={handleChange}
          className="border border-sand bg-transparent px-4 py-2.5 text-sm text-bark placeholder:text-warm-gray focus:outline-none focus:border-bark transition-colors resize-none"
          placeholder="Your message..."
        />
      </div>

      {status === "error" && (
        <p className="text-xs text-terracotta">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="self-start border border-bark px-8 py-2.5 text-sm tracking-wide text-bark hover:bg-bark hover:text-cream transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
