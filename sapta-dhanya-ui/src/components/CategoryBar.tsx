import React from "react";
import { useNavigate } from "react-router-dom";
import { useFilter } from "../context/FilterContext";

import home from "../assets/category/home.jpg";
import atta from "../assets/category/atta.jpg";
import chikki from "/products/chikki6.jpg";
import grains from "../assets/category/grains.jpg";
import dryfruits from "/products/dry9.jpg";
import fruits from "../assets/category/fruits.jpg";
import jaggery from "../assets/category/jaggery.jpg";
import kaddhanya from "/products/kad9.jpg";
import spices from "../assets/category/spices.jpg";
import pulses from "../assets/category/pulses.jpg";
import shevai from "../assets/category/shevai.jpg";

const categories = [
  { name: "Home", img: home },
  { name: "Atta", img: atta },
  { name: "Chikki", img: chikki },
  { name: "Dhanya", img: grains },
  { name: "Dry Fruits", img: dryfruits },
  { name: "Fruits", img: fruits },
  { name: "Jaggery", img: jaggery },
  { name: "Kad Dhanya", img: kaddhanya },
  { name: "Masale", img: spices },
  { name: "Pulses", img: pulses },
  { name: "Shevai", img: shevai },
];

const categoryMap: Record<string, string> = {
  Atta: "atta",
  Chikki: "chikki",
  Dhanya: "dhanya",
  "Dry Fruits": "dryfruits",
  Fruits: "fruits",
  Jaggery: "jaggery",
  "Kad Dhanya": "kaddhanya",
  Masale: "masale",
  Pulses: "pulses",
  Shevai: "shevai",
};

export default function CategoryBar() {
  const navigate = useNavigate();
  const { setCategory } = useFilter();

  const handleClick = (name: string) => {
    if (name === "Home") {
      setCategory("all");
      navigate("/");
    } else {
      const key = categoryMap[name];
      setCategory(key);
      navigate(`/category/${key}`);
    }
  };

  return (
    <div className="bg-green-100 px-6 py-4 flex gap-6 overflow-x-auto">
      {categories.map((cat) => (
        <div
          key={cat.name}
          onClick={() => handleClick(cat.name)}
          className="flex flex-col items-center cursor-pointer"
        >
          <div className="w-14 h-14 rounded-full bg-white shadow-md hover:shadow-lg flex items-center justify-center transition hover:scale-105">
            <img src={cat.img} alt={cat.name} className="w-10 h-10 object-contain" />
          </div>
          <span className="mt-2 text-sm font-medium text-gray-800 text-center">{cat.name}</span>
        </div>
      ))}
    </div>
  );
}
