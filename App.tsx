import React, { useState } from 'react';
import { ShopProvider } from './context/ShopContext';
import Navbar from './components/Navbar';
import SidebarFilters from './components/SidebarFilters';
import ProductList from './components/ProductList';
import CartDrawer from './components/CartDrawer';
import ProductModal from './components/ProductModal';
import ToastContainer from './components/Toast';

const AppContent: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200 flex flex-col font-sans">
      <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
      
      <main className="flex-1 container mx-auto p-4 md:p-6 flex flex-col md:flex-row gap-6 lg:gap-8 relative">
        <SidebarFilters 
          isOpen={isSidebarOpen} 
          onClose={() => setIsSidebarOpen(false)} 
        />
        
        <section className="flex-1">
          <ProductList />
        </section>
      </main>

      <CartDrawer />
      <ProductModal />
      <ToastContainer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ShopProvider>
      <AppContent />
    </ShopProvider>
  );
};

export default App;