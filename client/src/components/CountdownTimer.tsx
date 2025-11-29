import { useState, useEffect } from "react";
import { Flame, Zap, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CountdownTimerProps {
  endTime: Date;
  title?: string;
  subtitle?: string;
  onViewDeals?: () => void;
}

export default function CountdownTimer({
  endTime,
  title = "فروش ویژه دیوانه‌وار",
  subtitle = "تخفیف‌های باورنکردنی تا پایان امشب",
  onViewDeals,
}: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = endTime.getTime() - new Date().getTime();
      
      if (difference > 0) {
        const hours = Math.floor(difference / (1000 * 60 * 60));
        const minutes = Math.floor((difference / (1000 * 60)) % 60);
        const seconds = Math.floor((difference / 1000) % 60);
        
        setTimeLeft({ hours, minutes, seconds });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [endTime]);

  const formatNumber = (num: number) => {
    return num.toLocaleString("fa-IR").padStart(2, "۰");
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-l from-fuchsia via-purple-600 to-fuchsia-dark">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-4 -right-4 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse-soft" />
        <div className="absolute -bottom-4 -left-4 w-40 h-40 bg-gold/20 rounded-full blur-2xl animate-pulse-soft" style={{ animationDelay: "0.5s" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-4 md:py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Title section */}
          <div className="flex items-center gap-3 text-white">
            <div className="relative">
              <Flame className="w-8 h-8 md:w-10 md:h-10 animate-bounce-soft text-gold" />
              <Zap className="absolute -top-1 -right-1 w-4 h-4 text-yellow-300 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg md:text-2xl font-bold flex items-center gap-2">
                {title}
                <span className="text-gold animate-pulse">!</span>
              </h2>
              <p className="text-xs md:text-sm text-white/80">{subtitle}</p>
            </div>
          </div>

          {/* Countdown */}
          <div className="flex items-center gap-2 md:gap-4">
            <div className="flex items-center gap-1 text-white/80 text-sm">
              <Clock className="w-4 h-4" />
              <span>تا پایان:</span>
            </div>
            
            <div className="flex items-center gap-1 md:gap-2">
              {[
                { value: timeLeft.seconds, label: "ثانیه" },
                { value: timeLeft.minutes, label: "دقیقه" },
                { value: timeLeft.hours, label: "ساعت" },
              ].reverse().map((item, index) => (
                <div key={item.label} className="flex items-center gap-1 md:gap-2">
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg px-2 md:px-4 py-1 md:py-2 min-w-[45px] md:min-w-[60px] text-center">
                    <span className="text-lg md:text-2xl font-bold text-white tabular-nums">
                      {formatNumber(item.value)}
                    </span>
                    <p className="text-[10px] md:text-xs text-white/70">{item.label}</p>
                  </div>
                  {index < 2 && (
                    <span className="text-white/50 text-xl md:text-2xl font-bold animate-pulse">:</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <Button
            onClick={() => {
              onViewDeals?.();
              console.log("مشاهده تخفیف‌ها");
            }}
            className="bg-gold hover:bg-gold-dark text-gray-900 font-bold rounded-xl px-6 py-2 shadow-lg hover:shadow-xl transition-all"
            data-testid="button-view-deals"
          >
            مشاهده تخفیف‌ها
          </Button>
        </div>
      </div>

      {/* Scrolling text banner */}
      <div className="bg-black/20 py-1.5 overflow-hidden">
        <div className="animate-slide-right whitespace-nowrap flex gap-8 text-xs md:text-sm text-white/90">
          {Array(4).fill(null).map((_, i) => (
            <span key={i} className="flex items-center gap-8">
              <span className="flex items-center gap-1"><Flame className="w-3 h-3 text-gold" /> تا ۷۰٪ تخفیف</span>
              <span>ارسال رایگان</span>
              <span className="flex items-center gap-1"><Zap className="w-3 h-3 text-yellow-300" /> پیشنهاد شگفت‌انگیز</span>
              <span>ضمانت بازگشت کالا</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
