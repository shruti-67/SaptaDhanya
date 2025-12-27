import { useFilter } from "../context/FilterContext";

export default function SearchBar() {
  const { search, setSearch } = useFilter();

  return (
    <input
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="Search products..."
      className="px-4 py-2 border rounded-lg w-full"
    />
  );
}
