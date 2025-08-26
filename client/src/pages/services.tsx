import { useEffect } from "react";
import FadeIn from "@/components/ui/fade-in";

export default function Services() {
  useEffect(() => {
    document.title = "Our Services - Nurshah Export | Import-Export Brokerage";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Comprehensive trade solutions including import/export brokerage, supplier-buyer matchmaking, negotiation & deal facilitation, and risk reduction services.");
    }
  }, []);

  const services = [
    {
      icon: "fas fa-exchange-alt",
      title: "Import/Export Brokerage",
      description: "End-to-end facilitation of international trade transactions with full documentation support."
    },
    {
      icon: "fas fa-link",
      title: "Supplier-Buyer Matchmaking",
      description: "Connecting verified suppliers with qualified buyers through our extensive global network."
    },
    {
      icon: "fas fa-comments",
      title: "Negotiation & Deal Facilitation",
      description: "Expert negotiation services ensuring fair pricing and favorable terms for all parties."
    },
    {
      icon: "fas fa-shield-alt",
      title: "Risk Reduction",
      description: "Comprehensive risk assessment and mitigation strategies for secure international trade."
    }
  ];

  return (
    <div className="pt-16">
      <section className="golden-ratio-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <FadeIn>
              <h1 className="font-display font-bold text-3xl md:text-5xl text-foreground mb-4">Our Services — Built on Trust</h1>
              <p className="text-xl text-muted-foreground">Comprehensive trade solutions for the global cotton and yarn market</p>
            </FadeIn>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <FadeIn key={service.title} delay={index * 100}>
                <div 
                  className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-all duration-300"
                  data-testid={`service-${service.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                >
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                    <i className={`${service.icon} text-primary-foreground`}></i>
                  </div>
                  <h3 className="font-heading font-semibold text-xl mb-3">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
