import React from 'react';
import { Plus, Minus, Clock, ShieldCheck } from 'lucide-react';
import { Product, SteelGrade } from '../types';

interface ProductCardProps {
  product: Product;
  quantityInCart: number;
  onUpdateQuantity: (delta: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, quantityInCart, onUpdateQuantity }) => {
  const isMarine = product.grade === SteelGrade.SS316;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full hover:shadow-md transition-shadow">
      <div className="relative h-40 bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover"
        />
        {isMarine && (
          <div className="absolute top-2 left-2 bg-blue-600/90 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
            <ShieldCheck className="w-3 h-3" /> Marine Grade
          </div>
        )}
        <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 text-gray-700 shadow-sm">
          <Clock className="w-3 h-3" /> {product.deliveryTimeMins} mins
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <div className="mb-2">
          <h3 className="font-semibold text-gray-900 line-clamp-2 leading-tight h-10">{product.name}</h3>
          <p className="text-xs text-gray-500 mt-1">{product.description}</p>
        </div>

        <div className="mt-auto pt-3 flex items-end justify-between">
          <div>
            <p className="text-xs text-gray-400">Price</p>
            <p className="font-bold text-lg text-gray-900">${product.price}<span className="text-sm font-normal text-gray-500">/{product.unit}</span></p>
          </div>

          {quantityInCart === 0 ? (
            <button 
              onClick={() => onUpdateQuantity(1)}
              className="bg-white border-2 border-steel-100 text-steel-700 font-bold px-4 py-2 rounded-lg text-sm hover:bg-steel-50 hover:border-steel-200 transition-colors uppercase"
            >
              Add
            </button>
          ) : (
            <div className="flex items-center bg-steel-700 text-white rounded-lg overflow-hidden shadow-lg shadow-steel-200">
              <button 
                onClick={() => onUpdateQuantity(-1)}
                className="p-2 hover:bg-steel-600 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-bold text-sm">{quantityInCart}</span>
              <button 
                onClick={() => onUpdateQuantity(1)}
                className="p-2 hover:bg-steel-600 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;