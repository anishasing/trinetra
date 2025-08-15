import { businessInfo } from "@/lib/types";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-burgundy mb-8" data-testid="text-about-title">
              About Trinetra Couture
            </h2>
            <p className="text-lg text-charcoal/80 mb-6 leading-relaxed" data-testid="text-about-description-1">
              At Trinetra Couture, we believe that traditional sarees and suits are an art form that speaks to the soul. Our boutique in Pune has been a destination for discerning ladies who appreciate the finest in traditional Indian wear and authentic craftsmanship.
            </p>
            <p className="text-lg text-charcoal/80 mb-8 leading-relaxed" data-testid="text-about-description-2">
              Each piece in our collection is carefully curated from master weavers and designers across India. From handwoven silk sarees to elegant Anarkali suits, we ensure that every garment tells a story of Indian heritage, tradition, and timeless elegance.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              <div className="text-center" data-testid="feature-premium-quality">
                <div className="w-16 h-16 bg-burgundy rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-crown text-gold text-2xl"></i>
                </div>
                <h3 className="font-semibold text-charcoal mb-2">Premium Quality</h3>
                <p className="text-sm text-charcoal/70">Authentic handwoven sarees</p>
              </div>
              <div className="text-center" data-testid="feature-custom-design">
                <div className="w-16 h-16 bg-burgundy rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-palette text-gold text-2xl"></i>
                </div>
                <h3 className="font-semibold text-charcoal mb-2">Traditional Craft</h3>
                <p className="text-sm text-charcoal/70">Master weaver collections</p>
              </div>
              <div className="text-center" data-testid="feature-passionate-craft">
                <div className="w-16 h-16 bg-burgundy rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-heart text-gold text-2xl"></i>
                </div>
                <h3 className="font-semibold text-charcoal mb-2">Passionate Craft</h3>
                <p className="text-sm text-charcoal/70">Attention to every detail</p>
              </div>
            </div>
            
            <a 
              href={`https://instagram.com/${businessInfo.instagram.replace('@', '')}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center bg-burgundy text-pearl px-6 py-3 rounded-full font-medium hover:bg-burgundy/90 transition-colors"
              data-testid="link-follow-journey"
            >
              <i className="fab fa-instagram mr-2"></i>
              Follow Our Journey
            </a>
          </div>
          
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Trinetra Couture boutique interior" 
              className="rounded-2xl shadow-2xl w-full"
              data-testid="img-boutique-interior"
            />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 gold-gradient rounded-2xl opacity-20"></div>
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-burgundy rounded-2xl opacity-20"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
