import { businessInfo } from "@/lib/types";
import logoImage from "@assets/file_00000000cd9861f7bc803cdd93c55568_1755244374304.png";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-charcoal text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="mb-4">
              <img 
                src={logoImage} 
                alt="Trinetra Couture Logo" 
                className="h-16 w-auto"
                data-testid="footer-logo-image"
              />
            </div>
            <p className="text-white/70 mb-4" data-testid="text-footer-description">
              Where tradition meets elegance in every weave. Experience the finest collection of traditional sarees and suits at our Pune boutique.
            </p>
            <div className="flex space-x-4">
              <a 
                href={`https://instagram.com/${businessInfo.instagram.replace('@', '')}`}
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-burgundy rounded-full flex items-center justify-center hover:bg-gold hover:text-charcoal transition-colors"
                data-testid="link-footer-instagram"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a 
                href={`tel:${businessInfo.phone}`}
                className="w-10 h-10 bg-burgundy rounded-full flex items-center justify-center hover:bg-gold hover:text-charcoal transition-colors"
                data-testid="link-footer-phone"
              >
                <i className="fas fa-phone"></i>
              </a>
              <button 
                onClick={() => scrollToSection('contact')}
                className="w-10 h-10 bg-burgundy rounded-full flex items-center justify-center hover:bg-gold hover:text-charcoal transition-colors"
                data-testid="button-footer-contact"
              >
                <i className="fas fa-envelope"></i>
              </button>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4" data-testid="text-footer-quicklinks">Quick Links</h4>
            <ul className="space-y-2 text-white/70">
              <li>
                <button 
                  onClick={() => scrollToSection('home')}
                  className="hover:text-gold transition-colors"
                  data-testid="link-footer-home"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="hover:text-gold transition-colors"
                  data-testid="link-footer-about"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('gallery')}
                  className="hover:text-gold transition-colors"
                  data-testid="link-footer-collection"
                >
                  Collection
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="hover:text-gold transition-colors"
                  data-testid="link-footer-contact"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4" data-testid="text-footer-contactinfo">Contact Info</h4>
            <div className="space-y-2 text-white/70">
              <p data-testid="text-footer-address">{businessInfo.address}</p>
              <p>
                Phone: <a 
                  href={`tel:${businessInfo.phone}`}
                  className="hover:text-gold transition-colors"
                  data-testid="text-footer-phone"
                >
                  +91 {businessInfo.phone}
                </a>
              </p>
              <p>
                Instagram: <a 
                  href={`https://instagram.com/${businessInfo.instagram.replace('@', '')}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors"
                  data-testid="text-footer-instagram"
                >
                  {businessInfo.instagram}
                </a>
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-white/50" data-testid="text-footer-copyright">
            © 2024 Trinetra Couture. All rights reserved. | Crafted with passion for fashion excellence.
          </p>
        </div>
      </div>
    </footer>
  );
}
