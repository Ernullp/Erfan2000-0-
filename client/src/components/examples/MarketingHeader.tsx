import MarketingHeader from "../MarketingHeader";

export default function MarketingHeaderExample() {
  return (
    <MarketingHeader 
      cartCount={3} 
      onCartClick={() => console.log("سبد خرید باز شد")}
      onSearchSubmit={(q) => console.log("جستجو:", q)}
    />
  );
}
