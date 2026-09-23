import { HeroReel } from "./ui/hero-reel";
import { CornerMasks } from "./ui/corner-masks";

export function Hero() {
  return (
    <section className="w-full">
      <div className="relative mx-auto w-full max-w-desktop-card bg-white px-4 pt-sp-4 pb-sp-3 md:px-8 lg:px-24">
        <HeroReel className="aspect-[2032/1000] w-full" />

        <CornerMasks fill="#fafaf8" />
      </div>
    </section>
  );
}
