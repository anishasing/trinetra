export interface BusinessInfo {
  name: string;
  address: string;
  phone: string;
  instagram: string;
  hours: {
    weekdays: string;
    sunday: string;
  };
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
}

export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  service?: string;
  message?: string;
}

export const businessInfo: BusinessInfo = {
  name: "Trinetra Couture",
  address: "Shop No-09, Infront of Bank of Maharashtra, Bliss County, Pune, Maharashtra 412105",
  phone: "7276140225",
  instagram: "@trinetra_couture98",
  hours: {
    weekdays: "Monday - Saturday: 10:00 AM - 8:00 PM",
    sunday: "Sunday: 11:00 AM - 6:00 PM"
  }
};

export const galleryItems: GalleryItem[] = [
  {
    id: "1",
    title: "Midnight Elegance",
    category: "evening",
    imageUrl: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=533",
    description: "Evening Gown"
  },
  {
    id: "2",
    title: "Eternal Romance",
    category: "bridal",
    imageUrl: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=533",
    description: "Bridal Collection"
  },
  {
    id: "3",
    title: "Urban Sophistication",
    category: "casual",
    imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=533",
    description: "Casual Couture"
  },
  {
    id: "4",
    title: "Golden Accents",
    category: "accessories",
    imageUrl: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=533",
    description: "Accessories"
  },
  {
    id: "5",
    title: "Cocktail Dreams",
    category: "evening",
    imageUrl: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=533",
    description: "Evening Wear"
  },
  {
    id: "6",
    title: "Timeless Grace",
    category: "formal",
    imageUrl: "https://images.unsplash.com/photo-1523779105320-d1cd346ff52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=533",
    description: "Formal Collection"
  }
];
