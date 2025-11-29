import { useState } from "react";
import QuickViewModal from "../QuickViewModal";
import { Button } from "@/components/ui/button";

// todo: remove mock functionality
const mockProduct = {
  id: "1",
  name: "کرم پودر ضد آب لورآل پاریس مدل Infallible",
  brand: "لورآل پاریس",
  images: [
    "https://images.unsplash.com/photo-1631730486784-5c89e1f3a5ea?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&h=600&fit=crop",
  ],
  price: 890000,
  originalPrice: 1250000,
  rating: 4.5,
  reviewCount: 234,
  discount: 29,
  description: "کرم پودر ضد آب با پوشش‌دهی کامل و ماندگاری ۲۴ ساعته. فرمول سبک و بدون احساس سنگینی روی پوست.",
  features: [
    "پوشش‌دهی کامل",
    "ماندگاری ۲۴ ساعته",
    "ضد آب و عرق",
    "مناسب انواع پوست",
  ],
  inStock: true,
};

export default function QuickViewModalExample() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>نمایش سریع</Button>
      <QuickViewModal
        isOpen={isOpen}
        product={mockProduct}
        onClose={() => setIsOpen(false)}
        onAddToCart={(p, q) => console.log("سبد خرید:", p.name, "تعداد:", q)}
        onWishlist={(p) => console.log("علاقه‌مندی:", p.name)}
      />
    </div>
  );
}
