import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';
import { cn } from '../lib/utils';

type ToastType = 'success' | 'error' | 'warning' | 'info';

interface Toast {
  id: number;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  addToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
};

const icons = {
  success: <CheckCircle className="h-4 w-4 text-success flex-shrink-0" />,
  error: <XCircle className="h-4 w-4 text-danger flex-shrink-0" />,
  warning: <AlertTriangle className="h-4 w-4 text-warning flex-shrink-0" />,
  info: <Info className="h-4 w-4 text-info flex-shrink-0" />,
};

const styles = {
  success: 'border-success/20 bg-success/5',
  error: 'border-danger/20 bg-danger/5',
  warning: 'border-warning/20 bg-warning/5',
  info: 'border-primary/20 bg-primary/5',
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((message: string, type: ToastType = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4000);
  }, []);

  const remove = (id: number) => setToasts(prev => prev.filter(t => t.id !== id));

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-80">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={cn(
              'flex items-start gap-3 p-3 rounded-lg border backdrop-blur-sm shadow-xl animate-slide-up',
              styles[toast.type]
            )}
          >
            {icons[toast.type]}
            <p className="text-sm text-textMain flex-1">{toast.message}</p>
            <button onClick={() => remove(toast.id)} className="text-textMuted hover:text-textMain">
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};
