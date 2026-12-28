'use client';

import * as ToastPrimitive from '@radix-ui/react-toast';
import { CircleAlert, CircleCheck, Info, X } from 'lucide-react';
import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { IconButton } from './icon-button';

export interface ToastOptions {
  title: string;
  description?: string;
  tone?: 'info' | 'success' | 'danger';
}

type ToastItem = ToastOptions & { id: number; open: boolean };

const ToastContext = createContext<((options: ToastOptions) => void) | null>(null);

const icons = {
  info: <Info aria-hidden="true" className="size-4 text-info" />,
  success: <CircleCheck aria-hidden="true" className="size-4 text-success" />,
  danger: <CircleAlert aria-hidden="true" className="size-4 text-danger" />,
};

export function useToast() {
  const toast = useContext(ToastContext);
  if (!toast) throw new Error('useToast must be used inside <ToastProvider>');
  return { toast };
}

/** Renders the toast region once; anything below can call `useToast().toast()`. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const nextId = useRef(0);

  const toast = useCallback((options: ToastOptions) => {
    nextId.current += 1;
    const item = { ...options, id: nextId.current, open: true };
    // Keep at most three on screen.
    setItems((current) => [...current.filter((entry) => entry.open).slice(-2), item]);
  }, []);

  const close = (id: number) =>
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, open: false } : item)),
    );

  return (
    <ToastContext.Provider value={toast}>
      <ToastPrimitive.Provider duration={5000} swipeDirection="right">
        {children}
        {items.map((item) => (
          <ToastPrimitive.Root
            key={item.id}
            open={item.open}
            onOpenChange={(open) => !open && close(item.id)}
            className={cn(
              'flex items-start gap-3 rounded-lg border border-border bg-surface-raised p-3 text-text shadow-lg',
              'data-[state=open]:animate-slide-in-right data-[state=closed]:animate-fade-out',
              'data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)]',
            )}
          >
            <span className="mt-0.5">{icons[item.tone ?? 'info']}</span>
            <div className="flex-1">
              <ToastPrimitive.Title className="text-sm font-medium">
                {item.title}
              </ToastPrimitive.Title>
              {item.description && (
                <ToastPrimitive.Description className="text-sm text-text-muted">
                  {item.description}
                </ToastPrimitive.Description>
              )}
            </div>
            <ToastPrimitive.Close asChild>
              <IconButton label="Dismiss notification" size="sm">
                <X aria-hidden="true" className="size-4" />
              </IconButton>
            </ToastPrimitive.Close>
          </ToastPrimitive.Root>
        ))}
        <ToastPrimitive.Viewport className="fixed right-0 bottom-0 z-60 flex w-full max-w-sm flex-col gap-2 p-4 outline-hidden" />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  );
}
