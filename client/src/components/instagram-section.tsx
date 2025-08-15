import { businessInfo } from "@/lib/types";

export default function InstagramSection() {
  const instagramPosts = [
    {
      id: "1",
      imageUrl: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
      alt: "Fashion shoot with elegant couture pieces"
    },
    {
      id: "2",
      imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
      alt: "Behind-the-scenes fashion design process"
    },
    {
      id: "3",
      imageUrl: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
      alt: "Stunning bridal outfit detail"
    },
    {
      id: "4",
      imageUrl: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300",
      alt: "Fashion accessories styled beautifully"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-burgundy to-burgundy/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6" data-testid="text-instagram-title">
          Follow Our Fashion Journey
        </h2>
        <p className="text-xl text-white/80 mb-12 max-w-3xl mx-auto" data-testid="text-instagram-description">
          Stay updated with our latest collections, styling tips, and behind-the-scenes moments on Instagram
        </p>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 mb-12">
          <div className="flex items-center justify-center mb-6">
            <i className="fab fa-instagram text-gold text-4xl mr-4"></i>
            <span className="text-white text-2xl font-semibold" data-testid="text-instagram-handle">
              {businessInfo.instagram}
            </span>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {instagramPosts.map((post) => (
              <div key={post.id} className="aspect-square rounded-xl overflow-hidden group cursor-pointer" data-testid={`instagram-post-${post.id}`}>
                <img 
                  src={post.imageUrl} 
                  alt={post.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  data-testid={`img-instagram-${post.id}`}
                />
              </div>
            ))}
          </div>
        </div>
        
        <a 
          href={`https://instagram.com/${businessInfo.instagram.replace('@', '')}`}
          target="_blank" 
          rel="noopener noreferrer"
          className="gold-gradient text-charcoal px-8 py-4 rounded-full font-semibold text-lg hover:shadow-lg transition-all transform hover:scale-105 inline-flex items-center"
          data-testid="link-instagram-follow"
        >
          <i className="fab fa-instagram mr-3 text-xl"></i>
          Follow {businessInfo.instagram}
        </a>
      </div>
    </section>
  );
}
