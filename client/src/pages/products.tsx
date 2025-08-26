import { useEffect } from "react";
import FadeIn from "@/components/ui/fade-in";

export default function Products() {
  useEffect(() => {
    document.title = "Products - Nurshah Export | Premium Cotton & Yarn";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Premium quality cotton and yarn for global textile markets. Raw cotton, processed cotton, and cotton yarn in various counts and quality grades.");
    }
  }, []);

  return (
    <div className="pt-16">
      <section className="golden-ratio-section bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <FadeIn>
              <h1 className="font-display font-bold text-3xl md:text-5xl text-foreground mb-4">Our Core Products</h1>
              <p className="text-xl text-muted-foreground">Premium quality cotton and yarn for global textile markets</p>
            </FadeIn>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Cotton Section */}
            <FadeIn delay={200}>
              <div className="bg-card border border-border rounded-xl p-8" data-testid="cotton-section">
                <h2 className="font-display font-bold text-2xl md:text-3xl mb-6">Cotton</h2>
                
                <div className="grid sm:grid-cols-2 gap-6 mb-8">
                  <img 
                    src="https://pixabay.com/get/g3b333ce7bacb1f5810356dde75e05dfad5f9c188c4549ef68c9d87843542ecd51dbfee2b35834524412bfdc55e93347264d815bfdb81ffae8ac056adf28e2f49_1280.jpg" 
                    alt="Raw cotton bales stored in industrial warehouse" 
                    className="rounded-lg w-full h-48 object-cover" 
                  />
                  <img 
                    src="https://pixabay.com/get/gd7f18023127c7a83dd45afbef81c378a9645b054fc21cb88a4711c5bab209ea9c84470f46afc3c55750f39f367aa034b45c18635f9fc00d0b699e7f87989887f_1280.jpg" 
                    alt="Cotton processing and quality inspection facility" 
                    className="rounded-lg w-full h-48 object-cover" 
                  />
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <i className="fas fa-check-circle text-primary mt-1"></i>
                    <div>
                      <h4 className="font-heading font-semibold">Raw Cotton</h4>
                      <p className="text-muted-foreground">Premium grade raw cotton from certified farms with various staple lengths and micronaire values.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="fas fa-check-circle text-primary mt-1"></i>
                    <div>
                      <h4 className="font-heading font-semibold">Processed Cotton</h4>
                      <p className="text-muted-foreground">Clean, processed cotton ready for textile manufacturing with consistent quality standards.</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
            
            {/* Cotton Yarn Section */}
            <FadeIn delay={400}>
              <div className="bg-card border border-border rounded-xl p-8" data-testid="yarn-section">
                <h2 className="font-display font-bold text-2xl md:text-3xl mb-6">Cotton Yarn</h2>
                
                <div className="grid sm:grid-cols-2 gap-6 mb-8">
                  <img 
                    src="https://pixabay.com/get/gac9ec0d94c7b0e359b2910c10835ef87a552b77613c3f5a3af1c1916a307858519e542efb83024e09b10b2b48e779e88e45b3cff743e1d7fe0bbc7f6d588a6fa_1280.jpg" 
                    alt="Industrial yarn spools in modern textile factory" 
                    className="rounded-lg w-full h-48 object-cover" 
                  />
                  <img 
                    src="https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=300" 
                    alt="Modern textile mill machinery for yarn production" 
                    className="rounded-lg w-full h-48 object-cover" 
                  />
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <i className="fas fa-check-circle text-primary mt-1"></i>
                    <div>
                      <h4 className="font-heading font-semibold">Various Counts</h4>
                      <p className="text-muted-foreground">Multiple yarn counts available from Ne 10s to Ne 40s to meet diverse manufacturing needs.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="fas fa-check-circle text-primary mt-1"></i>
                    <div>
                      <h4 className="font-heading font-semibold">Quality Grades</h4>
                      <p className="text-muted-foreground">Different quality grades suitable for knitting, weaving, and specialized textile applications.</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
