import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function SectionCard({ title, icon: Icon, children, defaultOpen = true, badge, badgeColor }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white border border-slate-200/90 rounded-xl shadow-sm overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 hover:bg-slate-50/80 transition-colors text-left"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
            <Icon className="w-4 h-4 text-emerald-600" />
          </div>
          <h3 className="font-syne font-bold text-base sm:text-lg text-slate-900 truncate">{title}</h3>
          {badge && (
            <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium tabular-nums shrink-0 ${badgeColor || 'bg-emerald-50 text-emerald-700 border border-emerald-200'}`}>
              {badge}
            </span>
          )}
        </div>
        {open ? (
          <ChevronUp className="w-5 h-5 text-slate-400 shrink-0 ml-2" />
        ) : (
          <ChevronDown className="w-5 h-5 text-slate-400 shrink-0 ml-2" />
        )}
      </button>
      {open && <div className="px-5 pb-5 pt-1 border-t border-slate-100">{children}</div>}
    </motion.div>
  );
}
