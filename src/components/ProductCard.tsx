import { Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../constants';

interface ProductCardProps {
  product: Product;
  key?: string | number;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="group"
    >
      <div className="glass-card rounded-3xl p-4 flex flex-col h-full">
        <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 bg-pink-50">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          {product.tag === 'Special Offers' && (
            <span className="absolute top-3 right-3 bg-pink-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
              Sale
            </span>
          )}
        </div>
        
        <div className="flex flex-col items-center text-center flex-grow">
          <div className="flex gap-0.5 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`w-3 h-3 ${i < product.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
              />
            ))}
          </div>
          
          <h3 className="text-sm font-semibold text-gray-800 mb-1 line-clamp-1">{product.name}</h3>
          
          <div className="flex items-center gap-2 mt-auto">
            <span className="text-sm font-bold text-gray-900">₹{product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through">₹{product.originalPrice.toFixed(2)}</span>
            )}
          </div>
        </div>
        
        <button className="mt-4 w-full py-2 rounded-xl bg-pink-100/50 hover:bg-pink-500 hover:text-white text-pink-600 text-xs font-bold transition-all border border-pink-200/50">
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
}
