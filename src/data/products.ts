export interface ProductStat {
  label: string;
  val: string;
}

export interface Product {
  id: string;
  name: string;
  subName: string;
  price: string;
  description: string;
  folderPath: string;
  themeColor: string;
  gradient: string;
  features: string[];
  stats: ProductStat[];
}

export const strawberryProduct: Product = {
  id: "strawberry",
  name: "Cream Strawberry",
  subName: "Sip the softness.",
  price: "₹130",
  description: "Real strawberries - Fresh milk - No artificial flavors",
  folderPath: "/images/strawberry",
  themeColor: "#FF6B9A",
  gradient: "linear-gradient(135deg, #FF6B9A 0%, #FF3D7F 100%)",
  features: ["Real strawberries", "Fresh milk", "No artificial flavors"],
  stats: [
    { label: "Dairy", val: "100%" },
    { label: "Fruit", val: "Real" },
    { label: "Texture", val: "Ultra Smooth" }
  ]
};
