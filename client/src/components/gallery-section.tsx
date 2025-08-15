import { useState } from "react";
import { galleryItems, type GalleryItem } from "@/lib/types";

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", label: "All Collection" },
    { id: "silk", label: "Silk Sarees" },
    { id: "cotton", label: "Cotton Sarees" },
    { id: "suits", label: "Traditional Suits" },
    { id: "bridal", label: "Bridal Wear" },
    { id: "chiffon", label: "Chiffon Sarees" },
    { id: "georgette", label: "Georgette Sarees" }
  ];

  const filteredItems = selectedCategory === "all" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="gallery" className="py-20 bg-pearl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-burgundy mb-6" data-testid="text-gallery-title">
            Our Traditional Collection
          </h2>
          <p className="text-xl text-charcoal/70 max-w-3xl mx-auto" data-testid="text-gallery-description">
            Discover our carefully curated selection of traditional sarees and suits, each piece handwoven to perfection and designed to celebrate the timeless beauty of Indian heritage.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-colors ${
                selectedCategory === category.id
                  ? "bg-burgundy text-pearl"
                  : "bg-cream text-charcoal hover:bg-burgundy hover:text-pearl"
              }`}
              data-testid={`button-category-${category.id}`}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item: GalleryItem) => (
            <div key={item.id} className="group hover-lift bg-white rounded-2xl overflow-hidden shadow-lg" data-testid={`card-gallery-${item.id}`}>
              <div className="aspect-[3/4] overflow-hidden">
                <img 
                  src={item.imageUrl} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  data-testid={`img-gallery-${item.id}`}
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-charcoal mb-1" data-testid={`text-gallery-title-${item.id}`}>
                  {item.title}
                </h3>
                <p className="text-sm text-charcoal/60" data-testid={`text-gallery-description-${item.id}`}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button 
            onClick={scrollToContact}
            className="gold-gradient text-charcoal px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transition-all transform hover:scale-105"
            data-testid="button-schedule-consultation"
          >
            Schedule Personal Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
