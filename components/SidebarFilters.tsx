import React from 'react';
import { X } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES } from '../constants';
import { SortOption } from '../types';

interface SidebarFiltersProps {
  isOpen: boolean;
  onClose: () => void;
}

const SidebarFilters: React.FC<SidebarFiltersProps> = ({ isOpen, onClose }) => {
  const { filters, setFilters, products } = useShop();

  // Calculate max price dynamically based on product list
  const maxProductPrice = Math.max(...products.map(p => p.price), 1000);

  const handleCategoryChange = (cat: string) => {
    setFilters(prev => ({ ...prev, category: cat }));
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters(prev => ({ ...prev, sort: e.target.value as SortOption }));
  };

  const containerClass = `
    fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ease-in-out
    md:relative md:transform-none md:shadow-none md:w-64 md:block md:z-0
    ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
    border-r border-gray-200 dark:border-gray-700
  `;

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      <aside className={containerClass}>
        <div className="p-5 h-full overflow-y-auto">
          <div className="flex justify-between items-center md:hidden mb-6">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Filters</h2>
            <button onClick={onClose} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
              <X size={24} className="text-gray-500" />
            </button>
          </div>

          {/* Categories */}
          <div className="mb-8">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Categories</h3>
            <div className="space-y-2">
              {CATEGORIES.map(cat => (
                <label key={cat} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="category"
                    checked={filters.category === cat}
                    onChange={() => handleCategoryChange(cat)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:ring-offset-gray-800 dark:bg-gray-700 dark:border-gray-600"
                  />
                  <span className={`text-sm ${filters.category === cat ? 'text-blue-600 font-medium' : 'text-gray-600 dark:text-gray-300'} group-hover:text-blue-500`}>
                    {cat}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="mb-8">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Price Range</h3>
            <div className="space-y-4">
               <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                  <span>${filters.minPrice}</span>
                  <span>${filters.maxPrice}</span>
               </div>
               <input 
                  type="range"
                  min="0"
                  max={maxProductPrice}
                  value={filters.maxPrice}
                  onChange={(e) => setFilters(prev => ({...prev, maxPrice: Number(e.target.value)}))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-blue-600"
               />
            </div>
          </div>

          {/* Sort */}
          <div className="mb-8">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Sort By</h3>
            <select
              value={filters.sort}
              onChange={handleSortChange}
              className="w-full p-2.5 text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
            >
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
            </select>
          </div>
          
          <button 
             onClick={() => setFilters({searchQuery: '', category: 'All', minPrice: 0, maxPrice: 1000, sort: 'price-asc'})}
             className="w-full py-2 px-4 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600 rounded-lg transition-colors"
          >
            Reset Filters
          </button>

        </div>
      </aside>
    </>
  );
};

export default SidebarFilters;