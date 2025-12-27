import { useFilter } from "../context/FilterContext";
import { Heart } from "lucide-react";
import mainImage from "../assets/category/main.jpg";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import Chatbot from "../components/Chatbot";
import SearchBar from "../components/SearchBar";
import type { Product } from "../data/product";



// popular products

const products = [
  {
    name: "Tur Dal",
    price: "₹160",
    oldPrice: "₹180",
    image: "/products/pulses1.jpg",
  },
  {
    name: "Organic Dry Fruits",
    price: "₹900",
    oldPrice: "₹1000",
    image: "/products/dry9.jpg",
  },
  {
    name: "Seasonal Fruit Basket",
    price: "₹350",
    oldPrice: "₹400",
    image: "/products/fruits9.jpg",
  },
  {
    name: "Organic Spice Mix",
    price: "₹200",
    oldPrice: "₹270",
    image: "/products/masale9.jpg",
  },
];

export default function Home() {
  return (
    <div className="p-8 space-y-8 min-h-screen bg-beige">

      {/* HomeBANNER */}
      <div className="bg-gradient-to-r from-green-600 to-green-400 rounded-2xl p-8 text-black flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold mb-2">
            Fresh Organic Dhanya Available 🌾
          </h2>
          <p className="max-w-md">
            Handpicked Grains, Naturally Processed, Directly from Farms.
          </p>
          <button className="mt-4 bg-yellow-400 text-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition">
            Shop Now
          </button>
        </div>
        <img
          src={mainImage}
          alt="Fresh Dhanya"
          className="w-67 h-60 rounded-xl hidden md:block"
        />
      </div>

      {/* PRODUCTS  */}
      <div>
        <h3 className="text-2xl font-bold mb-4 text-gray-800">
          Popular Products
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-4 shadow hover:shadow-lg transition"
            >
              <div className="relative">
                <img
                  src={p.image}
                  className="w-full h-40 object-cover rounded-xl"
                  alt={p.name}
                />
                <Heart
                  className="absolute top-3 right-3 text-white hover:text-red-500 cursor-pointer"
                  size={20}
                />
              </div>

              <h4 className="mt-3 font-semibold text-gray-800">{p.name}</h4>

              <div className="flex items-center gap-2 mt-1">
                <span className="text-green-600 font-bold">{p.price}</span>
                {p.oldPrice && (
                  <span className="text-sm text-gray-400 line-through">
                    {p.oldPrice}
                  </span>
                )}
              </div>

              <p className="text-sm text-gray-500 mt-1">SaptDhanya</p>
            </div>
          ))}
        </div>
      </div>
    </div>
    
  );
}

