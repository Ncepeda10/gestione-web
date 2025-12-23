import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PainPoints from "@/components/PainPoints";
import ValueProp from "@/components/ValueProp";
import ServicesList from "@/components/ServicesList";
import Founders from "@/components/Founders";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <PainPoints />
      <ValueProp />
      <ServicesList />
      <Founders />
      <Footer />
    </main>
  );
}