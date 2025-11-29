import { Phone, Mail, MapPin, Instagram, Send, MessageCircle, CreditCard, Truck, Shield, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  const quickLinks = [
    { name: "درباره ما", href: "#" },
    { name: "تماس با ما", href: "#" },
    { name: "سوالات متداول", href: "#" },
    { name: "شرایط و قوانین", href: "#" },
    { name: "حریم خصوصی", href: "#" },
  ];

  const categories = [
    { name: "آرایش صورت", href: "#" },
    { name: "آرایش چشم و ابرو", href: "#" },
    { name: "مراقبت پوست", href: "#" },
    { name: "مراقبت مو", href: "#" },
    { name: "عطر و ادکلن", href: "#" },
  ];

  const brands = [
    { name: "لورآل پاریس", href: "#" },
    { name: "نوتروژنا", href: "#" },
    { name: "میبلین", href: "#" },
    { name: "نیوآ", href: "#" },
    { name: "اوسرین", href: "#" },
  ];

  const trustBadges = [
    { icon: Truck, text: "ارسال سریع و رایگان" },
    { icon: Shield, text: "ضمانت اصالت کالا" },
    { icon: CreditCard, text: "پرداخت امن" },
    { icon: Headphones, text: "پشتیبانی ۲۴ ساعته" },
  ];

  return (
    <footer className="bg-gray-900 text-gray-200">
      {/* Trust badges */}
      <div className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {trustBadges.map((badge) => (
              <div
                key={badge.text}
                className="flex items-center gap-3 p-3 rounded-xl bg-gray-800/50"
              >
                <div className="p-2 rounded-lg bg-fuchsia/20">
                  <badge.icon className="w-5 h-5 text-fuchsia" />
                </div>
                <span className="text-sm font-medium">{badge.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* About */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-xl font-bold text-white mb-4 bg-gradient-to-l from-fuchsia to-purple-500 bg-clip-text text-transparent">
              درمارخ
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              درمارخ، بزرگترین فروشگاه آنلاین لوازم آرایشی و بهداشتی با بیش از ۱۰,۰۰۰ محصول از برندهای معتبر جهانی.
            </p>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-gray-800 hover:bg-fuchsia"
                data-testid="button-instagram"
              >
                <Instagram className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-gray-800 hover:bg-fuchsia"
                data-testid="button-telegram"
              >
                <Send className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-gray-800 hover:bg-fuchsia"
                data-testid="button-whatsapp"
              >
                <MessageCircle className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-bold text-white mb-4">لینک‌های مفید</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-fuchsia transition-colors"
                    data-testid={`link-footer-${link.name}`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold text-white mb-4">دسته‌بندی‌ها</h4>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.name}>
                  <a
                    href={cat.href}
                    className="text-sm text-gray-400 hover:text-fuchsia transition-colors"
                    data-testid={`link-footer-${cat.name}`}
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Brands */}
          <div>
            <h4 className="font-bold text-white mb-4">برندهای محبوب</h4>
            <ul className="space-y-2">
              {brands.map((brand) => (
                <li key={brand.name}>
                  <a
                    href={brand.href}
                    className="text-sm text-gray-400 hover:text-fuchsia transition-colors"
                    data-testid={`link-footer-${brand.name}`}
                  >
                    {brand.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="font-bold text-white mb-4">ارتباط با ما</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Phone className="w-4 h-4 text-fuchsia" />
                <span dir="ltr">021-1234567</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Mail className="w-4 h-4 text-fuchsia" />
                <span>info@dermarokh.ir</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-fuchsia flex-shrink-0 mt-0.5" />
                <span>تهران، خیابان ولیعصر، پلاک ۱۲۳</span>
              </li>
            </ul>

            {/* Newsletter */}
            <div className="mt-4">
              <h5 className="text-sm font-medium text-white mb-2">خبرنامه</h5>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="ایمیل شما"
                  className="flex-1 px-3 py-2 rounded-lg bg-gray-800 border border-gray-700 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-fuchsia"
                  data-testid="input-newsletter"
                />
                <Button
                  className="bg-fuchsia hover:bg-fuchsia-dark rounded-lg px-4"
                  data-testid="button-newsletter"
                >
                  ثبت
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
            <p>تمامی حقوق برای درمارخ محفوظ است © ۱۴۰۳</p>
            <div className="flex items-center gap-4">
              <img
                src="https://cdn.zarinpal.com/badges/trustLogo/1.png"
                alt="نماد اعتماد"
                className="h-12 opacity-70 hover:opacity-100 transition-opacity"
              />
              <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center text-xs text-center">
                نماد<br/>اعتماد
              </div>
              <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center text-xs text-center">
                ساماندهی
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
