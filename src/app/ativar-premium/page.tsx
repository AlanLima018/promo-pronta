import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { ActivationCard } from "@/components/premium/activation-card";

export default function ActivatePremiumPage() {
  return (
    <>
      <Header />
      <main className="container py-12">
        <ActivationCard />
      </main>
      <Footer />
    </>
  );
}
