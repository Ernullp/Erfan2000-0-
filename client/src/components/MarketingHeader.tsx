import { useState } from "react";
import { Search, ShoppingCart, User, Heart, Menu, X, ChevronDown, Truck, Shield, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface MarketingHeaderProps {
  cartCount?: number;
  onCartClick?: () => void;
  onSearchSubmit?: (query: string) => void;
}

export default function MarketingHeader({ 
  cartCount = 0, 
  onCartClick,
  onSearchSubmit 
}: MarketingHeaderProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = [
    { name: "آرایش صورت", subcategories: ["کرم پودر", "کانسیلر", "پنکیک", "هایلایتر", "رژگونه"] },
    { name: "آرایش چشم", subcategories: ["ریمل", "سایه چشم", "خط چشم", "مداد ابرو"] },
    { name: "آرایش لب", subcategories: ["رژ لب", "برق لب", "خط لب", "بالم لب"] },
    { name: "مراقبت پوست", subcategories: ["کرم مرطوب کننده", "سرم", "ماسک صورت", "ضد آفتاب"] },
    { name: "مراقبت مو", subcategories: ["شامپو", "نرم کننده", "ماسک مو", "روغن مو"] },
    { name: "عطر و ادکلن", subcategories: ["عطر زنانه", "عطر مردانه", "ادوپرفیوم", "بادی اسپلش"] },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearchSubmit?.(searchQuery);
      console.log("جستجو:", searchQuery);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top promotional strip */}
      <div className="bg-gradient-to-l from-fuchsia to-purple-600 text-white py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 text-xs md:text-sm">
          <div className="flex items-center gap-4 md:gap-6 overflow-x-auto whitespace-nowrap flex-wrap">
            <span className="flex items-center gap-1">
              <Truck className="w-4 h-4" />
              ارسال رایگان بالای ۵۰۰ هزار تومان
            </span>
            <span className="hidden sm:flex items-center gap-1">
              <Shield className="w-4 h-4" />
              ضمانت اصالت کالا
            </span>
            <span className="hidden md:flex items-center gap-1">
              <Headphones className="w-4 h-4" />
              پشتیبانی ۲۴ ساعته
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="bg-white/20 text-white border-white/30 text-xs">
              کد تخفیف: BEAUTY20
            </Badge>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                data-testid="button-mobile-menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
              <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-l from-fuchsia to-purple-600 bg-clip-text text-transparent" data-testid="text-logo">
                درمارخ
              </h1>
            </div>

            {/* Search bar */}
            <form onSubmit={handleSearch} className="flex-1 max-w-xl hidden sm:block">
              <div className="relative">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="جستجو در بین هزاران محصول..."
                  className="w-full py-2.5 px-4 pr-12 rounded-xl border-2 border-fuchsia/30 focus:border-fuchsia focus:outline-none bg-peach-light dark:bg-gray-800 text-gray-800 dark:text-gray-200 placeholder:text-gray-500"
                  data-testid="input-search"
                />
                <Button
                  type="submit"
                  size="icon"
                  className="absolute left-1 top-1/2 -translate-y-1/2 bg-fuchsia hover:bg-fuchsia-dark rounded-lg"
                  data-testid="button-search"
                >
                  <Search className="w-4 h-4 text-white" />
                </Button>
              </div>
            </form>

            {/* Actions */}
            <div className="flex items-center gap-1 md:gap-2">
              <Button variant="ghost" size="icon" className="relative" data-testid="button-wishlist">
                <Heart className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="button-account">
                <User className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="relative"
                onClick={onCartClick}
                data-testid="button-cart"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -left-1 bg-fuchsia text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {cartCount > 9 ? "۹+" : cartCount}
                  </span>
                )}
              </Button>
            </div>
          </div>

          {/* Mobile search */}
          <form onSubmit={handleSearch} className="mt-3 sm:hidden">
            <div className="relative">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجو..."
                className="w-full py-2 px-4 pr-10 rounded-xl border-2 border-fuchsia/30 focus:border-fuchsia focus:outline-none bg-peach-light dark:bg-gray-800 text-gray-800 dark:text-gray-200 placeholder:text-gray-500"
                data-testid="input-search-mobile"
              />
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>
          </form>
        </div>

        {/* Desktop navigation */}
        <nav className="hidden md:block bg-peach-light dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4">
            <ul className="flex items-center gap-1">
              {categories.map((category) => (
                <li
                  key={category.name}
                  className="relative"
                  onMouseEnter={() => setActiveCategory(category.name)}
                  onMouseLeave={() => setActiveCategory(null)}
                >
                  <button
                    className="flex items-center gap-1 px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-fuchsia transition-colors"
                    data-testid={`button-category-${category.name}`}
                  >
                    {category.name}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  {activeCategory === category.name && (
                    <div className="absolute top-full right-0 w-48 bg-white dark:bg-gray-900 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50">
                      {category.subcategories.map((sub) => (
                        <a
                          key={sub}
                          href="#"
                          className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-peach-light dark:hover:bg-gray-800 hover:text-fuchsia"
                          data-testid={`link-subcategory-${sub}`}
                        >
                          {sub}
                        </a>
                      ))}
                    </div>
                  )}
                </li>
              ))}
              <li>
                <a
                  href="#"
                  className="flex items-center gap-1 px-4 py-3 text-sm font-bold text-fuchsia"
                  data-testid="link-offers"
                >
                  <span className="animate-pulse-soft">پیشنهادهای ویژه</span>
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-lg">
          <nav className="max-w-7xl mx-auto px-4 py-4">
            <ul className="space-y-2">
              {categories.map((category) => (
                <li key={category.name}>
                  <button
                    className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-200 bg-peach-light dark:bg-gray-800 rounded-lg"
                    onClick={() => setActiveCategory(activeCategory === category.name ? null : category.name)}
                    data-testid={`button-mobile-category-${category.name}`}
                  >
                    {category.name}
                    <ChevronDown className={`w-4 h-4 transition-transform ${activeCategory === category.name ? "rotate-180" : ""}`} />
                  </button>
                  {activeCategory === category.name && (
                    <ul className="mt-2 mr-4 space-y-1">
                      {category.subcategories.map((sub) => (
                        <li key={sub}>
                          <a
                            href="#"
                            className="block px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:text-fuchsia"
                            data-testid={`link-mobile-subcategory-${sub}`}
                          >
                            {sub}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              <li>
                <a
                  href="#"
                  className="block px-4 py-3 text-sm font-bold text-fuchsia bg-fuchsia/10 rounded-lg"
                  data-testid="link-mobile-offers"
                >
                  پیشنهادهای ویژه
                </a>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
