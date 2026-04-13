import { motion } from 'motion/react';
import { ShoppingBag } from 'lucide-react';

export default function Hero() {
  return (
    <section className="px-4 md:px-8 py-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Cosmetics Card */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="glass-card rounded-[2.5rem] p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden group"
        >
          <div className="flex-1 z-10">
            <span className="text-xs font-bold tracking-widest text-pink-500 uppercase mb-2 block">VENERO</span>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-800 mb-2 leading-tight">
              Velvet Matte Lipstick Bundle (10 Pcs)
            </h2>
            <p className="text-sm text-gray-600 mb-6 font-medium">Value Set: Perfect for any look. Shop Now</p>
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-2xl font-bold text-gray-900">₹399.00</span>
              <span className="text-sm text-gray-400 line-through">₹650.00</span>
            </div>
            <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-3 rounded-full font-bold text-sm transition-all shadow-lg hover:shadow-yellow-400/30 flex items-center gap-2">
              Shop Now
            </button>
          </div>
          <div className="flex-1 relative z-10">
            <img 
              src="https://images.unsplash.com/photo-1586776977607-310e9c725c37?auto=format&fit=crop&q=80&w=600" 
              alt="Lipstick Bundle" 
              className="w-full h-auto drop-shadow-2xl group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-pink-300/20 rounded-full blur-3xl -mr-20 -mt-20"></div>
        </motion.div>

        {/* Clothing Card */}
        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="glass-card rounded-[2.5rem] p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden group"
        >
          <div className="flex-1 z-10">
            <span className="text-xs font-bold tracking-widest text-pink-500 uppercase mb-2 block">VENERO</span>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-800 mb-2 leading-tight">
              Essential Edit: Curated Pieces
            </h2>
            <p className="text-sm text-gray-600 mb-6 font-medium">Elevate Your Style. Shop Now</p>
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-2xl font-bold text-gray-900">₹1,299.00</span>
            </div>
            <button className="bg-white/80 hover:bg-white text-gray-900 px-8 py-3 rounded-full font-bold text-sm transition-all shadow-lg border border-white/50 flex items-center gap-2">
              View Collection
            </button>
          </div>
          <div className="flex-1 relative z-10">
            <img 
              src="https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&q=80&w=600" 
              alt="Curated Pieces" 
              className="w-full h-auto drop-shadow-2xl group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-300/20 rounded-full blur-3xl -ml-20 -mb-20"></div>
        </motion.div>
      </div>
    </section>
  );
}
