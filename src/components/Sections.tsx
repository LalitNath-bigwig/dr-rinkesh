import Image from "next/image";
import { AlertTriangle, Phone, Plus } from "lucide-react";
import {
  awards,
  contact,
  doctor,
  faqs,
  memberships,
  telHref,
  timeline,
  transplantSteps,
  warningSigns,
} from "@/lib/site";

export function WarningSigns() {
  return (
    <section aria-labelledby="urgent" className="bg-marigold-soft">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 lg:grid-cols-12 lg:items-center lg:px-8">
        <div className="flex gap-4 lg:col-span-4">
          <AlertTriangle className="mt-1 size-7 shrink-0 text-[#b26f0e]" aria-hidden />
          <div>
            <h2 id="urgent" className="font-display text-2xl font-semibold tracking-tight">
              Some symptoms should not wait for an appointment
            </h2>
            <p className="mt-2 text-ink-soft">
              These can be signs of serious liver or bleeding problems.
            </p>
          </div>
        </div>
        <ul className="flex flex-wrap gap-2 lg:col-span-5">
          {warningSigns.map((s) => (
            <li key={s} className="rounded-full bg-white px-4 py-2 text-sm font-medium">
              {s}
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-2 lg:col-span-3">
          <a
            href="tel:112"
            className="press inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold text-white hover:bg-pine-deep"
          >
            <Phone className="size-4" aria-hidden />
            Call 112 for emergency
          </a>
          <a href={telHref} className="text-center text-sm font-medium text-ink underline underline-offset-4">
            Or call the clinic for urgent advice
          </a>
        </div>
      </div>
    </section>
  );
}

const procedures = [
  {
    name: "Upper GI endoscopy",
    how: "A thin camera passed through the mouth.",
    for: "Acidity, ulcers, bleeding, swallowing problems, food pipe and stomach checks.",
  },
  {
    name: "Colonoscopy",
    how: "A thin camera passed through the back passage.",
    for: "Bleeding, changes in bowel habit, polyp removal, colon cancer screening.",
  },
  {
    name: "ERCP",
    how: "A special endoscope that reaches the bile and pancreatic ducts.",
    for: "Removing bile duct stones and placing stents to open blocked ducts.",
  },
];

export function Procedures() {
  return (
    <section id="procedures" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl lg:col-span-7">
            Answers and treatment through a camera, not a cut
          </h2>
          <p className="text-lg leading-relaxed text-ink-soft lg:col-span-5">
            No incisions, usually light sedation, quick recovery and most patients go home the same day.
          </p>
        </div>

        {/* EUS: his special skill, given the most room */}
        <article className="on-dark mt-12 grid overflow-hidden rounded-[var(--radius-blob)] bg-pine text-white lg:grid-cols-2">
          <div className="relative min-h-72 lg:min-h-full">
            <Image
              src="/images/eus-imaging.jpg"
              alt="Doctors reviewing ultrasound images on screens"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="p-8 sm:p-12">
            <p className="text-sm font-medium text-mint">Dr. Bansal&rsquo;s special skill</p>
            <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Endoscopic ultrasound (EUS)
            </h3>
            <p className="mt-4 leading-relaxed text-mint/90">
              An ultrasound probe on the tip of the endoscope sits right beside the stomach wall. It
              shows the pancreas, bile ducts, liver and lymph nodes far more clearly than a scan from
              outside the body, and only a limited number of centres in India do interventional EUS
              regularly.
            </p>
            <dl className="mt-8 grid gap-5 sm:grid-cols-2">
              <div>
                <dt className="font-semibold">Find what scans miss</dt>
                <dd className="mt-1 text-sm text-mint/80">
                  Small tumours, cysts and stones, especially in the pancreas.
                </dd>
              </div>
              <div>
                <dt className="font-semibold">Stage cancer accurately</dt>
                <dd className="mt-1 text-sm text-mint/80">
                  How deep a tumour has grown and whether lymph nodes are involved.
                </dd>
              </div>
              <div>
                <dt className="font-semibold">Biopsy without surgery</dt>
                <dd className="mt-1 text-sm text-mint/80">
                  EUS-guided needle sampling, the subject of his award-winning research.
                </dd>
              </div>
              <div>
                <dt className="font-semibold">Treat, not just look</dt>
                <dd className="mt-1 text-sm text-mint/80">
                  Drain fluid after pancreatitis, open blocked bile ducts, relieve pancreatic cancer pain.
                </dd>
              </div>
            </dl>
          </div>
        </article>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {procedures.map((p) => (
            <article key={p.name} className="rounded-3xl bg-white p-7 ring-1 ring-ink/5">
              <h3 className="font-display text-2xl font-semibold tracking-tight">{p.name}</h3>
              <p className="mt-3 text-ink-soft">{p.how}</p>
              <p className="mt-5 border-t border-ink/10 pt-5 text-sm">
                <span className="font-semibold">Used for: </span>
                {p.for}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm text-ink-soft">
          During an endoscopy he can also take biopsies, stop bleeding from ulcers or varices, remove
          polyps and swallowed objects, and stretch narrowed areas or place stents.
        </p>
      </div>
    </section>
  );
}

export function Transplant() {
  return (
    <section id="transplant" className="on-dark bg-ink py-20 text-white lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <h2 className="font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            When the liver fails, a transplant can give life back
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-mint/80">
            Dr. Bansal trained in clinical and transplant hepatology at Medanta The Medicity, one of
            India&rsquo;s major liver transplant centres. He manages the medical side of the whole
            journey, for patients and for living donors in the family.
          </p>
          <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[var(--radius-blob)]">
            <Image
              src="/images/transplant-team.jpg"
              alt="Surgical team looking down at an operating table"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <ol className="relative lg:col-span-6 lg:col-start-7">
          {transplantSteps.map((s, i) => (
            <li key={s.title} className="relative flex gap-6 pb-10 last:pb-0">
              {i < transplantSteps.length - 1 && (
                <span className="absolute left-5 top-12 h-[calc(100%-3rem)] w-px bg-white/15" aria-hidden />
              )}
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mint font-display font-semibold text-ink">
                {i + 1}
              </span>
              <div className="pt-1.5">
                <h3 className="font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-mint/80">{s.body}</p>
              </div>
            </li>
          ))}
          <li className="mt-10 list-none">
            <a
              href="#book"
              className="press inline-flex rounded-full bg-marigold px-6 py-3.5 font-semibold text-ink hover:bg-[#f0b458]"
            >
              Book a transplant evaluation
            </a>
          </li>
        </ol>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Trained at the centres patients travel to
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              From Sir Ganga Ram Hospital to Medanta and now Fortis, his training covers the full
              range of digestive and liver care, from everyday stomach problems to complex liver
              disease.
            </p>
            <figure className="mt-8 flex items-end gap-5">
              <div className="relative aspect-[373/547] w-40 shrink-0 overflow-hidden rounded-3xl bg-mist sm:w-48">
                <Image
                  src={contact.studioPortrait}
                  alt={doctor.name}
                  fill
                  sizes="12rem"
                  className="object-cover"
                />
              </div>
              <figcaption className="pb-2 text-sm leading-relaxed text-ink-soft">
                <span className="block font-display text-base font-semibold text-ink">{doctor.name}</span>
                MBBS, MD, DNB (Gastroenterology)
              </figcaption>
            </figure>
            <div className="mt-8">
              <p className="text-sm text-ink-soft">Member of</p>
              <ul className="mt-3 space-y-2">
                {memberships.map((m) => (
                  <li key={m} className="font-medium">
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ol className="lg:col-span-7">
            {timeline.map((t) => (
              <li
                key={t.year + t.text}
                className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-ink/10 py-5 last:border-b"
              >
                <span className="font-display font-semibold text-pine">{t.year}</span>
                <span className="leading-relaxed">{t.text}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {awards.map((a, i) => (
            <article
              key={a.title}
              className={`rounded-3xl p-6 ${i === 0 ? "bg-mint" : "bg-white ring-1 ring-ink/5"}`}
            >
              <p className="font-display text-sm font-semibold text-pine">{a.year}</p>
              <h3 className="mt-2 font-display text-lg font-semibold leading-snug">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{a.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <h2 className="font-display text-4xl font-semibold tracking-[-0.03em]">Before you visit</h2>
          <p className="mt-4 text-ink-soft">
            Have a question that isn&rsquo;t here?{" "}
            <a href={telHref} className="font-medium text-pine underline underline-offset-4">
              Call the clinic
            </a>
            .
          </p>
        </div>
        <div className="lg:col-span-8">
          {faqs.map((f) => (
            <details key={f.q} className="group border-t border-ink/10 last:border-b">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 font-display text-lg font-semibold transition-colors hover:text-pine">
                {f.q}
                <Plus className="size-5 shrink-0 text-pine transition-transform duration-200 ease-[var(--ease-out)] group-open:rotate-45" aria-hidden />
              </summary>
              <p className="max-w-[65ch] pb-6 leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
