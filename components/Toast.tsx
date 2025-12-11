import React from 'react';
import { useShop } from '../context/ShopContext';
import { CheckCircle, Info, X } from 'lucide-react';

const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useShop();

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`
            pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg transform transition-all animate-in slide-in-from-right-full duration-300
            ${toast.type === 'success' ? 'bg-green-600 text-white' : 'bg-blue-600 text-white'}
          `}
        >
          {toast.type === 'success' ? <CheckCircle size={20} /> : <Info size={20} />}
          <span className="font-medium">{toast.message}</span>
          <button 
            onClick={() => removeToast(toast.id)}
            className="ml-2 p-1 hover:bg-white/20 rounded-full transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;