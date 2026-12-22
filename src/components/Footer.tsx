import { MessageCircle, Phone } from "lucide-react";
import { contact, doctor, locations, telHref, waHref } from "@/lib/site";

export function Footer() {
  return (
    <footer className="on-dark bg-ink pb-28 pt-16 text-white lg:pb-12">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <p className="font-display text-xl font-semibold">{doctor.name}</p>
          <p className="mt-2 text-sm leading-relaxed text-mint/70">
            {doctor.role}, {doctor.hospital}
          </p>
          <a href={telHref} className="mt-6 inline-flex items-center gap-2 font-semibold">
            <Phone className="size-4" aria-hidden />
            {contact.phoneDisplay}
          </a>
        </div>
        {locations.map((l) => (
          <div key={l.name} className="lg:col-span-4">
            <p className="font-semibold">{l.name}</p>
            <p className="mt-2 text-sm leading-relaxed text-mint/70">{l.address}</p>
            <p className="mt-1 text-sm text-mint/70">{l.note}</p>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-12 max-w-7xl border-t border-white/10 px-5 pt-6 text-xs leading-relaxed text-mint/60 lg:px-8">
        The information on this page is general and does not replace a consultation. In an emergency,
        call 112 or go to the nearest emergency department.
      </p>
    </footer>
  );
}

export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-paper/95 p-3 backdrop-blur lg:hidden">
      <div className="grid grid-cols-[auto_auto_1fr] gap-2">
        <a
          href={telHref}
          aria-label="Call the clinic"
          className="grid size-12 place-items-center rounded-full bg-white ring-1 ring-ink/10"
        >
          <Phone className="size-5" aria-hidden />
        </a>
        <a
          href={waHref(`Hello, I would like to book an appointment with ${doctor.name}.`)}
          aria-label="Message on WhatsApp"
          className="grid size-12 place-items-center rounded-full bg-white ring-1 ring-ink/10"
        >
          <MessageCircle className="size-5" aria-hidden />
        </a>
        <a
          href="#book"
          className="press grid place-items-center rounded-full bg-pine font-semibold text-white"
        >
          Book a consultation
        </a>
      </div>
    </div>
  );
}
