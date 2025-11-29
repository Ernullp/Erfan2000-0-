import ProductCard from "../ProductCard";

// todo: remove mock functionality
const mockProduct = {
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
};

export default function ProductCardExample() {
  return (
    <div className="max-w-[280px] p-4">
      <ProductCard 
        product={mockProduct}
        onAddToCart={(p) => console.log("سبد خرید:", p.name)}
        onWishlist={(p) => console.log("علاقه‌مندی:", p.name)}
        onQuickView={(p) => console.log("نمایش سریع:", p.name)}
      />
    </div>
  );
}
