import type { Metadata, Viewport } from "next";
import { Figtree, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { contact, doctor, locations } from "@/lib/site";

const display = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
  weight: ["500", "600", "700"],
});
const body = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

const description =
  "Dr. Rinkesh Kumar Bansal, Director & Unit Head of Gastroenterology at Fortis Memorial Research Institute, Gurugram. Liver, pancreas and digestive care with endoscopy, EUS and liver transplant expertise. Book a consultation.";

export const metadata: Metadata = {
  title: "Dr. Rinkesh Kumar Bansal | Gastroenterologist & Liver Specialist, Fortis Gurugram",
  description,
  openGraph: {
    title: "Dr. Rinkesh Kumar Bansal | Gastroenterologist, Fortis Gurugram",
    description,
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = { themeColor: "#145a4a" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Physician",
  name: doctor.name,
  jobTitle: doctor.role,
  medicalSpecialty: ["Gastroenterologic", "Hepatologic"],
  telephone: contact.phone,
  knowsLanguage: ["English", "Hindi"],
  worksFor: locations.map((l) => ({
    "@type": "Hospital",
    name: l.name,
    address: l.address,
  })),
  alumniOf: [
    "Gauhati Medical College",
    "Sawai Mansingh Medical College",
    "Sir Ganga Ram Hospital",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <body suppressHydrationWarning>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
