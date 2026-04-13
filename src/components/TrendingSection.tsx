import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS } from '../constants';
import ProductCard from './ProductCard';
import { cn } from '../lib/utils';

const TABS = ['New Arrivals', 'Best Sellers', 'Special Offers'] as const;

export default function TrendingSection() {
  const [activeTab, setActiveTab] = useState<typeof TABS[number]>('New Arrivals');

  const filteredProducts = PRODUCTS.filter(p => p.tag === activeTab);

  return (
    <section className="px-4 md:px-8 py-12 max-w-7xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-800 mb-6">Trending in Beauty</h2>
        
        <div className="inline-flex p-1.5 glass rounded-full">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium transition-all duration-300",
                activeTab === tab 
                  ? "bg-pink-400 text-white shadow-lg" 
                  : "text-gray-600 hover:text-pink-500"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
