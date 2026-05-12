import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import Services from "@/components/Services";
import TherapyConcepts from "@/components/TherapyConcepts";
import TherapyProcess from "@/components/TherapyProcess";
import Stats from "@/components/Stats";
import Team from "@/components/Team";
import AppointmentForm from "@/components/AppointmentForm";
import Facts from "@/components/Facts";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <Services />
        <TherapyConcepts />
        <TherapyProcess />
        <Stats />
        <Team />
        <Facts />
        <AppointmentForm />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
