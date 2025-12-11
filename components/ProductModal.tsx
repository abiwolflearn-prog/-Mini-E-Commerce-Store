import React from 'react';
import { X, ShoppingCart } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const ProductModal: React.FC = () => {
  const { selectedProduct, setSelectedProduct, addToCart } = useShop();

  if (!selectedProduct) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setSelectedProduct(null)}
      />

      {/* Modal */}
      <div className="relative bg-white dark:bg-gray-800 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in fade-in zoom-in-95 duration-200">
        
        <button 
          onClick={() => setSelectedProduct(null)}
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 dark:bg-black/50 hover:bg-white dark:hover:bg-black rounded-full backdrop-blur text-gray-800 dark:text-white transition-colors"
        >
          <X size={24} />
        </button>

        {/* Image */}
        <div className="w-full md:w-1/2 bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
          <img 
            src={selectedProduct.image} 
            alt={selectedProduct.name} 
            className="w-full h-full object-cover max-h-[50vh] md:max-h-full"
          />
        </div>

        {/* Info */}
        <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col h-full overflow-y-auto">
          <span className="text-blue-600 dark:text-blue-400 font-semibold uppercase tracking-widest text-sm mb-2">
            {selectedProduct.category}
          </span>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            {selectedProduct.name}
          </h2>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-3xl font-bold text-gray-900 dark:text-white">
              ${selectedProduct.price.toFixed(2)}
            </span>
            <span className="px-3 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-full text-sm font-medium">
              In Stock
            </span>
          </div>
          
          <div className="prose dark:prose-invert mb-8 text-gray-600 dark:text-gray-300">
            <p>{selectedProduct.description}</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
          </div>

          <div className="mt-auto">
            <button
              onClick={() => {
                addToCart(selectedProduct);
                setSelectedProduct(null);
              }}
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-600/30 flex items-center justify-center gap-3 transition-transform active:scale-95"
            >
              <ShoppingCart size={24} />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;