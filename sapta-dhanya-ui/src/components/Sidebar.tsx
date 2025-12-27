import grainLogo from "../assets/grainlogo.jpg";

import { Link, useLocation } from "react-router-dom";
import {
  User,
  Package,
  Heart,
  ShoppingCart,
  Phone,
  LogOut,
} from "lucide-react";

const menu = [
  { label: "My Profile", icon: User, path: "/profile" },
  { label: "My Orders", icon: Package, path: "/orders" },
  { label: "My Wishlist", icon: Heart, path: "/wishlist" },
  { label: "My Cart", icon: ShoppingCart, path: "/cart" },
  { label: "Contact Us", icon: Phone, path: "/contact" },
  { label: "Logout", icon: LogOut, path: "/logout" },
];

export default function Sidebar() {
  const location = useLocation(); 

  return (
    <aside className="w-64 min-h-screen bg-red-100 text-black fixed left-0 top-0 z-50">
      {/* Logo / Brand */}
      <Link to="/" className="flex items-center mb-6 bg-gray-100  shadow-md px-3 py-2 hover:shadow-lg transition">
        <img src={grainLogo} alt="Grain Logo" className="w-10 h-10 object-cover rounded-full mr-3" />

        <span className="text-2xl font-bold text-emerald-900 tracking-tight">
          SaptaDhanya
        </span>
      </Link>
      {/* Profile Section */}
      <div
        className="
          p-6 flex items-center gap-3 border-b border-white/20 cursor-pointer
          transition-colors duration-200
          hover:bg-white
        "
      >
        <img
          src="https://i.pravatar.cc/150?img=49"
          className="w-10 h-10 rounded-full"
          alt="profile"
        />
        <span className="font-semibold">Shruti Pore</span>
      </div>

      {/* Menu */}
      <ul className="mt-4">
        {menu.map((item, i) => {
          const isActive = location.pathname === item.path;
          return (
            <li key={i}>
              <Link
                to={item.path}
                className={`
                  flex items-center gap-4 px-6 py-3 w-full
                  cursor-pointer transition-colors duration-200
                  rounded-lg
                  ${isActive ? "bg-red-200 text-black font-semibold" : "hover:bg-white hover:text-black"}
                `}
              >
                <item.icon size={18} className="shrink-0" />
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
