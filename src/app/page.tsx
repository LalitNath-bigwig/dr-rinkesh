import Header from "@/components/Header";
import Hero from "@/components/Hero";
import OrganMap from "@/components/OrganMap";
import Booking from "@/components/Booking";
import { About, Faq, Procedures, Transplant, WarningSigns } from "@/components/Sections";
import { Footer, MobileBar } from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <OrganMap />
        <WarningSigns />
        <Procedures />
        <Transplant />
        <About />
        <Booking />
        <Faq />
      </main>
      <Footer />
      <MobileBar />
      <FloatingContact />
    </>
  );
}
