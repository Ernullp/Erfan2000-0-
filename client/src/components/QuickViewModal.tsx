import { useState } from "react";
import { X, Heart, ShoppingCart, Star, Truck, Shield, Check, Minus, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Product {
  id: string;
  name: string;
  brand: string;
  images: string[];
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  discount?: number;
  description?: string;
  features?: string[];
  inStock?: boolean;
}

interface QuickViewModalProps {
  isOpen: boolean;
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onWishlist: (product: Product) => void;
}

export default function QuickViewModal({
  isOpen,
  product,
  onClose,
  onAddToCart,
  onWishlist,
}: QuickViewModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  if (!isOpen || !product) return null;

  const formatPrice = (price: number) => {
    return price.toLocaleString("fa-IR");
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    onWishlist(product);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-4xl bg-white dark:bg-gray-900 rounded-2xl z-50 overflow-hidden shadow-2xl">
        <div className="max-h-[90vh] overflow-y-auto">
          {/* Close button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 left-4 z-10 bg-white/80 dark:bg-gray-800/80 rounded-full"
            onClick={onClose}
            data-testid="button-close-modal"
          >
            <X className="w-5 h-5" />
          </Button>

          <div className="grid md:grid-cols-2 gap-0">
            {/* Image section */}
            <div className="relative bg-peach-light dark:bg-gray-800 p-4 md:p-8">
              {/* Main image */}
              <div className="relative aspect-square rounded-xl overflow-hidden">
                <img
                  src={product.images[currentImageIndex]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />

                {/* Navigation arrows */}
                {product.images.length > 1 && (
                  <>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full"
                      onClick={prevImage}
                      data-testid="button-prev-image"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full"
                      onClick={nextImage}
                      data-testid="button-next-image"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </Button>
                  </>
                )}

                {/* Badges */}
                {product.discount && (
                  <Badge className="absolute top-4 right-4 bg-fuchsia text-white border-0 text-sm font-bold">
                    {product.discount}٪ تخفیف
                  </Badge>
                )}
              </div>

              {/* Thumbnail images */}
              {product.images.length > 1 && (
                <div className="flex gap-2 mt-4 justify-center">
                  {product.images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                        index === currentImageIndex
                          ? "border-fuchsia"
                          : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                      data-testid={`button-thumbnail-${index}`}
                    >
                      <img
                        src={img}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info section */}
            <div className="p-6 md:p-8 flex flex-col">
              {/* Brand */}
              <span className="text-sm text-muted-foreground">{product.brand}</span>

              {/* Name */}
              <h2 className="text-xl md:text-2xl font-bold mt-1">{product.name}</h2>

              {/* Rating */}
              <div className="flex items-center gap-2 mt-3">
                <div className="flex items-center">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? "fill-gold text-gold"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  ({product.reviewCount.toLocaleString("fa-IR")} نظر)
                </span>
              </div>

              {/* Price */}
              <div className="mt-4">
                {product.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">
                    {formatPrice(product.originalPrice)} تومان
                  </span>
                )}
                <div className="text-2xl font-bold text-fuchsia">
                  {formatPrice(product.price)}
                  <span className="text-sm font-normal mr-1">تومان</span>
                </div>
              </div>

              {/* Description */}
              {product.description && (
                <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
                  {product.description}
                </p>
              )}

              {/* Features */}
              {product.features && product.features.length > 0 && (
                <div className="mt-4 space-y-2">
                  {product.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-green-500" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Trust badges */}
              <div className="flex gap-4 mt-6 py-4 border-t border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Truck className="w-4 h-4 text-fuchsia" />
                  <span>ارسال رایگان</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="w-4 h-4 text-fuchsia" />
                  <span>ضمانت اصالت</span>
                </div>
              </div>

              {/* Quantity and actions */}
              <div className="mt-auto pt-6 space-y-4">
                {/* Quantity selector */}
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground">تعداد:</span>
                  <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      data-testid="button-quantity-decrease"
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="w-10 text-center font-medium">
                      {quantity.toLocaleString("fa-IR")}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9"
                      onClick={() => setQuantity(quantity + 1)}
                      data-testid="button-quantity-increase"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex gap-3">
                  <Button
                    className="flex-1 bg-fuchsia hover:bg-fuchsia-dark text-white rounded-xl py-3"
                    onClick={() => {
                      onAddToCart(product, quantity);
                      console.log("به سبد خرید اضافه شد:", product.name, "تعداد:", quantity);
                    }}
                    disabled={!product.inStock}
                    data-testid="button-add-to-cart"
                  >
                    <ShoppingCart className="w-5 h-5 ml-2" />
                    {product.inStock ? "افزودن به سبد خرید" : "ناموجود"}
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className={`rounded-xl ${isWishlisted ? "text-red-500 border-red-500" : "border-gray-300"}`}
                    onClick={handleWishlist}
                    data-testid="button-wishlist"
                  >
                    <Heart className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`} />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
