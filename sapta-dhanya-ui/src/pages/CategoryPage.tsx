
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import products from "../data/product";
import ProductCard from "../components/ProductCard";
import { useFilter } from "../context/FilterContext";
import CategoryBar from "../components/CategoryBar";

export default function CategoryPage() {
  const { category: routeCategory } = useParams<{ category: string }>();
  const { category, setCategory, sort, search } = useFilter();

  useEffect(() => {
    if (routeCategory) setCategory(routeCategory);
  }, [routeCategory, setCategory]);

  let filteredProducts = [...products];

  if (category !== "all") {
    filteredProducts = filteredProducts.filter(p => p.category === category);
  }

  if (search.trim() !== "") {
    filteredProducts = filteredProducts.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (sort === "low") filteredProducts.sort((a, b) => a.price - b.price);
  if (sort === "high") filteredProducts.sort((a, b) => b.price - a.price);

  return (
    <div className="px-8 py-6 min-h-screen">

      {/* <CategoryBar /> */}
      <div className="flex justify-center mt-6 mb-6">
  <h1 className="text-2xl font-bold font-modern text-black bg-yellow-200 px-6 py-3 rounded-lg shadow-md uppercase">
    {search ? `Search results for "${search}"` : category === "all" ? "ALL PRODUCTS" : category.toUpperCase()}
  </h1>
</div>


      {filteredProducts.length === 0 ? (
        <p className="text-gray-500">No products found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredProducts.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
      )}
    </div>
  );
}
