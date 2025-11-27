import React, { useState, useMemo } from 'react';
import { Search, MapPin, ShoppingCart, User, Menu, Zap } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from './constants';
import { CartItem, Category } from './types';
import ProductCard from './components/ProductCard';
import CartSidebar from './components/CartSidebar';
import AIAssistant from './components/AIAssistant';

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showCheckoutSuccess, setShowCheckoutSuccess] = useState(false);

  const cartTotalItems = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const cartTotalPrice = useMemo(() => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0), [cart]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === productId);
      if (!existing && delta > 0) {
        const product = PRODUCTS.find(p => p.id === productId);
        return product ? [...prev, { ...product, quantity: 1 }] : prev;
      }
      if (existing) {
        const newQuantity = existing.quantity + delta;
        if (newQuantity <= 0) {
          return prev.filter(item => item.id !== productId);
        }
        return prev.map(item => item.id === productId ? { ...item, quantity: newQuantity } : item);
      }
      return prev;
    });
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setShowCheckoutSuccess(true);
    setCart([]);
    setTimeout(() => setShowCheckoutSuccess(false), 4000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center gap-4 mb-3">
            <div className="bg-steel-800 p-2 rounded-lg">
              <Zap className="w-5 h-5 text-safety-500" fill="currentColor" />
            </div>
            <div className="flex-1">
              <h1 className="text-xl font-black text-steel-900 tracking-tight leading-none">SteelNow</h1>
              <div className="flex items-center gap-1 text-xs text-gray-500 font-medium cursor-pointer hover:text-steel-600">
                <span className="font-bold text-gray-900">12 mins</span>
                <span>to</span>
                <span className="flex items-center gap-0.5 truncate max-w-[150px]">
                  Home - 123 Builder St <MapPin className="w-3 h-3" />
                </span>
              </div>
            </div>
            <div className="bg-gray-100 p-2 rounded-full">
              <User className="w-5 h-5 text-gray-600" />
            </div>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search '304 pipe', 'elbow'..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-100 border-none rounded-xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-steel-500 transition-all"
            />
          </div>
        </div>

        {/* Categories Scroller */}
        <div className="border-b border-gray-100 overflow-x-auto no-scrollbar">
          <div className="flex px-4 py-2 gap-2 min-w-max">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === 'All' 
                  ? 'bg-steel-800 text-white' 
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              All Items
            </button>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  selectedCategory === cat 
                    ? 'bg-steel-800 text-white' 
                    : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Banner */}
        <div className="bg-gradient-to-r from-steel-800 to-steel-600 rounded-2xl p-6 text-white mb-8 relative overflow-hidden shadow-lg">
          <div className="absolute right-0 top-0 w-32 h-32 bg-safety-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-2">Instant Steel Delivery</h2>
            <p className="text-steel-100 text-sm mb-4 max-w-xs">Get pipes, sheets, and fittings delivered to your site in minutes.</p>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur px-3 py-1 rounded-full text-xs font-medium border border-white/20">
              <Zap className="w-3 h-3 text-safety-500 fill-current" />
              <span>Superfast Delivery available</span>
            </div>
          </div>
        </div>

        {/* Section Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">
            {selectedCategory === 'All' ? 'Popular Materials' : selectedCategory}
          </h2>
          <span className="text-xs text-gray-500">{filteredProducts.length} items</span>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredProducts.map(product => (
            <div key={product.id} className="h-full">
              <ProductCard 
                product={product} 
                quantityInCart={cart.find(c => c.id === product.id)?.quantity || 0}
                onUpdateQuantity={(delta) => updateQuantity(product.id, delta)}
              />
            </div>
          ))}
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400">No products found for "{searchQuery}"</p>
          </div>
        )}
      </main>

      {/* Floating Cart Bar (Mobile/Sticky) */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white via-white to-transparent z-20 pb-6 pointer-events-none">
          <div className="max-w-7xl mx-auto pointer-events-auto">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="w-full bg-steel-800 text-white rounded-xl p-4 shadow-xl shadow-steel-900/10 flex items-center justify-between group hover:bg-steel-700 transition-all"
            >
              <div className="flex flex-col items-start">
                <span className="text-xs text-steel-300 font-medium uppercase tracking-wide">{cartTotalItems} ITEMS</span>
                <span className="font-bold text-lg">${cartTotalPrice}</span>
              </div>
              <div className="flex items-center gap-2 font-bold text-sm bg-white/10 px-3 py-2 rounded-lg group-hover:bg-white/20 transition-colors">
                View Cart <ShoppingCart className="w-4 h-4" />
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showCheckoutSuccess && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl animate-scale-up">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Zap className="w-10 h-10 text-green-600 fill-current" />
            </div>
            <h2 className="text-2xl font-black text-gray-900 mb-2">Order Placed!</h2>
            <p className="text-gray-500 mb-6">Your steel is on the way. Estimated arrival in <span className="text-gray-900 font-bold">12 minutes</span>.</p>
            <button 
              onClick={() => setShowCheckoutSuccess(false)}
              className="w-full bg-gray-900 text-white font-bold py-3 rounded-xl hover:bg-gray-800"
            >
              Track Order
            </button>
          </div>
        </div>
      )}

      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        updateQuantity={updateQuantity}
        onCheckout={handleCheckout}
      />
      
      <AIAssistant cart={cart} />
    </div>
  );
};

export default App;