import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrdersContext";
import type { Product } from "../data/product";
import "../index.css";
export default function CartPage() {
  const { cart, removeFromCart, clearCart, totalPrice } = useCart();
  const { addOrder } = useOrders();

  function handleCheckout() {
    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }

    addOrder(cart); // calculates total internally
    clearCart();
    alert("Order placed successfully!");
  }

  return (
    // <div className="page-beige">
    <div className="p-6 space-y-4">
      
       <h1 className="text-2xl font-bold font-modern rounded-2xl text-center text-black bg-red-200 px-6 py-3 shadow-md uppercase">My Cart</h1>

      {cart.length === 0 ? (
        <p className="text-center font-bold text-xl">Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item: Product) => (
            <div
              key={item.id}
              className="flex items-center gap-4 p-4 border rounded-lg"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded"
              />
              <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-green-600 font-bold">₹{item.price}</p>
              </div>
              <button
                className="bg-red-500 text-white px-4 py-1 rounded"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          ))}

          <div className="flex justify-between font-bold text-lg mt-4">
            <span>Total:</span>
            <span>₹{totalPrice}</span>
          </div>

          <button
            onClick={handleCheckout}
            className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg"
          >
            Checkout
          </button>
        </div>
      )}
    </div>
    // </div>
  );
}
