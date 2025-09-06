import DiplomaSection from "@/components/DiplomaSection";
import HeroSection from "@/components/HeroSection";
import OffresSection from "@/components/OffresSection";
import Pagination from "@/components/Pagination";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <OffresSection />
      <DiplomaSection />
    </div>
  );
}
