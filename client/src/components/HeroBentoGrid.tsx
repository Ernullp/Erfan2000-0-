import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Sparkles, Gift, Percent } from "lucide-react";

interface BentoItem {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
  discount?: number;
  badge?: string;
  size: "large" | "medium" | "small";
  gradient?: string;
}

interface HeroBentoGridProps {
  items: BentoItem[];
  onItemClick?: (item: BentoItem) => void;
}

export default function HeroBentoGrid({ items, onItemClick }: HeroBentoGridProps) {
  const getGridClass = (size: string, index: number) => {
    if (size === "large") return "col-span-2 row-span-2";
    if (size === "medium") return "col-span-1 row-span-2";
    return "col-span-1 row-span-1";
  };

  const getGradient = (gradient?: string) => {
    const gradients: Record<string, string> = {
      pink: "from-fuchsia/80 via-purple-500/60 to-transparent",
      purple: "from-purple-600/80 via-fuchsia/60 to-transparent",
      gold: "from-gold/80 via-orange-400/60 to-transparent",
      default: "from-gray-900/70 via-gray-800/50 to-transparent",
    };
    return gradients[gradient || "default"];
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4 md:py-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[120px] md:auto-rows-[140px]">
        {items.map((item, index) => (
          <button
            key={item.id}
            onClick={() => {
              onItemClick?.(item);
              console.log("آیتم انتخاب شد:", item.title);
            }}
            className={`${getGridClass(item.size, index)} relative rounded-2xl overflow-hidden group`}
            data-testid={`button-bento-${item.id}`}
          >
            {/* Background image */}
            <img
              src={item.image}
              alt={item.title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            
            {/* Gradient overlay */}
            <div className={`absolute inset-0 bg-gradient-to-t ${getGradient(item.gradient)}`} />
            
            {/* Content */}
            <div className="absolute inset-0 p-3 md:p-4 flex flex-col justify-between">
              <div className="flex items-start justify-between gap-2">
                {item.badge && (
                  <Badge className="bg-fuchsia text-white border-0 text-[10px] md:text-xs px-2 py-0.5">
                    <Sparkles className="w-3 h-3 ml-1" />
                    {item.badge}
                  </Badge>
                )}
                {item.discount && (
                  <Badge className="bg-gold text-gray-900 border-0 text-[10px] md:text-xs font-bold px-2 py-0.5 flex items-center gap-1">
                    <Percent className="w-3 h-3" />
                    {item.discount}٪
                  </Badge>
                )}
              </div>

              <div className="text-right">
                <h3 className="text-white font-bold text-sm md:text-lg lg:text-xl drop-shadow-lg">
                  {item.title}
                </h3>
                {item.subtitle && (
                  <p className="text-white/80 text-xs md:text-sm mt-1 drop-shadow">
                    {item.subtitle}
                  </p>
                )}
                <div className="mt-2 md:mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="inline-flex items-center gap-1 text-white text-xs md:text-sm font-medium bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1.5">
                    مشاهده
                    <ArrowLeft className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>

            {/* Corner ribbon for special items */}
            {item.size === "large" && (
              <div className="absolute top-0 left-0 w-24 h-24 overflow-hidden">
                <div className="absolute top-3 -left-8 w-32 bg-gold text-gray-900 text-[10px] font-bold py-1 text-center transform -rotate-45 shadow-lg">
                  <Gift className="w-3 h-3 inline ml-1" />
                  پیشنهاد ویژه
                </div>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
