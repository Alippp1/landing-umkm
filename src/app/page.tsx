import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProfilSection from "@/components/ProfilSection";
import PencapaianSection from "@/components/PencapaianSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProfilSection />
        <PencapaianSection />
      </main>
      <Footer />
    </>
  );
}
