import Navbar from "@/components/shared/navbar";
import Hero from "./_components/Hero";
import NewestEvents from "./_components/newest-events";

export default function Home() {
  return (
    <div className="flex w-full flex-col items-center justify-center">
      <Navbar />
      <Hero />
      <NewestEvents />
      
    </div>
  );
}
