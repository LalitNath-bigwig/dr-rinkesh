"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { contact, doctor, telHref, waHref } from "@/lib/site";

// Desktop-only Call / WhatsApp group, joined into one tab that sits flush
// against the right edge of the window, vertically centred.
// Hidden until the hero (which has its own call and WhatsApp buttons) scrolls away;
// it then slides in from the edge. On phones the bottom MobileBar does this job.
export default function FloatingContact() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items = [
    {
      href: telHref,
      label: `Call ${contact.phoneDisplay}`,
      icon: <Phone className="size-5" aria-hidden />,
      className: "bg-pine text-white hover:bg-pine-deep focus-visible:outline-white",
    },
    {
      href: waHref(`Hello, I would like to book an appointment with ${doctor.name}.`),
      label: "WhatsApp us",
      icon: <MessageCircle className="size-5" aria-hidden />,
      className: "bg-[#25D366] text-ink hover:bg-[#1fc05b] focus-visible:outline-ink",
      external: true,
    },
  ];

  return (
    <nav
      aria-label="Contact the clinic"
      className={`fixed right-0 top-1/2 z-30 hidden -translate-y-1/2 transition-[translate,opacity] duration-300 ease-[var(--ease-out)] lg:block ${
        visible ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-full opacity-0"
      }`}
    >
      <ul className="flex flex-col overflow-visible rounded-l-2xl shadow-[0_12px_32px_-12px_rgba(16,39,43,0.45)]">
        {items.map((item, i) => (
          <li key={item.label}>
            <a
              href={item.href}
              {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              tabIndex={visible ? 0 : -1}
              className={`group relative grid size-14 place-items-center transition-colors focus-visible:outline-offset-[-5px] ${
                i === 0 ? "rounded-tl-2xl" : "rounded-bl-2xl"
              } ${item.className}`}
            >
              {item.icon}
              {/* Label slides out to the left on hover or keyboard focus. */}
              <span className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 translate-x-1 whitespace-nowrap rounded-lg bg-ink px-3 py-2 text-sm font-medium text-white opacity-0 transition-[translate,opacity] duration-200 ease-[var(--ease-out)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
                {item.label}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
