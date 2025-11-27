import React, { useMemo } from 'react';
import { X, Minus, Plus, ShoppingBag, ArrowRight, Clock } from 'lucide-react';
import { CartItem } from '../types';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  updateQuantity: (id: string, delta: number) => void;
  onCheckout: () => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose, cart, updateQuantity, onCheckout }) => {
  const total = useMemo(() => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0), [cart]);
  const totalItems = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  
  // Calculate max delivery time based on cart items
  const maxDeliveryTime = useMemo(() => {
    if (cart.length === 0) return 0;
    return Math.max(...cart.map(item => item.deliveryTimeMins));
  }, [cart]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-up sm:animate-none sm:translate-x-0">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white z-10">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-steel-600" />
            My Cart 
            <span className="text-sm font-normal text-gray-500">({totalItems} items)</span>
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-gray-400">
              <ShoppingBag className="w-16 h-16 opacity-20" />
              <p>Your cart is empty.</p>
              <button onClick={onClose} className="text-steel-600 font-medium hover:underline">Start adding steel</button>
            </div>
          ) : (
            <>
              {/* Delivery Promise */}
              <div className="bg-blue-50 p-3 rounded-lg flex items-center gap-3 text-steel-800 text-sm border border-blue-100">
                <div className="bg-white p-2 rounded-full shadow-sm">
                  <Clock className="w-4 h-4 text-steel-600" />
                </div>
                <div>
                  <p className="font-bold">Delivery in {maxDeliveryTime} mins</p>
                  <p className="text-xs opacity-75">Shipment from nearest warehouse</p>
                </div>
              </div>

              {/* Items */}
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4 bg-white border border-gray-100 p-3 rounded-xl shadow-sm">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg bg-gray-100" />
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h3 className="font-medium text-gray-900 line-clamp-2">{item.name}</h3>
                      <p className="font-bold text-gray-900">${item.price * item.quantity}</p>
                    </div>
                    <p className="text-xs text-gray-500 mb-2">{item.unit}</p>
                    
                    <div className="flex items-center gap-3">
                      <div className="flex items-center border border-steel-200 rounded-lg overflow-hidden">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="px-3 py-1 hover:bg-steel-50 text-steel-600"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="px-3 py-1 hover:bg-steel-50 text-steel-600"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-xs text-gray-400">
                        ${item.price}/{item.unit}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-4 border-t border-gray-100 bg-white space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">Item Total</span>
              <span className="font-medium">${total}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">Delivery Fee</span>
              <span className="font-medium text-green-600">FREE</span>
            </div>
            <div className="flex justify-between items-center text-lg font-bold pt-2 border-t border-dashed border-gray-200">
              <span>Grand Total</span>
              <span>${total}</span>
            </div>
            <button 
              onClick={onCheckout}
              className="w-full bg-steel-700 hover:bg-steel-800 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-between px-6 transition-colors shadow-lg shadow-steel-200"
            >
              <span>Proceed to Pay</span>
              <div className="flex items-center gap-2">
                <span>${total}</span>
                <ArrowRight className="w-5 h-5" />
              </div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartSidebar;