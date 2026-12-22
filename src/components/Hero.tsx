import Image from "next/image";
import { Award, GraduationCap, Languages, MapPin, MessageCircle, Phone, Stethoscope } from "lucide-react";
import { contact, doctor, telHref, waHref } from "@/lib/site";

// Transparent cut-out portrait set on the brand green, with concentric rings
// echoing an ultrasound sweep (EUS is his specialty).
function Portrait() {
  return (
    <div className="absolute inset-0 bg-pine">
      <svg
        viewBox="0 0 400 500"
        className="absolute inset-0 size-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <g fill="none" stroke="#d8ebe1" strokeOpacity="0.16" strokeWidth="1.5">
          {Array.from({ length: 9 }).map((_, i) => (
            <circle key={i} cx="200" cy="170" r={40 + i * 46} />
          ))}
        </g>
      </svg>
      <Image
        src={contact.portrait}
        alt={`${doctor.name}, gastroenterologist at Fortis Gurugram`}
        fill
        priority
        sizes="(min-width: 1024px) 40vw, 100vw"
        className="object-contain object-bottom pt-10"
      />
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-12 pt-6 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8 lg:pb-14 lg:pt-8">
        <div className="lg:col-span-7">
          <p className="rise rise-1 flex items-center gap-3 text-sm font-medium text-pine">
            <span className="h-px w-8 bg-pine/40" aria-hidden />
            <span>
              {doctor.role.split(",")[0]},{" "}
              <span className="sm:hidden">FMRI Gurugram</span>
              <span className="hidden sm:inline">Fortis Memorial Research Institute</span>
            </span>
          </p>

          <h1 className="rise rise-2 mt-5 max-w-[18ch] font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[2.6rem] lg:text-[3.25rem] xl:text-[3.5rem]">
            Stomach, liver and pancreas care, often without open surgery
          </h1>

          <p className="rise rise-3 mt-5 max-w-[58ch] text-base leading-relaxed sm:text-lg text-ink-soft">
            {doctor.name} leads Gastroenterology and Hepato-Biliary Sciences at Fortis Memorial
            Research Institute. He finds and treats digestive and liver disease with endoscopy and
            endoscopic ultrasound, and guides patients through liver transplant.
          </p>

          <div className="rise rise-4 mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#book"
              className="press w-full rounded-full bg-pine px-7 py-3.5 text-center text-base font-semibold text-white hover:bg-pine-deep sm:w-auto"
            >
              Book a consultation
            </a>
            <a
              href={telHref}
              className="press inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold ring-1 ring-ink/10 hover:ring-ink/25"
            >
              <Phone className="size-4" aria-hidden />
              Call the clinic
            </a>
            <a
              href={waHref(`Hello, I would like to book an appointment with ${doctor.name}.`)}
              className="inline-flex items-center gap-2 px-3 py-3.5 font-medium text-pine underline-offset-4 hover:underline"
            >
              <MessageCircle className="size-4" aria-hidden />
              WhatsApp us
            </a>
          </div>

          <ul className="rise rise-5 mt-8 grid gap-x-8 gap-y-3 border-t border-ink/10 pt-5 text-sm text-ink-soft sm:grid-cols-2">
            <li className="flex gap-3">
              <GraduationCap className="mt-0.5 size-5 shrink-0 text-pine" aria-hidden />
              <span>
                <strong className="font-semibold text-ink">DNB Gastroenterology</strong>, Sir Ganga
                Ram Hospital, with 17 years in practice
              </span>
            </li>
            <li className="flex gap-3">
              <Stethoscope className="mt-0.5 size-5 shrink-0 text-pine" aria-hidden />
              <span>
                <strong className="font-semibold text-ink">Transplant hepatology fellowship</strong>,
                Medanta The Medicity
              </span>
            </li>
            <li className="flex gap-3 sm:col-span-2">
              <Award className="mt-0.5 size-5 shrink-0 text-pine" aria-hidden />
              <span>
                Credited for a pivotal role in Fortis Gurugram&rsquo;s{" "}
                <strong className="font-semibold text-ink">
                  Excellence in Gastroenterology Care Award 2025
                </strong>
              </span>
            </li>
          </ul>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] max-h-[34rem] w-full overflow-hidden rounded-[var(--radius-blob)] lg:aspect-auto lg:h-[min(34rem,calc(100svh-8.5rem))]">
            <Portrait />
          </div>

          <div className="absolute -left-3 bottom-8 w-[17rem] rounded-2xl bg-white p-4 shadow-[0_16px_40px_-20px_rgba(16,39,43,0.4)] sm:-left-8">
            <p className="text-xs text-ink-soft">Consults at</p>
            <ul className="mt-2 space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-pine" aria-hidden />
                <span>
                  <strong className="font-semibold">FMRI, Sector 44</strong>, Gurugram
                </span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-pine" aria-hidden />
                <span>
                  <strong className="font-semibold">Fortis Hospital</strong>, Manesar
                </span>
              </li>
            </ul>
            <p className="mt-3 flex items-center gap-2 border-t border-ink/10 pt-3 text-sm text-ink-soft">
              <Languages className="size-4 shrink-0 text-pine" aria-hidden />
              English and Hindi
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
