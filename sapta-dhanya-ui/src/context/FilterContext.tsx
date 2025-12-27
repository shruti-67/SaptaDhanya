
import { createContext, useContext, useState } from "react";

type FilterContextType = {
  category: string;
  setCategory: (c: string) => void;

  sort: string;
  setSort: (s: string) => void;

  search: string;
  setSearch: (s: string) => void;

  pincode: string;
  setPincode: (p: string) => void;
};

const FilterContext = createContext<FilterContextType | null>(null);

export const FilterProvider = ({ children }: { children: React.ReactNode }) => {
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  const [search, setSearch] = useState("");
  const [pincode, setPincode] = useState("");

  return (
    <FilterContext.Provider
      value={{ category, setCategory, sort, setSort, search, setSearch, pincode, setPincode }}
    >
      {children}
    </FilterContext.Provider>
  );
};

export const useFilter = () => {
  const context = useContext(FilterContext);
  if (!context) throw new Error("useFilter must be used inside FilterProvider");
  return context;
};
