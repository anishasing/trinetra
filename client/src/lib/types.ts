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
    title: "Royal Banarasi Silk",
    category: "silk",
    imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=533",
    description: "Handwoven Banarasi Silk Saree"
  },
  {
    id: "2",
    title: "Bridal Kanjeevaram",
    category: "bridal",
    imageUrl: "https://images.unsplash.com/photo-1583391733956-6c78276477e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=533",
    description: "Traditional Kanjeevaram Bridal Saree"
  },
  {
    id: "3",
    title: "Cotton Handloom",
    category: "cotton",
    imageUrl: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=533",
    description: "Pure Cotton Handloom Saree"
  },
  {
    id: "4",
    title: "Elegant Chiffon",
    category: "chiffon",
    imageUrl: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=533",
    description: "Designer Chiffon Saree"
  },
  {
    id: "5",
    title: "Festive Georgette",
    category: "georgette",
    imageUrl: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=533",
    description: "Party Wear Georgette Saree"
  },
  {
    id: "6",
    title: "Traditional Patola",
    category: "silk",
    imageUrl: "https://images.unsplash.com/photo-1523779105320-d1cd346ff52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=533",
    description: "Authentic Patola Silk Saree"
  },
  {
    id: "7",
    title: "Mysore Silk Elegance",
    category: "silk",
    imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=533",
    description: "Pure Mysore Silk Saree"
  },
  {
    id: "8",
    title: "Tussar Silk Beauty",
    category: "silk",
    imageUrl: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=533",
    description: "Handwoven Tussar Silk"
  },
  {
    id: "9",
    title: "Elegant Anarkali Suit",
    category: "suits",
    imageUrl: "https://images.unsplash.com/photo-1583391733956-6c78276477e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=533",
    description: "Traditional Anarkali Suit Set"
  },
  {
    id: "10",
    title: "Punjabi Patiala Suit",
    category: "suits",
    imageUrl: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=533",
    description: "Classic Patiala Suit"
  },
  {
    id: "11",
    title: "Designer Palazzo Suit",
    category: "suits",
    imageUrl: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=533",
    description: "Modern Palazzo Suit Set"
  },
  {
    id: "12",
    title: "Traditional Churidar",
    category: "suits",
    imageUrl: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=533",
    description: "Classic Churidar Suit"
  }
];
