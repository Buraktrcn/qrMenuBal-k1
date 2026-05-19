import React from "react";
import { MenuItem } from "@/data/menuData";
import { Sparkles, Fish } from "lucide-react";
import { motion } from "framer-motion";

interface FeaturedCardProps {
  item: MenuItem;
}

export function FeaturedCard({ item }: FeaturedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="relative mb-8 bg-card rounded-2xl p-1 overflow-hidden"
      data-testid={`card-featured-${item.id}`}
    >
      {/* Animated shimmer border effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-accent/40 via-primary/40 to-accent/40 animate-pulse opacity-50" />
      
      <div className="relative bg-card rounded-xl p-6 border border-accent/20 h-full w-full">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Fish className="w-24 h-24 text-accent" strokeWidth={1} />
        </div>
        
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-semibold uppercase tracking-wider mb-4 border border-accent/20">
          <Sparkles className="w-3.5 h-3.5" />
          Günün Balığı
        </div>

        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
          <div className="flex-1 relative z-10">
            <h3 className="font-serif text-2xl font-bold text-primary mb-2">
              {item.name.replace("Bugün: ", "")}
            </h3>
            <p className="text-muted-foreground leading-relaxed max-w-md">
              {item.description}
            </p>
          </div>
          
          <div className="mt-2 md:mt-0 flex items-baseline gap-1 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl shadow-sm self-start md:self-auto relative z-10">
            <span className="text-2xl font-semibold">{item.price}</span>
            <span className="text-lg">₺</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
