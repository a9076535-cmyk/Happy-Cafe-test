import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Leaf, Droplets, Coffee, Flame } from 'lucide-react';

export interface CoffeeItem {
  name: string;
  desc: string;
  price: string;
  img: string;
  ingredients: { label: string; icon?: 'coffee' | 'milk' | 'sweet' | 'hot' | 'cold' | 'other' }[];
  origin?: string;
  calories?: string;
  caffeine?: string;
}

interface ProductModalProps {
  coffee: CoffeeItem | null;
  imageUrl: string;
  onClose: () => void;
}

const iconMap = {
  coffee: <Coffee size={14} />,
  milk: <Droplets size={14} />,
  sweet: <Leaf size={14} />,
  hot: <Flame size={14} />,
  cold: <Droplets size={14} />,
  other: <Leaf size={14} />,
};

export default function ProductModal({ coffee, imageUrl, onClose }: ProductModalProps) {
  useEffect(() => {
    if (coffee) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [coffee]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {coffee && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            className="relative w-full sm:max-w-lg bg-card rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl border border-border z-10 max-h-[92vh] flex flex-col"
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          >
            <div className="w-12 h-1 bg-border rounded-full mx-auto mt-3 mb-1 sm:hidden flex-shrink-0" />

            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-background/80 backdrop-blur flex items-center justify-center border border-border text-foreground hover:bg-accent/20 transition-colors"
              aria-label="Close"
            >
              <X size={18} />
            </button>

            <div className="relative h-56 sm:h-64 flex-shrink-0 overflow-hidden">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={coffee.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-secondary/50 flex items-center justify-center">
                  <span className="font-serif text-6xl text-primary/30">{coffee.name[0]}</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
              <div className="absolute bottom-4 left-6 right-14">
                <h2 className="font-serif text-2xl font-bold text-foreground leading-tight">{coffee.name}</h2>
                <span className="text-primary font-bold text-lg">{coffee.price}</span>
              </div>
            </div>

            <div className="overflow-y-auto flex-1 overscroll-contain">
              <div className="px-6 pb-8 pt-2 space-y-6">
                <p className="text-muted-foreground text-sm leading-relaxed">{coffee.desc}</p>

                {(coffee.origin || coffee.calories || coffee.caffeine) && (
                  <div className="grid grid-cols-3 gap-3">
                    {coffee.origin && (
                      <div className="bg-secondary/40 rounded-2xl p-3 text-center">
                        <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Origin</p>
                        <p className="text-xs font-semibold text-foreground">{coffee.origin}</p>
                      </div>
                    )}
                    {coffee.calories && (
                      <div className="bg-secondary/40 rounded-2xl p-3 text-center">
                        <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Calories</p>
                        <p className="text-xs font-semibold text-foreground">{coffee.calories}</p>
                      </div>
                    )}
                    {coffee.caffeine && (
                      <div className="bg-secondary/40 rounded-2xl p-3 text-center">
                        <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Caffeine</p>
                        <p className="text-xs font-semibold text-foreground">{coffee.caffeine}</p>
                      </div>
                    )}
                  </div>
                )}

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">Ingredients</h3>
                  <div className="flex flex-wrap gap-2">
                    {coffee.ingredients.map((ing, idx) => (
                      <motion.span
                        key={idx}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.04 }}
                        className="inline-flex items-center gap-1.5 bg-primary/10 text-primary border border-primary/20 rounded-full px-3 py-1.5 text-xs font-medium"
                      >
                        {iconMap[ing.icon ?? 'other']}
                        {ing.label}
                      </motion.span>
                    ))}
                  </div>
                </div>

                <a
                  href="https://wa.me/918882765817"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-primary text-primary-foreground rounded-2xl py-3.5 font-bold text-sm hover:opacity-90 transition-opacity"
                >
                  Order via WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
