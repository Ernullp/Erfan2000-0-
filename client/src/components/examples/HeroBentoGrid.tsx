import HeroBentoGrid from "../HeroBentoGrid";

// todo: remove mock functionality
const mockBentoItems = [
  {
    id: "1",
    title: "مجموعه آرایش صورت",
    subtitle: "بهترین برندهای جهانی",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=400&fit=crop",
    discount: 40,
    badge: "پرفروش",
    size: "large" as const,
    gradient: "pink",
  },
  {
    id: "2",
    title: "مراقبت پوست",
    subtitle: "سرم و کرم‌های ضدچروک",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=300&fit=crop",
    discount: 30,
    size: "medium" as const,
    gradient: "purple",
  },
  {
    id: "3",
    title: "رژ لب مات",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=300&h=200&fit=crop",
    badge: "جدید",
    size: "small" as const,
    gradient: "pink",
  },
  {
    id: "4",
    title: "ست عطر و ادکلن",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=300&h=200&fit=crop",
    discount: 25,
    size: "small" as const,
    gradient: "gold",
  },
  {
    id: "5",
    title: "لوازم مراقبت مو",
    subtitle: "شامپو و نرم‌کننده",
    image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=400&h=300&fit=crop",
    size: "medium" as const,
    gradient: "purple",
  },
  {
    id: "6",
    title: "پالت سایه چشم",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=300&h=200&fit=crop",
    discount: 50,
    badge: "فروش ویژه",
    size: "small" as const,
    gradient: "pink",
  },
];

export default function HeroBentoGridExample() {
  return (
    <HeroBentoGrid 
      items={mockBentoItems} 
      onItemClick={(item) => console.log("آیتم:", item.title)}
    />
  );
}
