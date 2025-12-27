
import { Routes, Route } from "react-router-dom";
import { FilterProvider } from "./context/FilterContext";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { OrdersProvider } from "./context/OrdersContext";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import CategoryBar from "./components/CategoryBar";
import Chatbot from "./components/Chatbot";
import Footer from "./components/footer"

import Home from "./pages/Home";
import Profile from "./pages/Profile";
import CategoryPage from "./pages/CategoryPage";
import Contactus from "./pages/Contactus";
import Logout from "./pages/Logout";
import WishlistPage from "./pages/Wishlist";
import CartPage from "./pages/Cart";
import OrdersPage from "./pages/Orders";

function App() {
  return (
    <FilterProvider>
      <CartProvider>
        <WishlistProvider>
          <OrdersProvider>

            <Sidebar />

            <div className="ml-64 min-h-screen bg-gray-50 flex flex-col">
              {/* Top */}
              <Header />
              <CategoryBar />

              {/* Pages */}
              <div className="flex-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/category/:category" element={<CategoryPage />} />
                  <Route path="/contact" element={<Contactus />} />
                  <Route path="/logout" element={<Logout />} />
                  <Route path="/wishlist" element={<WishlistPage />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/orders" element={<OrdersPage />} />
                </Routes>
              </div>

              {/* Footer */}
              <Footer />
            </div>

            <Chatbot />

          </OrdersProvider>
        </WishlistProvider>
      </CartProvider>
      
    </FilterProvider>
  );
}

export default App;
