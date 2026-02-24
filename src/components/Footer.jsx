export default function Footer() {
  return (
    <footer className="w-full bg-gray-800 text-gray-300 mt-20">
      
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8 text-center md:text-left">
        
        {/* Brand */}
        <div>
          <h2 className="text-white text-xl font-bold mb-4">MyWebsite</h2>
          <p className="text-sm text-gray-400">
            We build modern and beautiful websites using React and Tailwind.
          </p>
        </div>

        {/* Links */}
        <div>
          <h2 className="text-white text-xl font-bold mb-4">Quick Links</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-white">Home</a></li>
            <li><a href="/about" className="hover:text-white">About</a></li>
            <li><a href="/contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-white text-xl font-bold mb-4">Contact</h2>
          <p className="text-sm">📧 support@gmail.com</p>
          <p className="text-sm">📞 +91 9959291057</p>
        </div>

      </div>

      <div className="text-center border-t border-gray-700 py-4 text-sm text-gray-400">
        © {new Date().getFullYear()} MyWebsite. All Rights Reserved.
      </div>

    </footer>
  );
}