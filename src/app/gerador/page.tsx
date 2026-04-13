import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { GeneratorPage } from "@/components/generator/generator-page";

export default function GeneratorRoute() {
  return (
    <>
      <Header />
      <main>
        <GeneratorPage />
      </main>
      <Footer />
    </>
  );
}
