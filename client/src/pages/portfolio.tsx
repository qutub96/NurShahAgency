import { useEffect } from "react";
import FadeIn from "@/components/ui/fade-in";

export default function Portfolio() {
  useEffect(() => {
    document.title = "Portfolio - Nurshah Export | Coming Soon";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Portfolio section coming soon. We're preparing an impressive showcase of our successful trade partnerships and completed projects in the cotton and yarn trade industry.");
    }
  }, []);

  return (
    <div className="pt-16">
      <section className="golden-ratio-section bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <h1 className="font-display font-bold text-3xl md:text-5xl text-foreground mb-6">Portfolio</h1>
            <p className="text-xl text-muted-foreground mb-8">Coming Soon</p>
            <div className="bg-card border border-border rounded-xl p-12" data-testid="portfolio-placeholder">
              <i className="fas fa-briefcase text-6xl text-muted-foreground/50 mb-6"></i>
              <h3 className="font-heading font-semibold text-2xl mb-4">Portfolio Section</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We're preparing an impressive showcase of our successful trade partnerships and completed projects. 
                Check back soon to see our global impact in the cotton and yarn trade industry.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
