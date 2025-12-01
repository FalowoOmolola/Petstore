import { useState } from "react";
import ShopProductCard from "../Components/ShopProductCard";

const allProducts = [
  { id: 1, name: "Dog Food", category: "Dog", price: "$25", image: "https://images.unsplash.com/photo-1560807707-8cc77767d783?auto=format&fit=crop&w=400&q=80" },
  { id: 2, name: "Dog Toys", category: "Dog", price: "$10", image: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=400&q=80" },
  { id: 3, name: "Flea & Tick Medicine", category: "Dog", price: "$15", image: "https://images.unsplash.com/photo-1611599533783-5e1707a3257f?auto=format&fit=crop&w=400&q=80" },
  { id: 4, name: "Cat Food", category: "Cat", price: "$20", image: "https://images.unsplash.com/photo-1601758123927-3c2ce0d8f64b?auto=format&fit=crop&w=400&q=80" },
  { id: 5, name: "Cat Toys", category: "Cat", price: "$12", image: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=400&q=80" },
  { id: 6, name: "Cat Supplements", category: "Cat", price: "$18", image: "https://images.unsplash.com/photo-1601758123927-3c2ce0d8f64b?auto=format&fit=crop&w=400&q=80" },
];

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Dog", "Cat"];
  const filteredProducts =
    selectedCategory === "All"
      ? allProducts
      : allProducts.filter((p) => p.category === selectedCategory);

  return (
    <section className="py-16 container mx-auto px-6">
      <h2 className="text-3xl font-bold text-center mb-8">Shop Products</h2>

      <div className="flex justify-center mb-10 space-x-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-6 py-2 rounded-full font-semibold transition ${
              selectedCategory === cat
                ? "bg-orange-500 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredProducts.map((product) => (
          <ShopProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
