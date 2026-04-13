import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-20 px-4 md:px-8 pb-12">
      <div className="glass rounded-[2rem] max-w-7xl mx-auto p-8 md:p-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-2xl font-serif font-bold tracking-widest text-gray-800 mb-6">VENERO</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Your destination for premium beauty and fashion. Curated with love for the modern woman.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm text-gray-600">
              <li><a href="#" className="hover:text-pink-500 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-colors">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-colors">Returns</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-6">Categories</h3>
            <ul className="space-y-4 text-sm text-gray-600">
              <li><a href="#" className="hover:text-pink-500 transition-colors">Cosmetics</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-colors">Clothing</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-colors">Jewelry</a></li>
              <li><a href="#" className="hover:text-pink-500 transition-colors">New In</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-6">Newsletter</h3>
            <p className="text-sm text-gray-600 mb-4">Subscribe to get special offers and once-in-a-lifetime deals.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/50 border border-white/50 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-pink-300 w-full"
              />
              <button className="bg-pink-500 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-pink-600 transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/20 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex gap-8 text-xs font-bold text-gray-500 uppercase tracking-widest">
            <a href="#" className="hover:text-pink-500">Info</a>
            <a href="#" className="hover:text-pink-500">Social</a>
            <a href="#" className="hover:text-pink-500">Friends</a>
            <a href="#" className="hover:text-pink-500">Help</a>
          </div>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-600 hover:text-pink-500 transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="text-gray-600 hover:text-pink-500 transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="text-gray-600 hover:text-pink-500 transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-gray-600 hover:text-pink-500 transition-colors"><Youtube className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
      <div className="text-center mt-8 text-xs text-gray-400">
        © 2026 VENERO. All rights reserved.
      </div>
    </footer>
  );
}
