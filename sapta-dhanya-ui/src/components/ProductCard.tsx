
import { Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { Product } from "../data/product";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useOrders } from "../context/OrdersContext";

type Props = { product: Product };

export default function ProductCard({ product }: Props) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addToWishlist } = useWishlist();
  const { addOrder } = useOrders();

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 hover:shadow-xl transition">
      <div className="relative">
        <img src={product.image} alt={product.name} className="h-40 w-full object-cover rounded-xl" />
        <Heart
          className="absolute top-3 right-3 cursor-pointer text-white"
          onClick={() => {
            addToWishlist(product);
            navigate("/wishlist");
          }}
        />
      </div>

      <h3 className="mt-3 font-semibold">{product.name}</h3>
      <p className="text-green-700 font-bold">₹{product.price}</p>

      <div className="flex gap-2 mt-3">
        <button
          onClick={() => {
            addToCart(product);
            navigate("/cart");
          }}
          className="flex-1 bg-green-600 text-white rounded-lg py-1"
        >
          Add to Cart
        </button>

        <button
          onClick={() => {
            addOrder([product]);
            navigate("/orders");
          }}
          className="flex-1 border border-green-600 text-green-600 rounded-lg py-1"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}
