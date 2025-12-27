import { useState } from "react";

type Props = {
  onSortChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
};

export default function TopFilterBar({
  onSortChange,
  onCategoryChange,
}: Props) {
  const [pincode, setPincode] = useState(
    localStorage.getItem("pincode") || ""
  );

  const savePincode = () => {
    if (pincode.length === 6) {
      localStorage.setItem("pincode", pincode);
      alert("Pincode saved");
    } else {
      alert("Enter valid 6-digit pincode");
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">

      {/* Category Dropdown */}
      <select
        onChange={(e) => onCategoryChange(e.target.value)}
        className="border rounded-lg px-3 py-2"
      >
        <option value="all">All</option>
        <option value="atta">Atta</option>
        <option value="chikki">Chikki</option>
        <option value="dhanya">Dhanya</option>
        <option value="dryfruits">Dry Fruits</option>
        <option value="fruits">Fruits</option>
        <option value="jaggery">Jaggery</option>
        <option value="kaddhanya">Kad Dhanya</option>
        <option value="masale">Masale</option>
        <option value="pulses">Pulses</option>
        <option value="shevai">Shevai</option>
      </select>

      {/* Sort Dropdown */}
      <select
        onChange={(e) => onSortChange(e.target.value)}
        className="border rounded-lg px-3 py-2"
      >
        <option value="default">Sort Price</option>
        <option value="low">Price: Low → High</option>
        <option value="high">Price: High → Low</option>
      </select>

      {/* Pincode */}
      <div className="flex gap-2">
        <input
          type="text"
          maxLength={6}
          value={pincode}
          onChange={(e) => setPincode(e.target.value)}
          placeholder="Enter Pincode"
          className="border rounded-lg px-3 py-2 w-36"
        />
        <button
          onClick={savePincode}
          className="bg-orange-400 px-4 py-2 rounded-lg font-medium"
        >
          Save
        </button>
      </div>
    </div>
  );
}
