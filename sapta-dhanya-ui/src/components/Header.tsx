
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useFilter } from "../context/FilterContext";

export default function Header() {
  const {
    setCategory,
    setSort,
    pincode,
    setPincode,
    search,
    setSearch,
  } = useFilter();

  const navigate = useNavigate();

  const [showPincode, setShowPincode] = useState(false);
  const [tempPincode, setTempPincode] = useState(pincode || "");
  const pincodeRef = useRef<HTMLDivElement | null>(null);

  const handleSavePincode = () => {
    setPincode(tempPincode);
    setShowPincode(false);
  };

  // close pincode 
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (pincodeRef.current && !pincodeRef.current.contains(e.target as Node)) {
        setShowPincode(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="bg-yellow-100 px-6 py-3 flex items-center gap-4 shadow-sm z-10">
      {/* Category + Search */}
      <div className="flex-1 flex items-center bg-white rounded-lg px-3 py-2 border">
        <select
          onChange={(e) => {
            const value = e.target.value
              .toLowerCase()
              .replace(/\s+/g, "");

            if (value === "all") {
              setCategory("all");
              setSearch("");
              navigate("/category/all"); 
            } else {
              setCategory(value);
              setSearch("");
              navigate(`/category/${value}`); 
            }
          }}
          className="bg-blue-100 outline-none text-sm mr-2 cursor-pointer"
        >
          <option value="all">All</option>
          <option>Atta</option>
          <option>Chikki</option>
          <option>Dhanya</option>
          <option>Dry Fruits</option>
          <option>Fruits</option>
          <option>Jaggery</option>
          <option>Kad Dhanya</option>
          <option>Masale</option>
          <option>Pulses</option>
          <option>Shevai</option>
        </select>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCategory("all");
            navigate("/category/all"); 
          }}
          className="flex-1 bg-transparent outline-none px-2"
        />
      </div>

      {/* Sort */}
      <select
        onChange={(e) => setSort(e.target.value)}
        className="bg-yellow-300 text-black px-4 py-2 rounded-lg font-medium cursor-pointer"
      >
        <option value="default">Sort Price</option>
        <option value="low">Low → High</option>
        <option value="high">High → Low</option>
      </select>

      {/* Pincode */}
      <div className="relative" ref={pincodeRef}>
        <button
          onClick={() => setShowPincode((prev) => !prev)}
          className="bg-yellow-300 text-black px-4 py-2 rounded-lg font-medium"
        >
          {pincode || "Change Pincode"}
        </button>

        {showPincode && (
          <div className="absolute right-0 mt-2 bg-white border rounded-lg shadow-lg p-4 w-52 z-50">
            <input
              type="text"
              maxLength={6}
              value={tempPincode}
              onChange={(e) => setTempPincode(e.target.value)}
              placeholder="Enter pincode"
              className="w-full border px-2 py-1 rounded mb-3 outline-none"
            />
            <button
              onClick={handleSavePincode}
              className="w-full bg-green-600 text-white py-1 rounded"
            >
              Save
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
