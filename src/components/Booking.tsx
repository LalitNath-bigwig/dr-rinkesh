"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { contact, doctor, locations, organs, telHref, waHref } from "@/lib/site";
import { CONCERN_EVENT } from "./OrganMap";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-1.5 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-base outline-none focus:border-pine focus:ring-2 focus:ring-pine/30";

export default function Booking() {
  const [concern, setConcern] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [summary, setSummary] = useState("");

  useEffect(() => {
    const onConcern = (e: Event) => setConcern((e as CustomEvent<string>).detail);
    window.addEventListener(CONCERN_EVENT, onConcern);
    return () => window.removeEventListener(CONCERN_EVENT, onConcern);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const text = `Hello, I would like an appointment with ${doctor.name}.\nName: ${data.name}\nPhone: ${data.phone}\nConcern: ${data.concern}\nLocation: ${data.location}${data.message ? `\nDetails: ${data.message}` : ""}`;
    setSummary(text);
    setStatus("sending");
    try {
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="book" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid overflow-hidden rounded-[var(--radius-blob)] bg-mist lg:grid-cols-12">
          <div className="relative hidden lg:col-span-5 lg:block">
            <Image
              src="/images/consultation.jpg"
              alt="A doctor talking a patient through her report"
              fill
              sizes="40vw"
              className="object-cover"
            />
            <div className="absolute inset-x-6 bottom-6 rounded-2xl bg-white p-5">
              <p className="font-display text-lg font-semibold">Prefer to talk first?</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={telHref}
                  className="press inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-pine-deep"
                >
                  <Phone className="size-4" aria-hidden />
                  {contact.phoneDisplay}
                </a>
                <a
                  href={waHref(`Hello, I would like to book an appointment with ${doctor.name}.`)}
                  className="press inline-flex items-center gap-2 rounded-full bg-mint px-4 py-2.5 text-sm font-semibold text-pine-deep hover:bg-[#c8e1d4]"
                >
                  <MessageCircle className="size-4" aria-hidden />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="p-7 sm:p-12 lg:col-span-7">
            {status === "sent" ? (
              <div role="status" className="flex h-full flex-col justify-center">
                <CheckCircle2 className="size-12 text-pine" aria-hidden />
                <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight">
                  Request received
                </h2>
                <p className="mt-3 max-w-md text-lg text-ink-soft">
                  The clinic team will call you to confirm a time. For a faster reply, send the same
                  request on WhatsApp.
                </p>
                <a
                  href={waHref(summary)}
                  className="press mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-pine px-6 py-3.5 font-semibold text-white hover:bg-pine-deep"
                >
                  <MessageCircle className="size-4" aria-hidden />
                  Send on WhatsApp
                </a>
              </div>
            ) : (
              <>
                <h2 className="font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
                  Book a consultation
                </h2>
                <p className="mt-3 text-lg text-ink-soft">
                  Leave your details and the clinic will call you back to fix a time.
                </p>

                <form onSubmit={onSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
                  <label className="text-sm font-medium">
                    Full name
                    <input name="name" required autoComplete="name" className={field} />
                  </label>
                  <label className="text-sm font-medium">
                    Mobile number
                    <input
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      inputMode="tel"
                      pattern="[0-9+\s\-]{10,15}"
                      title="Enter a 10-digit mobile number"
                      className={field}
                    />
                  </label>
                  <label className="text-sm font-medium">
                    What do you need help with?
                    <select
                      name="concern"
                      required
                      value={concern}
                      onChange={(e) => setConcern(e.target.value)}
                      className={field}
                    >
                      <option value="" disabled>
                        Choose one
                      </option>
                      {organs.map((o) => (
                        <option key={o.id}>{o.name}</option>
                      ))}
                      <option>Liver transplant evaluation</option>
                      <option>Endoscopy or colonoscopy</option>
                      <option>EUS (endoscopic ultrasound)</option>
                      <option>Not sure</option>
                    </select>
                  </label>
                  <label className="text-sm font-medium">
                    Where would you like to be seen?
                    <select name="location" defaultValue={locations[0].short} className={field}>
                      {locations.map((l) => (
                        <option key={l.short}>{l.short}</option>
                      ))}
                    </select>
                  </label>
                  <label className="text-sm font-medium sm:col-span-2">
                    Symptoms or reports you&rsquo;d like to mention <span className="text-ink-soft">(optional)</span>
                    <textarea name="message" rows={3} className={field} />
                  </label>

                  <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="press rounded-full bg-pine px-8 py-4 font-semibold text-white hover:bg-pine-deep disabled:opacity-60"
                    >
                      {status === "sending" ? "Sending request" : "Request a call back"}
                    </button>
                    <p className="text-sm text-ink-soft">Your details are only used to arrange your visit.</p>
                  </div>
                  {status === "error" && (
                    <p role="alert" className="text-sm text-red-700 sm:col-span-2">
                      The request didn&rsquo;t go through. Call {contact.phoneDisplay} or{" "}
                      <a href={waHref(summary)} className="underline">
                        send it on WhatsApp
                      </a>
                      .
                    </p>
                  )}
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
