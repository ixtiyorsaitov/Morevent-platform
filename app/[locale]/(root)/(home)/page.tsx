import Navbar from "@/components/shared/navbar";
import Hero from "./_components/Hero";

export default function Home() {
  return (
    <div className="flex w-full flex-col items-center justify-center">
      <Navbar />
      <Hero />
    </div>
  );
}
