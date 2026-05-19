import { ChefHat, Star } from "lucide-react";
import { motion } from "framer-motion";
import { chefRecommendations } from "@/data/menuData";

export function ChefRecommendation() {
  return (
    <section className="max-w-4xl mx-auto px-4 md:px-8 pt-6 pb-2">
      <div className="flex items-center gap-2 mb-4">
        <ChefHat className="w-5 h-5 text-accent" strokeWidth={1.5} />
        <h2 className="font-serif text-xl text-primary tracking-wide">Şefin Tavsiyesi</h2>
        <div className="flex-1 h-px bg-border ml-2" />
      </div>

      <div className="flex gap-3 overflow-x-auto pb-1" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
        <style>{`.chef-scroll::-webkit-scrollbar { display: none; }`}</style>
        {chefRecommendations.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
            data-testid={`card-chef-${item.id}`}
            className="flex-shrink-0 w-56 rounded-2xl border border-accent/40 bg-gradient-to-br from-accent/10 to-primary/5 p-4 shadow-sm relative overflow-hidden"
          >
            {/* Subtle glow */}
            <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-accent/20 blur-2xl pointer-events-none" />

            <div className="flex items-start justify-between mb-2">
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold tracking-wider uppercase text-accent bg-accent/10 rounded-full px-2 py-0.5">
                <Star className="w-2.5 h-2.5 fill-accent" />
                Şefin Seçimi
              </span>
              <span className="font-semibold text-primary text-sm">
                {item.price} ₺
              </span>
            </div>

            <p className="font-serif text-base text-primary leading-snug mt-1">{item.name}</p>
            <p className="text-xs text-muted-foreground mt-1 leading-relaxed line-clamp-2">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
