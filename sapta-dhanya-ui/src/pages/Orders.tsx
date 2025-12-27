
import { useOrders } from "../context/OrdersContext";
import type { Product } from "../data/product";
export default function OrdersPage() {
  const { orders } = useOrders();

  return (
    // <div className="page-beige">  
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold font-modern text-center text-black bg-red-200 px-6 py-3 rounded-2xl shadow-md uppercase">My Orders</h1>
      {orders.length === 0 ? (
        <p className="text-center font-bold text-xl">No orders yet.</p>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="p-4 border rounded-lg space-y-2">
              <h3 className="font-semibold">Order #{order.id}</h3>
              <p className="text-sm text-gray-500">{order.date}</p>
              <div className="space-y-2">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-4">
                    <img src={item.image} className="w-16 h-16 object-cover rounded" alt={item.name} />
                    <div className="flex-1">
                      <p>{item.name}</p>
                      <p className="text-green-600 font-bold">₹{item.price}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-right font-bold mt-2">Total: ₹{order.total}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  
  );
}
