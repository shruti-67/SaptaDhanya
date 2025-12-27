// pages/ContactUs.tsx
import React from "react";
import { MapPin, Mail, Phone } from "lucide-react";

export default function ContactUs() {
  const admin = {
    name: "Saptadhanya Admin",
    email: "support@saptadhanya.com",
    phone: "+91 XXXXXXXXXX",
    address: "Saptadhanya Organic Farms, MG Road, Hadapsar, Pune, Maharashtra, India",
    city: "Pune",
    pincode: "411041",
  };

  return (
    // <div className="page-beige">
    <div className="p-6 ml-50"> 
       <h1 className="text-2xl font-bold font-modern rounded-2xl text-center mb-6 text-black bg-red-200 px-6 py-3 shadow-md uppercase">Contact Us</h1>

       <div className="bg-blue-100 shadow-lg rounded-2xl p-6">
        {/* Admin Info */}
        <div className="space-y-2">
          <h2 className="text-xl font-semibold">{admin.name}</h2>
          <p className="text-gray-500">
            Saptadhanya is committed to providing fresh, organic grains and products directly from our farms.
          </p>
        </div>

        {/* Contact Details */}
        <div className="border-t pt-4 space-y-3">
          <div className="flex items-center gap-2 text-gray-700">
            <MapPin size={18} />
            <span>{admin.address}, {admin.city}, {admin.pincode}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <Mail size={18} />
            <span>{admin.email}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <Phone size={18} />
            <span>{admin.phone}</span>
          </div>
        </div>

        {/* Google Map */}
        <div className="mt-4 rounded-lg overflow-hidden shadow">
          <iframe
            src="https://maps.google.com/maps?q=pune&t=&z=13&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="250"
            className="border-0"
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
    
  );
}
