import { Gift, Sparkles, Zap, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PromotionalBannerProps {
  title: string;
  subtitle?: string;
  buttonText?: string;
  variant?: "gradient" | "gold" | "purple";
  onAction?: () => void;
}

export default function PromotionalBanner({
  title,
  subtitle,
  buttonText = "مشاهده",
  variant = "gradient",
  onAction,
}: PromotionalBannerProps) {
  const variantStyles = {
    gradient: "bg-gradient-to-l from-fuchsia via-purple-600 to-fuchsia-dark",
    gold: "bg-gradient-to-l from-gold via-amber-500 to-gold-dark",
    purple: "bg-gradient-to-l from-purple-700 via-purple-600 to-fuchsia",
  };

  const icons = {
    gradient: Sparkles,
    gold: Gift,
    purple: Zap,
  };

  const Icon = icons[variant];

  return (
    <div className={`relative overflow-hidden rounded-2xl ${variantStyles[variant]}`}>
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
      </div>

      <div className="relative px-4 md:px-8 py-4 md:py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-white text-center md:text-right">
          <div className="p-2 md:p-3 bg-white/20 rounded-xl backdrop-blur-sm">
            <Icon className="w-6 h-6 md:w-8 md:h-8" />
          </div>
          <div>
            <h3 className="text-lg md:text-xl font-bold">{title}</h3>
            {subtitle && (
              <p className="text-sm text-white/80 mt-0.5">{subtitle}</p>
            )}
          </div>
        </div>

        <Button
          onClick={() => {
            onAction?.();
            console.log("اقدام بنر:", title);
          }}
          className={`${
            variant === "gold"
              ? "bg-gray-900 hover:bg-gray-800 text-gold"
              : "bg-white hover:bg-gray-100 text-fuchsia"
          } font-bold rounded-xl px-6 shadow-lg`}
          data-testid="button-banner-action"
        >
          {buttonText}
          <ArrowLeft className="w-4 h-4 mr-2" />
        </Button>
      </div>
    </div>
  );
}
