import backgroundImage from "@assets/envato-labs-ai-fec6c1a1-56b5-4fd1-a6cd-c19586a39b13_1755245788902.jpg";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center hero-pattern" style={{ backgroundColor: '#F4C2C2' }}>
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
        style={{
          backgroundImage: `url(${backgroundImage})`
        }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            <span className="font-crimson tracking-wider">TRINETRA</span>{" "}
            <span className="font-script text-gold text-4xl md:text-6xl">Couture</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 font-light">
            Ladies Only Traditional Sarees & Suits
          </p>
          <p className="text-lg text-white/80 mb-12 max-w-2xl mx-auto">
            Discover exquisite traditional sarees and suits crafted with precision and passion. Located in the heart of Pune, we specialize in authentic handwoven sarees and elegant suit sets for the modern Indian woman.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => scrollToSection('gallery')}
              className="gold-gradient text-charcoal px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transition-all transform hover:scale-105"
              data-testid="button-explore-collection"
            >
              Explore Collection
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-burgundy transition-all"
              data-testid="button-visit-boutique"
            >
              Visit Our Store
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
