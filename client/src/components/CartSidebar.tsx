import { X, Plus, Minus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface CartItem {
  id: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  quantity: number;
}

interface CartSidebarProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

export default function CartSidebar({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartSidebarProps) {
  const formatPrice = (price: number) => {
    return price.toLocaleString("fa-IR");
  };

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50 transition-opacity"
        onClick={onClose}
        data-testid="cart-backdrop"
      />

      {/* Sidebar */}
      <div className="fixed top-0 left-0 h-full w-full max-w-md bg-white dark:bg-gray-900 z-50 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-fuchsia" />
            <h2 className="text-lg font-bold">سبد خرید</h2>
            <Badge variant="secondary" className="bg-fuchsia/10 text-fuchsia">
              {totalItems.toLocaleString("fa-IR")} کالا
            </Badge>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            data-testid="button-close-cart"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-20 h-20 rounded-full bg-peach-light flex items-center justify-center mb-4">
                <ShoppingBag className="w-10 h-10 text-fuchsia/50" />
              </div>
              <p className="text-gray-500 mb-2">سبد خرید شما خالی است</p>
              <Button
                variant="outline"
                className="border-fuchsia text-fuchsia"
                onClick={onClose}
              >
                ادامه خرید
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl"
                  data-testid={`cart-item-${item.id}`}
                >
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-white flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-muted-foreground">{item.brand}</p>
                    <h4 className="text-sm font-medium truncate">{item.name}</h4>
                    <p className="text-sm font-bold text-fuchsia mt-1">
                      {formatPrice(item.price)} تومان
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-1 bg-white dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          data-testid={`button-increase-${item.id}`}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                        <span className="w-8 text-center text-sm font-medium">
                          {item.quantity.toLocaleString("fa-IR")}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => onUpdateQuantity(item.id, Math.max(0, item.quantity - 1))}
                          data-testid={`button-decrease-${item.id}`}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-red-500 hover:text-red-600 hover:bg-red-50"
                        onClick={() => {
                          onRemoveItem(item.id);
                          console.log("حذف از سبد:", item.name);
                        }}
                        data-testid={`button-remove-${item.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-200 dark:border-gray-700 p-4 space-y-4">
            {/* Promo code */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="کد تخفیف"
                className="flex-1 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-sm focus:outline-none focus:border-fuchsia"
                data-testid="input-promo-code"
              />
              <Button
                variant="outline"
                className="border-fuchsia text-fuchsia"
                data-testid="button-apply-promo"
              >
                اعمال
              </Button>
            </div>

            {/* Total */}
            <div className="flex items-center justify-between py-2 border-t border-gray-200 dark:border-gray-700">
              <span className="text-gray-600 dark:text-gray-400">جمع کل:</span>
              <span className="text-xl font-bold text-fuchsia">
                {formatPrice(totalPrice)} تومان
              </span>
            </div>

            {/* Checkout button */}
            <Button
              className="w-full bg-fuchsia hover:bg-fuchsia-dark text-white rounded-xl py-3 text-base font-bold"
              onClick={() => {
                onCheckout();
                console.log("ادامه فرآیند خرید");
              }}
              data-testid="button-checkout"
            >
              ادامه خرید
              <ArrowLeft className="w-5 h-5 mr-2" />
            </Button>

            <p className="text-xs text-center text-muted-foreground">
              ارسال رایگان برای سفارش‌های بالای ۵۰۰,۰۰۰ تومان
            </p>
          </div>
        )}
      </div>
    </>
  );
}
