import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/catalog';

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <div className="divide-y divide-[#C9A24B]/30 border-y border-[#C9A24B]/30">
      {FAQ_ITEMS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-5 sm:py-6">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? '' : item.id)}
              aria-expanded={isOpen}
              className="w-full flex items-start justify-between gap-6 text-left group"
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#C9A24B] mb-1">
                  {item.category}
                </p>
                <span className="font-display text-2xl sm:text-[26px] text-[#1A0F12] group-hover:text-[#5A0F1E] transition-colors leading-snug">
                  {item.question}
                </span>
              </div>
              <span
                aria-hidden="true"
                className="w-9 h-9 border border-[#C9A24B]/45 flex items-center justify-center shrink-0 mt-1 text-[#C9A24B] group-hover:bg-[#5A0F1E] group-hover:text-[#E6C979] group-hover:border-[#5A0F1E] transition-colors"
              >
                {isOpen ? (
                  <Minus className="w-4 h-4" strokeWidth={1.25} />
                ) : (
                  <Plus className="w-4 h-4" strokeWidth={1.25} />
                )}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pt-4 pr-10 text-sm sm:text-base text-[#5C494E] leading-relaxed max-w-3xl">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
