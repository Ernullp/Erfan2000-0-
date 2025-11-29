import { useState } from "react";
import { Heart, ShoppingCart, Star, Truck, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

interface Product {
  id: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  discount?: number;
  badges?: string[];
  freeShipping?: boolean;
  inStock?: boolean;
}

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onWishlist?: (product: Product) => void;
  onQuickView?: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
  onWishlist,
  onQuickView,
}: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const formatPrice = (price: number) => {
    return price.toLocaleString("fa-IR");
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    onWishlist?.(product);
    console.log(isWishlisted ? "از علاقه‌مندی‌ها حذف شد" : "به علاقه‌مندی‌ها اضافه شد");
  };

  const handleAddToCart = () => {
    onAddToCart?.(product);
    console.log("به سبد خرید اضافه شد:", product.name);
  };

  return (
    <Card
      className="group relative overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:shadow-xl transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid={`card-product-${product.id}`}
    >
      {/* Image container */}
      <div className="relative aspect-square overflow-hidden bg-peach-light dark:bg-gray-800">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Badges */}
        <div className="absolute top-2 right-2 flex flex-col gap-1">
          {product.discount && (
            <Badge className="bg-fuchsia text-white border-0 text-xs font-bold px-2 py-0.5">
              {product.discount}٪ تخفیف
            </Badge>
          )}
          {product.badges?.map((badge) => (
            <Badge
              key={badge}
              className="bg-gold text-gray-900 border-0 text-[10px] font-bold px-2 py-0.5"
            >
              {badge}
            </Badge>
          ))}
          {product.freeShipping && (
            <Badge className="bg-green-500 text-white border-0 text-[10px] px-2 py-0.5 flex items-center gap-1">
              <Truck className="w-3 h-3" />
              ارسال رایگان
            </Badge>
          )}
        </div>

        {/* Wishlist button */}
        <Button
          variant="ghost"
          size="icon"
          className={`absolute top-2 left-2 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm shadow-md ${
            isWishlisted ? "text-red-500" : "text-gray-500"
          }`}
          onClick={handleWishlist}
          data-testid={`button-wishlist-${product.id}`}
        >
          <Heart className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`} />
        </Button>

        {/* Quick actions on hover */}
        <div
          className={`absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent transition-all duration-300 ${
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ visibility: isHovered ? "visible" : "hidden" }}
        >
          <div className="flex gap-2">
            <Button
              size="sm"
              className="flex-1 bg-fuchsia hover:bg-fuchsia-dark text-white rounded-lg text-xs"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              data-testid={`button-add-cart-${product.id}`}
            >
              <ShoppingCart className="w-4 h-4 ml-1" />
              افزودن به سبد
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="rounded-lg bg-white/90 hover:bg-white"
              onClick={() => {
                onQuickView?.(product);
                console.log("نمایش سریع:", product.name);
              }}
              data-testid={`button-quickview-${product.id}`}
            >
              <Eye className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Out of stock overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Badge className="bg-red-500 text-white text-sm px-4 py-2">
              ناموجود
            </Badge>
          </div>
        )}
      </div>

      {/* Product info */}
      <div className="p-3">
        {/* Brand */}
        <span className="text-xs text-muted-foreground">{product.brand}</span>

        {/* Name */}
        <h3 className="font-medium text-sm text-foreground mt-1 line-clamp-2 min-h-[2.5rem]">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2">
          <div className="flex items-center">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(product.rating)
                    ? "fill-gold text-gold"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">
            ({product.reviewCount.toLocaleString("fa-IR")})
          </span>
        </div>

        {/* Price */}
        <div className="mt-3 flex items-end justify-between gap-2">
          <div>
            {product.originalPrice && (
              <span className="text-xs text-muted-foreground line-through block">
                {formatPrice(product.originalPrice)} تومان
              </span>
            )}
            <span className="text-lg font-bold text-fuchsia">
              {formatPrice(product.price)}
              <span className="text-xs font-normal mr-1">تومان</span>
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}
