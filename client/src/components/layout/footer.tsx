export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-sm flex items-center justify-center">
                <i className="fas fa-globe text-primary-foreground text-lg"></i>
              </div>
              <span className="font-heading font-bold text-xl">Nurshah Export</span>
            </div>
            <p className="text-background/80 mb-4">
              Your trusted partner for global cotton and yarn trade. Connecting suppliers and buyers across continents with transparency and efficiency.
            </p>
            <div className="flex gap-4">
              <a 
                href="#" 
                target="_blank" 
                className="text-background/60 hover:text-primary transition-colors duration-300"
                data-testid="footer-linkedin"
              >
                <i className="fab fa-linkedin-in text-xl"></i>
              </a>
              <a 
                href="https://wa.me/905377489978" 
                target="_blank" 
                className="text-background/60 hover:text-primary transition-colors duration-300"
                data-testid="footer-whatsapp"
              >
                <i className="fab fa-whatsapp text-xl"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-background/80 hover:text-primary transition-colors duration-300">Home</a></li>
              <li><a href="/about" className="text-background/80 hover:text-primary transition-colors duration-300">About</a></li>
              <li><a href="/services" className="text-background/80 hover:text-primary transition-colors duration-300">Services</a></li>
              <li><a href="/products" className="text-background/80 hover:text-primary transition-colors duration-300">Products</a></li>
              <li><a href="/contact" className="text-background/80 hover:text-primary transition-colors duration-300">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-2 text-background/80">
              <li className="flex items-center gap-2">
                <i className="fab fa-whatsapp text-green-400"></i>
                <span>+90 (537) 748 99 78</span>
              </li>
              <li className="flex items-center gap-2">
                <i className="fas fa-envelope"></i>
                <span>info@nurshah.com</span>
              </li>
              <li className="flex items-center gap-2">
                <i className="fas fa-map-marker-alt"></i>
                <span>Turkey & Pakistan</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-background/20 mt-8 pt-8 text-center">
          <p className="text-background/60">
            © 2024 Nurshah Export. All rights reserved. | Professional import-export commission agency specializing in cotton and yarn trade.
          </p>
        </div>
      </div>
    </footer>
  );
}
