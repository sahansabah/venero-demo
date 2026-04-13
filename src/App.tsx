import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrendingSection from './components/TrendingSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen selection:bg-pink-200 selection:text-pink-900">
      <Navbar />
      
      <main className="pt-4">
        <Hero />
        <TrendingSection />
        
        {/* Additional Category Grid */}
        <section className="px-4 md:px-8 py-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {['Skincare', 'Makeup', 'Fragrance', 'Accessories'].map((cat) => (
              <div key={cat} className="glass-card rounded-3xl p-6 text-center cursor-pointer hover:bg-white/60 transition-all group">
                <div className="w-16 h-16 bg-pink-100 rounded-2xl mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <div className="w-8 h-8 bg-pink-300 rounded-lg"></div>
                </div>
                <h3 className="font-bold text-gray-800">{cat}</h3>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
