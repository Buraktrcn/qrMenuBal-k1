import React from "react";
import { menuData } from "@/data/menuData";
import { HeroSection } from "@/components/HeroSection";
import { CategoryNav } from "@/components/CategoryNav";
import { MenuSection } from "@/components/MenuSection";
import { ChefRecommendation } from "@/components/ChefRecommendation";
import { DemoBanner } from "@/components/DemoBanner";

export function MenuPage() {
  return (
    <div className="min-h-screen bg-background w-full pb-20 pt-7">
      <DemoBanner />
      <HeroSection />
      <ChefRecommendation />
      <CategoryNav />
      
      <main className="max-w-4xl mx-auto px-4 md:px-8 mt-4">
        {menuData.map((category) => (
          <MenuSection key={category.id} category={category} />
        ))}
      </main>

      <footer className="mt-12 py-10 border-t border-border bg-sidebar text-sidebar-foreground text-center">
        <div className="flex flex-col items-center gap-2">
          <p className="font-serif text-xl tracking-wider">Derin Mavi Balıkçısı</p>
          <p className="text-sidebar-foreground/60 text-sm">Denizden sofranıza</p>
        </div>
      </footer>
    </div>
  );
}
