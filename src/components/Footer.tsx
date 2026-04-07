export default function Footer() {
  return (
    <footer className="w-full bg-[#1a1a1a] text-white py-12 px-6 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[#FF6B9A] to-[#FF3D7F]">
            Nano Strawberry
          </h2>
          <p className="text-gray-400 max-w-sm mb-6 leading-relaxed">
            Floating in flavor. A creamy, premium, zero-gravity strawberry adventure that redefines how you taste a milkshake.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-4 text-[#ffc1d6]">Explore</h3>
          <ul className="space-y-3">
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Origins</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Ingredients</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Nutritional Info</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Find a Store</a></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-4 text-[#ffc1d6]">Connect</h3>
          <ul className="space-y-3">
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">TikTok</a></li>
            <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Contact Us</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Nano Premium Drinks. All rights reserved.
        </p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="text-sm text-gray-500 hover:text-[#FF6B9A] transition-colors">Privacy Policy</a>
          <a href="#" className="text-sm text-gray-500 hover:text-[#FF6B9A] transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
