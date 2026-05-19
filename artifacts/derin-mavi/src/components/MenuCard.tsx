import React from "react";
import { MenuItem } from "@/data/menuData";
import { Leaf, Flame } from "lucide-react";
import { motion } from "framer-motion";

interface MenuCardProps {
  item: MenuItem;
  index: number;
}

export function MenuCard({ item, index }: MenuCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-card flex flex-col p-5 rounded-xl shadow-sm border border-card-border/40 mb-4 transition-all hover:shadow-md"
      data-testid={`card-menuitem-${item.id}`}
    >
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-serif font-semibold text-lg text-card-foreground leading-tight">
              {item.name}
            </h3>
            {item.tags?.includes("vegetarian") && (
              <Leaf className="w-3.5 h-3.5 text-green-500" strokeWidth={2} />
            )}
            {item.tags?.includes("spicy") && (
              <Flame className="w-3.5 h-3.5 text-orange-500" strokeWidth={2} />
            )}
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed pr-2">
            {item.description}
          </p>
        </div>
        <div className="font-medium text-lg text-primary whitespace-nowrap bg-primary/5 px-3 py-1 rounded-lg">
          {item.price} ₺
        </div>
      </div>
    </motion.div>
  );
}
