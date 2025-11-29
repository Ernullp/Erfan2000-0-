import { useState } from "react";
import CartSidebar from "../CartSidebar";
import { Button } from "@/components/ui/button";

// todo: remove mock functionality
const mockItems = [
  {
    id: "1",
    name: "کرم پودر ضد آب لورآل",
    brand: "لورآل پاریس",
    image: "https://images.unsplash.com/photo-1631730486784-5c89e1f3a5ea?w=200&h=200&fit=crop",
    price: 890000,
    quantity: 2,
  },
  {
    id: "2",
    name: "ریمل حجم‌دهنده میبلین",
    brand: "میبلین",
    image: "https://images.unsplash.com/photo-1597225244660-1cd128c64284?w=200&h=200&fit=crop",
    price: 450000,
    quantity: 1,
  },
];

export default function CartSidebarExample() {
  const [isOpen, setIsOpen] = useState(true);
  const [items, setItems] = useState(mockItems);

  const handleUpdateQuantity = (id: string, quantity: number) => {
    if (quantity === 0) {
      setItems(items.filter(item => item.id !== id));
    } else {
      setItems(items.map(item => 
        item.id === id ? { ...item, quantity } : item
      ));
    }
  };

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>باز کردن سبد خرید</Button>
      <CartSidebar
        isOpen={isOpen}
        items={items}
        onClose={() => setIsOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={(id) => setItems(items.filter(item => item.id !== id))}
        onCheckout={() => console.log("پرداخت")}
      />
    </div>
  );
}
