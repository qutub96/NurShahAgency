import FadeIn from "@/components/ui/fade-in";

export default function ProductHighlight() {
  return (
    <section className="golden-ratio-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <FadeIn>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-foreground mb-4">Our Core Products</h2>
            <p className="text-xl text-muted-foreground">Premium cotton and yarn solutions for global markets</p>
          </FadeIn>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          <FadeIn delay={200}>
            <div data-testid="product-cotton">
              <img 
                src="https://pixabay.com/get/g6bcac2a1ede7d437a5a68448243a747c450adb4cbecae4227fc371ddc44f8f9fb99fbf9e4e1c4f37518aae7abac0976b3ff084c221671ecc007e5dcef03a2132_1280.jpg" 
                alt="Premium cotton bales in warehouse" 
                className="rounded-xl shadow-lg w-full h-64 object-cover mb-6" 
              />
              <h3 className="font-heading font-semibold text-2xl mb-4">Premium Cotton</h3>
              <p className="text-muted-foreground leading-relaxed">
                High-grade raw and processed cotton sourced from certified farms. Available in various grades and qualities to meet international textile industry standards.
              </p>
            </div>
          </FadeIn>
          
          <FadeIn delay={400}>
            <div data-testid="product-yarn">
              <img 
                src="https://pixabay.com/get/g18dbb4bb25c921cd97614f6a0f910f0e80611d3b94042f37780e4c3fa11d15fa8f4d049167d1060c6b6a5f7d36c0a1f4627111a982809486d6e0a167cb06757b_1280.jpg" 
                alt="Professional yarn spools for textile manufacturing" 
                className="rounded-xl shadow-lg w-full h-64 object-cover mb-6" 
              />
              <h3 className="font-heading font-semibold text-2xl mb-4">Cotton Yarn</h3>
              <p className="text-muted-foreground leading-relaxed">
                Superior cotton yarn in various counts and quality grades. Perfect for textile manufacturing, knitting, and weaving applications across diverse industries.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
