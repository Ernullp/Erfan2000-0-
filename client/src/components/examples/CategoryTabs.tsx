import CategoryTabs from "../CategoryTabs";
import { Sparkles, Flame, Percent, TrendingUp, Star } from "lucide-react";

// todo: remove mock functionality
const mockProducts = [
  {
    id: "1",
    name: "کرم پودر ضد آب لورآل",
    brand: "لورآل پاریس",
    image: "https://images.unsplash.com/photo-1631730486784-5c89e1f3a5ea?w=400&h=400&fit=crop",
    price: 890000,
    originalPrice: 1250000,
    rating: 4.5,
    reviewCount: 234,
    discount: 29,
    badges: ["پرفروش"],
    freeShipping: true,
    inStock: true,
  },
  {
    id: "2",
    name: "ریمل حجم‌دهنده میبلین",
    brand: "میبلین",
    image: "https://images.unsplash.com/photo-1597225244660-1cd128c64284?w=400&h=400&fit=crop",
    price: 450000,
    originalPrice: 580000,
    rating: 4.8,
    reviewCount: 567,
    discount: 22,
    freeShipping: true,
    inStock: true,
  },
  {
    id: "3",
    name: "رژ لب مایع مات نیکس",
    brand: "نیکس",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400&h=400&fit=crop",
    price: 320000,
    rating: 4.3,
    reviewCount: 189,
    badges: ["جدید"],
    inStock: true,
  },
  {
    id: "4",
    name: "سرم ویتامین C نوتروژنا",
    brand: "نوتروژنا",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop",
    price: 750000,
    originalPrice: 950000,
    rating: 4.7,
    reviewCount: 421,
    discount: 21,
    freeShipping: true,
    inStock: true,
  },
];

const mockCategories = [
  { id: "popular", name: "پرفروش‌ها", icon: Flame, products: mockProducts },
  { id: "new", name: "جدیدترین‌ها", icon: Sparkles, products: mockProducts },
  { id: "discount", name: "تخفیف‌دار", icon: Percent, products: mockProducts },
  { id: "trending", name: "پرطرفدار", icon: TrendingUp, products: mockProducts },
  { id: "top-rated", name: "بالاترین امتیاز", icon: Star, products: mockProducts },
];

export default function CategoryTabsExample() {
  return (
    <CategoryTabs 
      categories={mockCategories}
      title="دسته‌بندی محصولات"
      onViewAll={(id) => console.log("مشاهده همه:", id)}
      onAddToCart={(p) => console.log("سبد خرید:", p.name)}
    />
  );
}
