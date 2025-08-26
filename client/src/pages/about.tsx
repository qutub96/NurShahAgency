import { useEffect } from "react";
import FadeIn from "@/components/ui/fade-in";

export default function About() {
  useEffect(() => {
    document.title = "About Us - Nurshah Export | Your Global Trade Partner";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Learn about Nurshah Export, your trusted partner for sourcing cotton and yarn with transparency and efficiency across Turkey, Pakistan, China, Europe, and the US.");
    }
  }, []);

  return (
    <div className="pt-16">
      <section className="golden-ratio-section bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div>
                <h1 className="font-display font-bold text-3xl md:text-5xl text-foreground mb-6">Your Global Trade Partner</h1>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Nurshah Export is your trusted partner for sourcing cotton and yarn with transparency and efficiency. As specialized import-export brokers, we facilitate seamless trade between suppliers and buyers across multiple continents.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Based in Turkey and Pakistan, our extensive networks span China, Europe, and the United States. We ensure trusted, profitable, and low-risk deals through our deep industry expertise and commitment to excellence.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2" data-testid="location-indicator">
                    <i className="fas fa-map-marker-alt text-primary"></i>
                    <span className="font-medium">Turkey & Pakistan</span>
                  </div>
                  <div className="flex items-center gap-2" data-testid="network-indicator">
                    <i className="fas fa-users text-primary"></i>
                    <span className="font-medium">Global Network</span>
                  </div>
                  <div className="flex items-center gap-2" data-testid="quality-indicator">
                    <i className="fas fa-award text-primary"></i>
                    <span className="font-medium">Quality Assured</span>
                  </div>
                </div>
              </div>
            </FadeIn>
            
            <FadeIn delay={300}>
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                  alt="Professional business handshake representing global partnerships" 
                  className="rounded-xl shadow-lg w-full h-auto" 
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
