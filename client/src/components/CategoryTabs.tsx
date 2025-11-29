import { useState } from "react";
import { ChevronLeft, Sparkles, Flame, Percent, TrendingUp, Award, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductCard from "./ProductCard";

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

interface Category {
  id: string;
  name: string;
  icon?: typeof Sparkles;
  products: Product[];
}

interface CategoryTabsProps {
  categories: Category[];
  title?: string;
  onViewAll?: (categoryId: string) => void;
  onAddToCart?: (product: Product) => void;
}

export default function CategoryTabs({
  categories,
  title = "دسته‌بندی محصولات",
  onViewAll,
  onAddToCart,
}: CategoryTabsProps) {
  const [activeTab, setActiveTab] = useState(categories[0]?.id || "");

  const activeCategory = categories.find((c) => c.id === activeTab);

  return (
    <section className="py-6 md:py-8 bg-peach-light/50 dark:bg-gray-800/50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section header */}
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <h2 className="text-lg md:text-xl font-bold text-foreground flex items-center gap-2">
            <Award className="w-6 h-6 text-fuchsia" />
            {title}
          </h2>
          <Button
            variant="ghost"
            className="text-fuchsia hover:text-fuchsia-dark text-sm"
            onClick={() => {
              onViewAll?.(activeTab);
              console.log("مشاهده همه:", activeTab);
            }}
            data-testid="button-view-all"
          >
            مشاهده همه
            <ChevronLeft className="w-4 h-4 mr-1" />
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-hide" style={{ scrollbarWidth: "none" }}>
          {categories.map((category) => {
            const Icon = category.icon || Sparkles;
            return (
              <button
                key={category.id}
                onClick={() => setActiveTab(category.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  activeTab === category.id
                    ? "bg-fuchsia text-white shadow-lg shadow-fuchsia/30"
                    : "bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 hover:bg-fuchsia/10 border border-gray-200 dark:border-gray-700"
                }`}
                data-testid={`button-tab-${category.id}`}
              >
                <Icon className="w-4 h-4" />
                {category.name}
              </button>
            );
          })}
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
          {activeCategory?.products.slice(0, 10).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>

        {/* Load more */}
        {activeCategory && activeCategory.products.length > 10 && (
          <div className="text-center mt-6">
            <Button
              variant="outline"
              className="border-fuchsia text-fuchsia hover:bg-fuchsia/10 rounded-xl px-8"
              onClick={() => console.log("بارگذاری بیشتر")}
              data-testid="button-load-more"
            >
              مشاهده محصولات بیشتر
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
