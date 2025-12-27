export default function Footer() {
  return (
    <footer className="bg-yellow-100 ">
      <div className="max-w-6xl mx-auto px-8 py-10 text-gray-700">
        
        {/* Brand */}
        <h2 className="text-2xl text-center font-bold text-green-700 mb-3  gap-2">
          🌾 SaptaDhanya
        </h2>

        {/* Description */}
        <p className="text-black max-w-2xl mx-auto">
          Delivering fresh, organic grains and natural products directly from
          trusted farms across India.
        </p>

        {/* Contact Info */}
        <div className="text-sm space-y-2 text-center">
          <p>📍 Pune, Maharashtra, India</p>
          <p>📞 +91 9XXXXXXXXX</p>
          <p>✉️ support@saptadhanya.com</p>
        </div>

        {/* Divider */}
        <div className="my-6 border-t border-black"></div>

        {/* Copyright */}
        <p className="text-xs text-black-500 text-center">
          © {new Date().getFullYear()} SaptaDhanya. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
