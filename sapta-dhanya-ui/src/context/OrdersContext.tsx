
import React, { createContext, useContext, useState, type ReactNode } from "react";
import type { Product } from "../data/product";

type Order = {
  id: number;
  items: Product[];
  total: number;
  date: string;
};

type OrdersContextType = {
  orders: Order[];
  addOrder: (items: Product[]) => void;
};

const OrdersContext = createContext<OrdersContextType | undefined>(undefined);

export const useOrders = () => {
  const context = useContext(OrdersContext);
  if (!context) throw new Error("useOrders must be used within OrdersProvider");
  return context;
};

export const OrdersProvider = ({ children }: { children: ReactNode }) => {
  const [orders, setOrders] = useState<Order[]>([]);

  const addOrder = (items: Product[]) => {
    const total = items.reduce((acc, curr) => acc + curr.price, 0);
    const newOrder: Order = {
      id: orders.length + 1,
      items,
      total,
      date: new Date().toLocaleString(),
    };
    setOrders((prev) => [...prev, newOrder]);
  };

  return (
    <OrdersContext.Provider value={{ orders, addOrder }}>
      {children}
    </OrdersContext.Provider>
  );
};
