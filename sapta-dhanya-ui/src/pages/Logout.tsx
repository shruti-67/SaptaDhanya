
import { useState } from "react";

export default function Logout() {
  const [loggedOut, setLoggedOut] = useState(false);

  const handleLogout = () => {
    
    setLoggedOut(true);
  };

  return (
    // <div className="page-beige">
     <div className="p-6  flex justify-center">
    
      <div className="w-full max-w-3xl bg-blue-100 rounded-2xl shadow p-8 text-center">


        {!loggedOut ? (
          <>
             <h1 className="text-2xl font-bold font-modern rounded-2xl text-center text-black bg-red-200 px-6 py-3 shadow-md uppercase">Logout</h1>
            <p className="mb-4">
              Are you sure you want to logout from your Saptadhanya account?
            </p>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-400 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold mb-4 text-green-600">
              Logged Out Successfully!
            </h2>
            <p className="mb-4">Thank you for visiting Saptadhanya.</p>
            <p className="text-black">We hope to see you again soon! 🌾</p>
          </>
        )}
      </div>
    </div>
    
  );
}
