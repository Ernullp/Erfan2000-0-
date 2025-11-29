import BrandShowcase from "../BrandShowcase";

// todo: remove mock functionality
const mockBrands = [
  { id: "1", name: "لورآل", logo: "https://logo.clearbit.com/loreal.com", productsCount: 234 },
  { id: "2", name: "نوتروژنا", logo: "https://logo.clearbit.com/neutrogena.com", productsCount: 156 },
  { id: "3", name: "میبلین", logo: "https://logo.clearbit.com/maybelline.com", productsCount: 189 },
  { id: "4", name: "نیوآ", logo: "https://logo.clearbit.com/nivea.com", productsCount: 98 },
  { id: "5", name: "اوسرین", logo: "https://logo.clearbit.com/eucerin.com", productsCount: 76 },
  { id: "6", name: "رولون", logo: "https://logo.clearbit.com/revlon.com", productsCount: 124 },
  { id: "7", name: "نیکس", logo: "https://logo.clearbit.com/nyxcosmetics.com", productsCount: 167 },
  { id: "8", name: "فلورمار", logo: "https://logo.clearbit.com/flormar.com", productsCount: 89 },
];

export default function BrandShowcaseExample() {
  return (
    <BrandShowcase 
      brands={mockBrands}
      title="برندهای محبوب"
      onBrandClick={(brand) => console.log("برند:", brand.name)}
      onViewAll={() => console.log("همه برندها")}
    />
  );
}
