// src/components/ToasterProvider.jsx
import { Toaster } from 'react-hot-toast';

const ToasterProvider = () => {
  return (
    <Toaster
      position="top-center"
      toastOptions={{
        duration: 4000, // ✅ default duration for all toasts (in milliseconds)
        style: {
          background: 'var(--color-charcoalBlue)',
          color: '#fff',
          borderRadius: '8px',
          padding: '12px 16px',
        },
        success: {
          duration: 3000, // ✅ custom duration for success toasts
          iconTheme: {
            primary: '#4ade80', // Tailwind green-400
            secondary: '#1f2937', // Tailwind gray-800
          },
        },
        error: {
          duration: 5000, // ✅ custom duration for error toasts
          iconTheme: {
            primary: '#f87171', // Tailwind red-400
            secondary: '#1f2937',
          },
        },
      }}
    />
  );
};

export default ToasterProvider;
