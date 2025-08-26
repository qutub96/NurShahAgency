import { Link } from "wouter";
import FadeIn from "@/components/ui/fade-in";

export default function HeroSection() {
  return (
    <section className="pt-16 min-h-screen flex items-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-muted via-background to-accent/20"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-12 items-center relative z-10">
        {/* Left content - Golden ratio positioning (3/5) */}
        <div className="lg:col-span-3">
          <FadeIn>
            <h1 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl text-foreground leading-tight mb-6">
              We Weave Global 
              <span className="text-primary"> Connections</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              Reliable cotton & yarn brokerage — connecting suppliers and buyers across Turkey, Pakistan, China, Europe, and the US.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <a className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-4 rounded-lg font-heading font-semibold text-lg transition-all duration-300 hover:scale-105 text-center inline-block" data-testid="cta-start-trading">
                  Start Trading with Us
                </a>
              </Link>
              <a 
                href="https://wa.me/905377489978" 
                target="_blank" 
                rel="noopener noreferrer"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 rounded-lg font-heading font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-2"
                data-testid="cta-whatsapp"
              >
                <i className="fab fa-whatsapp"></i>
                WhatsApp
              </a>
            </div>
          </FadeIn>
        </div>
        
        {/* Right content - Hero image (2/5) */}
        <div className="lg:col-span-2">
          <FadeIn delay={300}>
            <img 
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
              alt="Global shipping containers at port terminal" 
              className="rounded-xl shadow-2xl w-full h-auto transform hover:scale-105 transition-transform duration-500" 
            />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
