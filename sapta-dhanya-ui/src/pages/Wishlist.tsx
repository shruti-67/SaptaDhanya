
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { products, type Product } from "../data/product";

export default function WishlistPage() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    // <div className="page-beige">
    <div className="p-6 space-y-4">
       <h1 className="text-2xl font-bold font-modern rounded-2xl text-center text-black bg-red-200 px-6 py-3 shadow-md uppercase">My Wishlist</h1>
      {wishlistItems.length === 0 ? (
        <p className="text-center font-bold text-xl">Your wishlist is empty.</p>
      ) : (
        <div className="space-y-4">
          {wishlistItems.map((item) => (
            <div key={item.id} className="flex items-center gap-4 p-4 border rounded-lg">
              <img src={item.image} className="w-20 h-20 object-cover rounded" alt={item.name} />
              <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-green-600 font-bold">₹{item.price}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => addToCart(item)}
                  className="bg-blue-600 text-white px-4 py-1 rounded"
                >
                  Add to Cart
                </button>
                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="bg-red-500 text-white px-4 py-1 rounded"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
    
  );
}
