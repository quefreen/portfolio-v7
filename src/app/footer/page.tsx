import { Footer } from "@/components/footer";

// Isolated page for tuning the footer on its own — bg full black, nothing
// else on screen. The real interaction comes later; this is the static
// composition to iterate on first.
export default function FooterPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-foreground">
      <Footer />
    </div>
  );
}
