import { useState } from "react";

export default function Profile() {
  
  const [user, setUser] = useState({
    name: "Shruti Pore",
    email: "shruti@example.com",
    contact: "+91 XXXXXXXXXX",
    address: "123, Green Street, Pune, Maharashtra",
    city: "Pune",
    state: "Maharashtra",
    pincode: "411041",
  });

  return (
    // <div className="page-beige">
    <div className="p-6 space-y-6">
       <h1 className="text-2xl font-bold rounded-2xl font-modern text-center text-black bg-red-200 px-6 py-3 shadow-md uppercase">My Profile</h1>

      {/* Profile Card */}
      <div className="bg-blue-100 shadow-lg rounded-2xl p-6 flex flex-col md:flex-row gap-6 items-center">
        {/* Profile Image */}
        <div className="flex-shrink-0">
          <img
            src="https://i.pravatar.cc/150?img=49"
            alt="Profile"
            className="w-32 h-32 rounded-full border-4 border-yellow-200"
          />
        </div>

        {/* User Info */}
        <div className="flex-1 space-y-3">
          <div>
            <h3 className="text-xl font-semibold text-black">{user.name}</h3>
            <p className="text-black">{user.email}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-black text-sm">Contact</p>
              <p className="text-black font-medium">{user.contact}</p>
            </div>

            <div>
              <p className="text-black text-sm">Address</p>
              <p className="text-black font-medium">{user.address}</p>
            </div>

            <div>
              <p className="text-black text-sm">City</p>
              <p className="text-black font-medium">{user.city}</p>
            </div>

            <div>
              <p className="text-black text-sm">State</p>
              <p className="text-black font-medium">{user.state}</p>
            </div>

            <div>
              <p className="text-black text-sm">Pincode</p>
              <p className="text-black font-medium">{user.pincode}</p>
            </div>
          </div>

          {/* Edit Profile Button */}
          <button className="mt-4 bg-yellow-200 hover:bg-yellow-300 text-black px-6 py-2 rounded-lg font-medium transition">
            Edit Profile
          </button>
        </div>
      </div>

      {/* Order History or Other Sections
      <div className="bg-blue-100 shadow-lg rounded-2xl p-6">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4">Order History</h3>
        <p className="text-gray-500">You have no orders yet.</p>
      </div> */}
    </div>
    // </div>
  );
}
