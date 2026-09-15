import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Cases } from "@/components/cases";
import { BuiltAndShipped } from "@/components/built-and-shipped";
import { AiWork } from "@/components/ai-work";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="flex flex-col items-center bg-background font-sans">
      <Nav />
      <Hero />
      <Cases />
      <BuiltAndShipped />
      <AiWork />
      <Footer />
    </div>
  );
}
