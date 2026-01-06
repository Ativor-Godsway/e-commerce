import React, { useState, useMemo } from "react";
import { useGetProductsQuery } from "../redux/productsApi";
import ProductCard from "../components/productCard";
import Footer from "../components/Footer";

const Shop = () => {
  const { data, isLoading, error } = useGetProductsQuery();
  const products = data || [];

  const [category, setCategory] = useState("all");
  const [sortOption, setSortOption] = useState("newest");

  // Generate unique categories dynamically from the products
  const categories = useMemo(() => {
    const cats = products.map((p) => p.category);
    return ["all", ...new Set(cats)];
  }, [products]);

  // Filter products based on selected category
  const filteredProducts = useMemo(() => {
    let filtered =
      category === "all"
        ? [...products]
        : products.filter((p) => p.category === category);

    // Sorting
    switch (sortOption) {
      case "priceLowHigh":
        return [...filtered].sort((a, b) => a.price - b.price);
      case "priceHighLow":
        return [...filtered].sort((a, b) => b.price - a.price);
      case "newest":
        return [...filtered].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
      default:
        return filtered;
    }
  }, [category, sortOption, products]);

  if (isLoading)
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="animate-pulse flex flex-col gap-3">
            <div className="bg-gray-200 rounded-lg aspect-square"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );

  if (error)
    return (
      <div className="text-center py-20 text-red-500">
        Error loading products
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 ">
      <div className=" mx-auto px-4 py-8">
        {/* Category Filter */}
        <div className="flex justify-start gap-3 mb-6 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-4 py-2 rounded-full border transition-colors duration-300 whitespace-nowrap ${
                category === cat
                  ? "bg-black text-white shadow-md"
                  : "bg-white text-gray-800 hover:bg-gray-100"
              }`}
              onClick={() => setCategory(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {/* Sort Options */}
        <div className="flex justify-end mb-6 gap-4">
          <label className="text-gray-700 font-medium">Sort by:</label>
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
          >
            <option value="newest">Newest</option>
            <option value="priceLowHigh">Price: Low to High</option>
            <option value="priceHighLow">Price: High to Low</option>
          </select>
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <p className="text-center text-gray-500">
            No {category} products found. Try browsing other categories.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 ">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Shop;
