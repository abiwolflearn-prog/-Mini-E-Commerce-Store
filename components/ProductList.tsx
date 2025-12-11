import React from 'react';
import ProductCard from './ProductCard';
import { useShop } from '../context/ShopContext';
import { PackageOpen } from 'lucide-react';

const ProductList: React.FC = () => {
  const { filteredProducts } = useShop();

  if (filteredProducts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-96 w-full text-gray-500 dark:text-gray-400">
        <PackageOpen size={64} className="mb-4 opacity-50" />
        <h3 className="text-xl font-semibold mb-2">No products found</h3>
        <p>Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-10">
      {filteredProducts.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;