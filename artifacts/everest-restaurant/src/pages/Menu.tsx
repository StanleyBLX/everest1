import { useState } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { ChiliSVG, WavyDivider } from "@/components/Icons";
import { useMenu } from "@/hooks/use-menu";
import { cn } from "@/lib/utils";

export default function Menu() {
  const { data: menuData, isLoading } = useMenu();
  const [activeCategory, setActiveCategory] = useState<string>("Curries");

  if (isLoading || !menuData) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center bg-brand-bg font-display text-4xl text-brand-midnight">
          Preparando el Menú...
        </div>
      </Layout>
    );
  }

  // Set initial category once loaded if not set
  if (activeCategory === "Curries" && menuData.categories.length > 0 && !menuData.categories.includes("Curries")) {
    setActiveCategory(menuData.categories[0]);
  }

  const filteredItems = menuData.items.filter(item => item.category === activeCategory);

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-brand-midnight text-brand-cream pt-24 pb-16 px-4 text-center border-b-2 border-brand-midnight relative overflow-hidden">
        <div className="absolute inset-0 bg-spice-pattern opacity-10" />
        <h1 className="font-display text-[clamp(5rem,12vw,12rem)] leading-none text-brand-saffron relative z-10">EL MENÚ</h1>
        <p className="font-serif italic text-2xl md:text-3xl max-w-2xl mx-auto mt-6 relative z-10">
          Auténticas recetas indias, preparadas al momento con especias importadas.
        </p>
      </section>

      <section className="bg-brand-bg min-h-screen pb-24">
        {/* Sticky Tabs */}
        <div className="sticky top-[80px] z-30 bg-brand-bg/95 backdrop-blur-md border-b-2 border-brand-midnight overflow-x-auto">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-8 whitespace-nowrap py-4 hide-scrollbar">
            {menuData.categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "font-sans text-sm font-bold tracking-[0.15em] uppercase transition-colors relative py-2",
                  activeCategory === category ? "text-brand-chili" : "text-brand-charcoal hover:text-brand-saffron"
                )}
              >
                {category}
                {activeCategory === category && (
                  <motion.div 
                    layoutId="activeTab" 
                    className="absolute -bottom-4 left-0 right-0 h-1 bg-brand-chili" 
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center gap-6 mb-12">
              <h2 className="font-display text-5xl md:text-7xl text-brand-midnight">{activeCategory}</h2>
              <WavyDivider className="flex-1 h-4 text-brand-saffron opacity-50" />
            </div>

            <div className="flex flex-col gap-6">
              {filteredItems.map((item) => (
                <div 
                  key={item.id}
                  className="group flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-6 bg-white border-2 border-brand-midnight hover:bg-brand-cream transition-colors relative overflow-hidden"
                >
                  {/* Hover Left Border Accent */}
                  <div className="absolute top-0 left-0 bottom-0 w-2 bg-brand-saffron transform -translate-x-full group-hover:translate-x-0 transition-transform" />

                  <div className="flex-1 pr-4">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <h3 className="font-serif text-2xl md:text-3xl italic font-bold text-brand-midnight">{item.name}</h3>
                      
                      {/* Spice Level */}
                      {item.spiceLevel > 0 && (
                        <div className="flex gap-0.5" title={`Nivel de picante: ${item.spiceLevel}`}>
                          {[...Array(item.spiceLevel)].map((_, i) => (
                            <ChiliSVG key={i} className="w-5 h-5 text-brand-chili" />
                          ))}
                        </div>
                      )}

                      {/* Badges */}
                      {item.badges?.map(badge => (
                        <span key={badge} className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-brand-saffron/20 border border-brand-saffron text-brand-midnight font-sans text-[10px] font-bold">
                          {badge}
                        </span>
                      ))}
                    </div>
                    
                    {item.description && (
                      <p className="font-body text-lg text-brand-charcoal/80 leading-snug">
                        {item.description}
                      </p>
                    )}
                  </div>

                  <div className="font-display text-4xl text-brand-chili whitespace-nowrap mt-2 sm:mt-0">
                    ${item.price.toLocaleString('es-CL')}
                  </div>
                </div>
              ))}
            </div>

            {/* Vegan Callout if in Vegetarian section or generally */}
            {(activeCategory === "Vegetariano" || activeCategory === "Curries") && (
              <div className="mt-16 p-8 border-2 border-dashed border-brand-saffron bg-brand-saffron/5 text-center">
                <p className="font-sans font-bold tracking-widest uppercase text-sm text-brand-midnight mb-2">🌿 Opciones Veganas</p>
                <p className="font-body text-xl text-brand-charcoal">Muchos de nuestros platos son veganos o adaptables. Pregunta a tu mesero al ordenar.</p>
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
