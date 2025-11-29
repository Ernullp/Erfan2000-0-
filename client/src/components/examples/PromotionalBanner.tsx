import PromotionalBanner from "../PromotionalBanner";

export default function PromotionalBannerExample() {
  return (
    <div className="p-4 space-y-4">
      <PromotionalBanner 
        title="تخفیف ویژه عید"
        subtitle="تا ۵۰٪ تخفیف روی محصولات منتخب"
        buttonText="خرید کنید"
        variant="gradient"
        onAction={() => console.log("کلیک بنر")}
      />
      <PromotionalBanner 
        title="هدیه خرید"
        subtitle="با خرید بالای ۵۰۰ هزار تومان هدیه بگیرید"
        buttonText="اطلاعات بیشتر"
        variant="gold"
      />
      <PromotionalBanner 
        title="ارسال رایگان"
        subtitle="برای سفارش‌های بالای ۳۰۰ هزار تومان"
        variant="purple"
      />
    </div>
  );
}
