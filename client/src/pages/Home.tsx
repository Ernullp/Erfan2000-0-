import { useState } from "react";
import { Sparkles, Flame, Percent, TrendingUp, Star } from "lucide-react";
import MarketingHeader from "@/components/MarketingHeader";
import StoryCircles from "@/components/StoryCircles";
import CountdownTimer from "@/components/CountdownTimer";
import HeroBentoGrid from "@/components/HeroBentoGrid";
import CategoryTabs from "@/components/CategoryTabs";
import PromotionalBanner from "@/components/PromotionalBanner";
import BrandShowcase from "@/components/BrandShowcase";
import Footer from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";
import QuickViewModal from "@/components/QuickViewModal";
import { useToast } from "@/hooks/use-toast";

// todo: remove mock functionality
const mockStories = [
  { id: "1", name: "لورآل پاریس", image: "https://logo.clearbit.com/loreal.com", isNew: true },
  { id: "2", name: "نوتروژنا", image: "https://logo.clearbit.com/neutrogena.com", isNew: true },
  { id: "3", name: "میبلین", image: "https://logo.clearbit.com/maybelline.com" },
  { id: "4", name: "نیوآ", image: "https://logo.clearbit.com/nivea.com" },
  { id: "5", name: "اوسرین", image: "https://logo.clearbit.com/eucerin.com", isNew: true },
  { id: "6", name: "رولون", image: "https://logo.clearbit.com/revlon.com" },
  { id: "7", name: "ایسنس", image: "https://logo.clearbit.com/essence.eu" },
  { id: "8", name: "کیکو میلانو", image: "https://logo.clearbit.com/kikocosmetics.com" },
  { id: "9", name: "نیکس", image: "https://logo.clearbit.com/nyxcosmetics.com", isNew: true },
  { id: "10", name: "فلورمار", image: "https://logo.clearbit.com/flormar.com" },
  { id: "11", name: "مک", image: "https://logo.clearbit.com/maccosmetics.com" },
  { id: "12", name: "شانل", image: "https://logo.clearbit.com/chanel.com" },
];

const mockBentoItems = [
  {
    id: "1",
    title: "مجموعه آرایش صورت",
    subtitle: "بهترین برندهای جهانی",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=400&fit=crop",
    discount: 40,
    badge: "پرفروش",
    size: "large" as const,
    gradient: "pink",
  },
  {
    id: "2",
    title: "مراقبت پوست",
    subtitle: "سرم و کرم‌های ضدچروک",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=300&fit=crop",
    discount: 30,
    size: "medium" as const,
    gradient: "purple",
  },
  {
    id: "3",
    title: "رژ لب مات",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=300&h=200&fit=crop",
    badge: "جدید",
    size: "small" as const,
    gradient: "pink",
  },
  {
    id: "4",
    title: "ست عطر و ادکلن",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=300&h=200&fit=crop",
    discount: 25,
    size: "small" as const,
    gradient: "gold",
  },
  {
    id: "5",
    title: "لوازم مراقبت مو",
    subtitle: "شامپو و نرم‌کننده",
    image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=400&h=300&fit=crop",
    size: "medium" as const,
    gradient: "purple",
  },
  {
    id: "6",
    title: "پالت سایه چشم",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=300&h=200&fit=crop",
    discount: 50,
    badge: "فروش ویژه",
    size: "small" as const,
    gradient: "pink",
  },
];

const mockProducts = [
  {
    id: "1",
    name: "کرم پودر ضد آب لورآل پاریس مدل Infallible",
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
    name: "ریمل حجم‌دهنده میبلین مدل Lash Sensational",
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
    name: "رژ لب مایع مات نیکس مدل Soft Matte",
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
  {
    id: "5",
    name: "پالت سایه چشم ۱۲ رنگ رولون",
    brand: "رولون",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=400&fit=crop",
    price: 680000,
    originalPrice: 850000,
    rating: 4.4,
    reviewCount: 312,
    discount: 20,
    badges: ["محبوب"],
    inStock: true,
  },
  {
    id: "6",
    name: "کرم مرطوب‌کننده شب نیوآ",
    brand: "نیوآ",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=400&fit=crop",
    price: 280000,
    rating: 4.6,
    reviewCount: 678,
    freeShipping: true,
    inStock: true,
  },
  {
    id: "7",
    name: "ضد آفتاب رنگی اوسرین SPF50",
    brand: "اوسرین",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop",
    price: 920000,
    originalPrice: 1100000,
    rating: 4.9,
    reviewCount: 892,
    discount: 16,
    badges: ["برترین"],
    freeShipping: true,
    inStock: true,
  },
  {
    id: "8",
    name: "خط چشم ماژیکی ایسنس",
    brand: "ایسنس",
    image: "https://images.unsplash.com/photo-1583241475880-083f84372725?w=400&h=400&fit=crop",
    price: 180000,
    rating: 4.2,
    reviewCount: 445,
    inStock: true,
  },
  {
    id: "9",
    name: "ماسک صورت ورقه‌ای گارنیه",
    brand: "گارنیه",
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&h=400&fit=crop",
    price: 95000,
    rating: 4.1,
    reviewCount: 234,
    badges: ["اقتصادی"],
    inStock: true,
  },
  {
    id: "10",
    name: "عطر زنانه ورساچه برایت کریستال",
    brand: "ورساچه",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop",
    price: 2450000,
    originalPrice: 2900000,
    rating: 4.8,
    reviewCount: 156,
    discount: 15,
    freeShipping: true,
    inStock: true,
  },
];

const mockCategories = [
  { id: "popular", name: "پرفروش‌ها", icon: Flame, products: mockProducts },
  { id: "new", name: "جدیدترین‌ها", icon: Sparkles, products: [...mockProducts].reverse() },
  { id: "discount", name: "تخفیف‌دار", icon: Percent, products: mockProducts.filter(p => p.discount) },
  { id: "trending", name: "پرطرفدار", icon: TrendingUp, products: mockProducts.slice(0, 8) },
  { id: "top-rated", name: "بالاترین امتیاز", icon: Star, products: [...mockProducts].sort((a, b) => b.rating - a.rating) },
];

const mockBrands = [
  { id: "1", name: "لورآل", logo: "https://logo.clearbit.com/loreal.com", productsCount: 234 },
  { id: "2", name: "نوتروژنا", logo: "https://logo.clearbit.com/neutrogena.com", productsCount: 156 },
  { id: "3", name: "میبلین", logo: "https://logo.clearbit.com/maybelline.com", productsCount: 189 },
  { id: "4", name: "نیوآ", logo: "https://logo.clearbit.com/nivea.com", productsCount: 98 },
  { id: "5", name: "اوسرین", logo: "https://logo.clearbit.com/eucerin.com", productsCount: 76 },
  { id: "6", name: "رولون", logo: "https://logo.clearbit.com/revlon.com", productsCount: 124 },
  { id: "7", name: "نیکس", logo: "https://logo.clearbit.com/nyxcosmetics.com", productsCount: 167 },
  { id: "8", name: "فلورمار", logo: "https://logo.clearbit.com/flormar.com", productsCount: 89 },
];

interface CartItem {
  id: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  quantity: number;
}

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<any>(null);
  const { toast } = useToast();

  // todo: remove mock functionality - Sale ends in 8 hours
  const saleEndTime = new Date(Date.now() + 8 * 60 * 60 * 1000);

  const handleAddToCart = (product: any, quantity: number = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          brand: product.brand,
          image: product.image || product.images?.[0],
          price: product.price,
          quantity,
        },
      ];
    });
    toast({
      title: "به سبد خرید اضافه شد",
      description: product.name,
    });
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    if (quantity === 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
    } else {
      setCartItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity } : item))
      );
    }
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    toast({
      title: "از سبد خرید حذف شد",
      variant: "destructive",
    });
  };

  const handleQuickView = (product: any) => {
    setQuickViewProduct({
      ...product,
      images: product.images || [product.image],
      description: "محصول با کیفیت بالا از برندهای معتبر جهانی. ضمانت اصالت و ارسال سریع.",
      features: ["کیفیت تضمین شده", "ارسال سریع", "ضمانت بازگشت کالا", "پشتیبانی ۲۴ ساعته"],
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <MarketingHeader
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        onSearchSubmit={(query) => {
          toast({
            title: "جستجو",
            description: `در حال جستجوی "${query}"...`,
          });
        }}
      />

      {/* Story circles */}
      <StoryCircles stories={mockStories} />

      {/* Countdown timer */}
      <CountdownTimer
        endTime={saleEndTime}
        title="فروش ویژه دیوانه‌وار"
        subtitle="تخفیف‌های باورنکردنی تا پایان امشب"
      />

      {/* Hero bento grid */}
      <HeroBentoGrid items={mockBentoItems} />

      {/* Promotional banner */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <PromotionalBanner
          title="خرید اول با ۲۰٪ تخفیف"
          subtitle="کد: WELCOME20"
          buttonText="همین الان خرید کنید"
          variant="gradient"
        />
      </div>

      {/* Category tabs with products */}
      <CategoryTabs
        categories={mockCategories}
        title="محصولات پرطرفدار"
        onAddToCart={(product) => handleAddToCart(product)}
      />

      {/* Another promotional banner */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <PromotionalBanner
          title="ارسال رایگان سفارش بالای ۵۰۰ هزار تومان"
          variant="gold"
          buttonText="شروع خرید"
        />
      </div>

      {/* Brand showcase */}
      <BrandShowcase brands={mockBrands} title="برندهای محبوب" />

      {/* Footer */}
      <Footer />

      {/* Cart sidebar */}
      <CartSidebar
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          toast({
            title: "در حال انتقال به صفحه پرداخت",
          });
        }}
      />

      {/* Quick view modal */}
      <QuickViewModal
        isOpen={!!quickViewProduct}
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(product, quantity) => {
          handleAddToCart(product, quantity);
          setQuickViewProduct(null);
        }}
        onWishlist={(product) => {
          toast({
            title: "به علاقه‌مندی‌ها اضافه شد",
            description: product.name,
          });
        }}
      />
    </div>
  );
}
