export interface WardrobeItem {
  id: string;
  name: string;
  category: 'Tops' | 'Bottoms' | 'Ethnic' | 'Accessories' | 'Outerwear' | 'Footwear';
  image: string;
  description?: string;
}

export interface Outfit {
  id: string;
  name: string;
  description: string;
  items: WardrobeItem[];
  image: string;
  tags: string[];
  occasion?: string;
}

export interface User {
  name: string;
  email: string;
  memberSince: string;
  role: string;
  avatar: string;
}
