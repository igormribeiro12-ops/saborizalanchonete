import CartDrawer from "@/components/CartDrawer";
import CraftProcessSection from "@/components/CraftProcessSection";
import FeaturedCarousel from "@/components/FeaturedCarousel";
import Footer from "@/components/Footer";
import GraphicBreak from "@/components/GraphicBreak";
import Header from "@/components/Header";
import HeroScroll3D from "@/components/HeroScroll3D";
import HoursManifestoSection from "@/components/HoursManifestoSection";
import MenuCatalogGrid from "@/components/MenuCatalogGrid";
import Preloader from "@/components/Preloader";
import ProductShowcase from "@/components/ProductShowcase";

export default function Home() {
  return (
    <>
      <Preloader />
      <Header />
      <CartDrawer />
      <main>
        <HeroScroll3D />
        <FeaturedCarousel />
        <ProductShowcase
          itemId="cuscuz-premium"
          index={1}
          base="cuscuz"
          description="Cuscuz quentinho e soltinho preparado na hora, servido com recheio generoso à sua escolha."
          details={[
            { label: "Preparo", value: "Na hora" },
            { label: "Categoria", value: "Especialidades" },
          ]}
        />
        <ProductShowcase
          itemId="tapioca-premium"
          index={2}
          base="tapioca"
          description="Goma fresquinha selada na chapa, crocante por fora e macia por dentro."
          details={[
            { label: "Preparo", value: "Na chapa" },
            { label: "Categoria", value: "Especialidades" },
          ]}
        />
        <MenuCatalogGrid />
        <HoursManifestoSection />
        <CraftProcessSection />
        <GraphicBreak />
      </main>
      <Footer />
    </>
  );
}
