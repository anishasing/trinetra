import { useState } from "react";
import { Link, useLocation } from "wouter";
import logoImage from "@assets/file_00000000cd9861f7bc803cdd93c55568_1755244374304.png";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed w-full top-0 z-50 bg-pearl/95 backdrop-blur-sm border-b border-burgundy/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0">
            <Link href="/">
              <div className="cursor-pointer flex items-center">
                <img 
                  src={logoImage} 
                  alt="Trinetra Couture Logo" 
                  className="h-12 w-auto"
                  data-testid="logo-image"
                />
              </div>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-charcoal hover:text-burgundy px-3 py-2 text-sm font-medium transition-colors"
                data-testid="nav-home"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-charcoal hover:text-burgundy px-3 py-2 text-sm font-medium transition-colors"
                data-testid="nav-about"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('gallery')}
                className="text-charcoal hover:text-burgundy px-3 py-2 text-sm font-medium transition-colors"
                data-testid="nav-collection"
              >
                Collection
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-charcoal hover:text-burgundy px-3 py-2 text-sm font-medium transition-colors"
                data-testid="nav-contact"
              >
                Contact
              </button>
              <a 
                href="https://instagram.com/trinetra_couture98" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-burgundy text-pearl px-6 py-2 rounded-full text-sm font-medium hover:bg-burgundy/90 transition-colors"
                data-testid="nav-instagram"
              >
                <i className="fab fa-instagram mr-2"></i>Follow Us
              </a>
            </div>
          </div>
          
          <div className="md:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-charcoal hover:text-burgundy p-2"
              data-testid="button-mobile-menu"
            >
              <i className="fas fa-bars text-xl"></i>
            </button>
          </div>
        </div>
      </div>
      
      {isMobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-pearl border-t border-burgundy/10">
            <button 
              onClick={() => scrollToSection('home')}
              className="block px-3 py-2 text-base font-medium text-charcoal hover:text-burgundy w-full text-left"
              data-testid="mobile-nav-home"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="block px-3 py-2 text-base font-medium text-charcoal hover:text-burgundy w-full text-left"
              data-testid="mobile-nav-about"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('gallery')}
              className="block px-3 py-2 text-base font-medium text-charcoal hover:text-burgundy w-full text-left"
              data-testid="mobile-nav-collection"
            >
              Collection
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="block px-3 py-2 text-base font-medium text-charcoal hover:text-burgundy w-full text-left"
              data-testid="mobile-nav-contact"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
