import { BarraCTAFija } from "@/components/cotizador/BarraCTAFija";
import { Asesoramiento } from "@/components/site/Asesoramiento";
import { BannerDisenoWeb } from "@/components/site/BannerDisenoWeb";
import { Footer } from "@/components/site/Footer";
import { GaleriaTrabajos } from "@/components/site/GaleriaTrabajos";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { MarqueeProductos } from "@/components/site/MarqueeProductos";
import { SeccionCotizar } from "@/components/site/SeccionCotizar";
import { Sectores } from "@/components/site/Sectores";
import { Tecnicas } from "@/components/site/Tecnicas";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <MarqueeProductos />
        <Sectores />
        <Tecnicas />
        <GaleriaTrabajos />
        <SeccionCotizar />
        <Asesoramiento />
        <BannerDisenoWeb />
      </main>
      <Footer />
      <BarraCTAFija />
    </>
  );
}
