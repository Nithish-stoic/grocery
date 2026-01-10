import Hero from "@/components/Hero";
import ProductsSection from "@/components/ProductsSection";
import CategoriesSection from "@/components/CategoriesSection";
import PromotionalBanners from "@/components/PromotionalBanners";
import SecondaryProductsSection from "@/components/SecondaryProductsSection";
import DealsSection from "@/components/DealsSection";
import TopProductsLists from "@/components/TopProductsLists";
import NewsletterBanner from "@/components/NewsletterBanner";
import FeaturesSection from "@/components/FeaturesSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-white font-[family-name:var(--font-geist-sans)]">
      <Hero />
      <ProductsSection />
      <CategoriesSection />
      <PromotionalBanners />
      <SecondaryProductsSection />
      <DealsSection />
      <TopProductsLists />
      <NewsletterBanner />
      <FeaturesSection />
    </main>
  );
}
