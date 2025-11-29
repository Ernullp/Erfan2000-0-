import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Brand {
  id: string;
  name: string;
  logo: string;
  productsCount?: number;
}

interface BrandShowcaseProps {
  brands: Brand[];
  title?: string;
  onBrandClick?: (brand: Brand) => void;
  onViewAll?: () => void;
}

export default function BrandShowcase({
  brands,
  title = "برندهای محبوب",
  onBrandClick,
  onViewAll,
}: BrandShowcaseProps) {
  return (
    <section className="py-6 md:py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <h2 className="text-lg md:text-xl font-bold text-foreground">
            {title}
          </h2>
          <Button
            variant="ghost"
            className="text-fuchsia hover:text-fuchsia-dark text-sm"
            onClick={() => {
              onViewAll?.();
              console.log("مشاهده همه برندها");
            }}
            data-testid="button-view-all-brands"
          >
            همه برندها
            <ChevronLeft className="w-4 h-4 mr-1" />
          </Button>
        </div>

        {/* Brands grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 md:gap-4">
          {brands.map((brand) => (
            <button
              key={brand.id}
              onClick={() => {
                onBrandClick?.(brand);
                console.log("برند انتخاب شد:", brand.name);
              }}
              className="group flex flex-col items-center p-3 md:p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-fuchsia hover:shadow-lg transition-all"
              data-testid={`button-brand-${brand.id}`}
            >
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-2">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="w-full h-full object-contain p-1 group-hover:scale-110 transition-transform"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(brand.name)}&background=D946EF&color=fff&size=64`;
                  }}
                />
              </div>
              <span className="text-xs md:text-sm font-medium text-gray-700 dark:text-gray-200 text-center truncate w-full">
                {brand.name}
              </span>
              {brand.productsCount !== undefined && (
                <span className="text-[10px] text-muted-foreground mt-0.5">
                  {brand.productsCount.toLocaleString("fa-IR")} محصول
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
