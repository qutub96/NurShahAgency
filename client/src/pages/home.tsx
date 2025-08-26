import { useEffect } from "react";
import HeroSection from "@/components/sections/hero";
import TrustSection from "@/components/sections/trust-section";
import ProductHighlight from "@/components/sections/product-highlight";

export default function Home() {
  useEffect(() => {
    document.title = "Nurshah Export - Global Cotton & Yarn Trade Partner";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Trusted import-export commission agency specializing in cotton and yarn trade between Turkey, Pakistan, China, Europe, and the US.");
    }
  }, []);

  return (
    <div>
      <HeroSection />
      <TrustSection />
      <ProductHighlight />
    </div>
  );
}
