import Link from "next/link";

import products from "./data/products";
import ProductCard from "./components/ProductCard";
import Hero from "./components/Hero";

export default function HomePage() {
  // Pick a few featured products (first 3)
  const featured = products.slice(0, 3);

  return (
    <main className="w-full">
      <Hero />
    </main>
  );
}
