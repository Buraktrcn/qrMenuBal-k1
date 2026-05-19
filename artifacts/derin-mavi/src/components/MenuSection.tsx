import React from "react";
import { MenuCategory } from "@/data/menuData";
import { MenuCard } from "./MenuCard";
import { FeaturedCard } from "./FeaturedCard";

interface MenuSectionProps {
  category: MenuCategory;
}

export function MenuSection({ category }: MenuSectionProps) {
  // Separate special items (like Günün Balığı) from regular ones
  const specialItems = category.items.filter(item => item.isSpecial);
  const regularItems = category.items.filter(item => !item.isSpecial);

  return (
    <section 
      id={category.id} 
      className="py-10 scroll-mt-24"
    >
      <div className="flex items-center gap-4 mb-8">
        <h2 className="text-3xl font-serif text-primary font-bold tracking-tight">
          {category.name}
        </h2>
        <div className="h-[1px] flex-1 bg-gradient-to-r from-border to-transparent mt-2" />
      </div>

      <div className="flex flex-col">
        {specialItems.map((item) => (
          <FeaturedCard key={item.id} item={item} />
        ))}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
          {regularItems.map((item, index) => (
            <MenuCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
