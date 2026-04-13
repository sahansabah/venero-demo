import { Search, Heart, User, ShoppingCart, Menu } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <nav className="sticky top-4 z-50 px-4 md:px-8">
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass rounded-2xl md:rounded-3xl px-6 py-4 flex items-center justify-between max-w-7xl mx-auto"
      >
        {/* Mobile Menu */}
        <div className="md:hidden">
          <Menu className="w-6 h-6 text-gray-700" />
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
          <a href="#" className="hover:text-pink-500 transition-colors">Cosmetics</a>
          <a href="#" className="hover:text-pink-500 transition-colors">Clothing</a>
          <a href="#" className="hover:text-pink-500 transition-colors">Jewelry</a>
        </div>

        {/* Logo */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <h1 className="text-2xl md:text-3xl font-serif font-bold tracking-widest text-gray-800">VENERO</h1>
        </div>

        {/* Search & Icons */}
        <div className="flex items-center gap-2 md:gap-6">
          <div className="hidden lg:flex items-center bg-pink-100/50 rounded-full px-4 py-1.5 border border-pink-200/50">
            <Search className="w-4 h-4 text-pink-400 mr-2" />
            <input 
              type="text" 
              placeholder="Search" 
              className="bg-transparent border-none outline-none text-sm w-32 focus:w-48 transition-all duration-300 placeholder:text-pink-300"
            />
          </div>
          
          <div className="hidden md:block text-xs font-bold text-gray-500 hover:text-pink-500 cursor-pointer transition-colors">
            New In
          </div>

          <div className="flex items-center gap-3 md:gap-4">
            <button className="hover:scale-110 transition-transform">
              <Heart className="w-5 h-5 text-gray-700" />
            </button>
            <button className="hover:scale-110 transition-transform">
              <User className="w-5 h-5 text-gray-700" />
            </button>
            <button className="relative hover:scale-110 transition-transform">
              <ShoppingCart className="w-5 h-5 text-gray-700" />
              <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>
      </motion.div>
      
      {/* Search for mobile/tablet */}
      <div className="lg:hidden mt-4 flex items-center bg-white/40 backdrop-blur-md rounded-full px-4 py-2 border border-white/50">
        <Search className="w-4 h-4 text-pink-400 mr-2" />
        <input 
          type="text" 
          placeholder="Search products..." 
          className="bg-transparent border-none outline-none text-sm w-full placeholder:text-pink-300"
        />
      </div>
    </nav>
  );
}
