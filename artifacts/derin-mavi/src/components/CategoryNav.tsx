import React, { useEffect, useState, useRef } from "react";
import { menuData } from "@/data/menuData";

export function CategoryNav() {
  const [activeCategory, setActiveCategory] = useState<string>(menuData[0].id);
  const [isSticky, setIsSticky] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (navRef.current) {
        const top = navRef.current.getBoundingClientRect().top;
        setIsSticky(top <= 0);
      }

      // Determine active section based on scroll position
      const sections = menuData.map(cat => ({
        id: cat.id,
        el: document.getElementById(cat.id)
      })).filter(s => s.el);

      // Find the section currently in view
      // We look for the last section whose top is above the middle of the viewport
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      
      let currentActiveId = activeCategory;
      for (const section of sections) {
        if (section.el) {
          const offsetTop = section.el.offsetTop;
          if (scrollPosition >= offsetTop) {
            currentActiveId = section.id;
          }
        }
      }

      if (currentActiveId !== activeCategory) {
        setActiveCategory(currentActiveId);
        
        // Scroll the active button into view within the horizontal scroll container
        if (scrollContainerRef.current) {
          const activeBtn = scrollContainerRef.current.querySelector(`[data-category="${currentActiveId}"]`) as HTMLElement;
          if (activeBtn) {
            const containerCenter = scrollContainerRef.current.clientWidth / 2;
            const btnCenter = activeBtn.offsetLeft + (activeBtn.clientWidth / 2);
            scrollContainerRef.current.scrollTo({
              left: btnCenter - containerCenter,
              behavior: 'smooth'
            });
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeCategory]);

  const scrollToCategory = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      // Account for sticky header height
      const y = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div 
      ref={navRef} 
      className={`sticky top-7 z-40 w-full transition-all duration-300 ${
        isSticky 
          ? "bg-sidebar/80 backdrop-blur-md shadow-sm border-b border-sidebar-border" 
          : "bg-transparent py-4"
      }`}
    >
      <div 
        ref={scrollContainerRef}
        className="flex overflow-x-auto hide-scrollbar px-4 md:px-8 py-3 gap-2 snap-x items-center max-w-4xl mx-auto"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <style>{`
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
        `}</style>
        {menuData.map((category) => {
          const isActive = activeCategory === category.id;
          return (
            <button
              key={category.id}
              data-category={category.id}
              data-testid={`btn-category-${category.id}`}
              onClick={() => scrollToCategory(category.id)}
              className={`snap-center whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200 flex-shrink-0
                ${isActive 
                  ? "bg-accent text-accent-foreground shadow-md" 
                  : (isSticky 
                      ? "bg-sidebar-accent/20 text-sidebar-foreground hover:bg-sidebar-accent/40" 
                      : "bg-primary/5 text-primary hover:bg-primary/10")
                }
              `}
            >
              {category.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
