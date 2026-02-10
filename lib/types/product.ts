export type Product = {
  id: string;
  name: string;
  description: string;
  ageRange: string;
  price: number;
  imageUrl: string;
  images?: string[];
  tags: string[];
  categorySlug: string;
  colors?: string[];
  discountPercent?: number;
  badge?: string;
};
