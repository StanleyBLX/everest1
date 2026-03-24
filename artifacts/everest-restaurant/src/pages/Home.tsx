import { motion } from "framer-motion";
import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { Marquee } from "@/components/layout/Marquee";
import { 
  MountainSVG, 
  ButterChickenSVG, 
  NaanSVG, 
  BiryaniSVG, 
  ChiliSVG, 
  MapPinSVG,
  WavyDivider
} from "@/components/Icons";
import { usePopularItems } from "@/hooks/use-menu";
import { cn } from "@/lib/utils";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Home() {
  const { data: popularItems, isLoading } = usePopularItems();

  const MARQUEE_ITEMS = [
    "Butter Chicken", "Garlic Naan", "Biryani", "Chicken Tikka", 
    "Dal Makhani", "Mango Lassi", "Opciones Veganas", "Halal", "Spicy & Proud"
  ];

  return (
    <Layout>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] bg-brand-cream overflow-hidden border-b-2 border-brand-midnight flex flex-col">
        {/* Subtle Spice Pattern Background */}
        <div className="absolute inset-0 bg-spice-pattern opacity-40 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col lg:flex-row relative z-10">
          
          {/* Left: Content */}
          <div className="flex-1 flex flex-col justify-center pt-12 pb-20 lg:py-0 lg:pr-12 relative z-20">
            <motion.div initial="hidden" animate="visible" variants={fadeUp}>
              <span className="inline-block border-2 border-brand-midnight px-4 py-1.5 font-sans text-xs font-bold tracking-[0.2em] uppercase bg-white mb-8 shadow-[2px_2px_0_hsl(var(--color-foreground))]">
                Indian Restaurant · Iquique, Chile
              </span>
              
              <h1 className="text-[clamp(4.5rem,10vw,8.5rem)] leading-[0.85] text-brand-midnight font-display mb-6">
                AUTÉNTICO.<br/>
                <span className="text-brand-chili">PICANTE.</span><br/>
                EVEREST_
              </h1>
              
              <p className="font-body text-2xl md:text-3xl text-brand-charcoal max-w-xl mb-10 leading-snug">
                La cocina de la India en el corazón del norte de Chile. Curry, naan, biryani y mucho más.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link 
                  href="/menu" 
                  className="bg-brand-saffron text-brand-midnight font-sans font-bold uppercase tracking-widest text-sm px-8 py-4 border-2 border-brand-midnight shadow-editorial hover:shadow-none hover:translate-y-1 transition-all"
                >
                  Ver Menú →
                </Link>
                <a 
                  href="https://wa.me/56959937980"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white text-brand-midnight font-sans font-bold uppercase tracking-widest text-sm px-8 py-4 border-2 border-brand-midnight shadow-editorial hover:shadow-none hover:translate-y-1 transition-all"
                >
                  Reservar Mesa
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right: Illustration & Badge */}
          <div className="flex-1 relative flex items-end lg:items-center justify-center lg:justify-end pb-12 lg:pb-0">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full max-w-lg relative"
            >
              <MountainSVG className="w-full h-auto text-brand-saffron drop-shadow-2xl" />
              
              {/* Floating Badge */}
              <div className="absolute top-1/4 -left-4 md:-left-12 bg-white border-2 border-brand-midnight rounded-full p-4 w-32 h-32 flex flex-col items-center justify-center text-center shadow-editorial rotate-[-12deg] hover:rotate-0 transition-transform duration-500">
                <span className="font-display text-4xl text-brand-chili leading-none">4.5</span>
                <span className="text-xl text-brand-saffron mb-1">★★★★★</span>
                <span className="font-sans text-[10px] font-bold uppercase tracking-wider leading-tight">290 reseñas<br/>Google</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. MARQUEE STRIP */}
      <div className="bg-brand-saffron border-b-2 border-brand-midnight text-brand-midnight">
        <Marquee 
          items={MARQUEE_ITEMS} 
          separator="chili" 
          className="py-4"
          textClassName="text-xl sm:text-2xl font-display tracking-wider"
          speed={40}
        />
      </div>

      {/* 3. FEATURED DISHES */}
      <section className="py-24 bg-brand-bg relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="text-center mb-16"
          >
            <h2 className="text-6xl md:text-8xl font-display text-brand-midnight mb-6">NUESTROS FAVORITOS</h2>
            <WavyDivider className="w-32 h-4 text-brand-saffron mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="group">
              <div className="bg-white border-2 border-brand-midnight p-8 h-full flex flex-col shadow-editorial hover:shadow-editorial-lg transition-all duration-300">
                <div className="h-48 flex items-center justify-center mb-6 bg-brand-cream border-2 border-brand-midnight relative overflow-hidden">
                  <div className="absolute inset-0 bg-spice-pattern opacity-20" />
                  <ButterChickenSVG className="w-32 h-32 text-brand-midnight relative z-10 group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="font-serif text-3xl italic text-brand-midnight mb-2">Butter Chicken</h3>
                <div className="flex gap-1 mb-4">
                  <ChiliSVG className="w-5 h-5 text-brand-chili" />
                </div>
                <p className="font-sans text-xs tracking-widest uppercase text-brand-charcoal/60 mb-6 font-bold">
                  Cremoso · Especiado · Reconfortante
                </p>
                <blockquote className="font-body text-lg border-l-4 border-brand-saffron pl-4 mb-8 flex-1">
                  "El mejor butter chicken que he probado en todo Chile. La salsa es increíble."
                </blockquote>
                <Link href="/menu" className="inline-block font-sans text-sm font-bold tracking-widest uppercase border-b-2 border-brand-chili pb-1 self-start hover:text-brand-chili transition-colors">
                  Ver en el Menú →
                </Link>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{...fadeUp, hidden: { opacity: 0, y: 50 }}} className="group mt-0 md:mt-8">
              <div className="bg-white border-2 border-brand-midnight p-8 h-full flex flex-col shadow-editorial hover:shadow-editorial-lg transition-all duration-300">
                <div className="h-48 flex items-center justify-center mb-6 bg-brand-saffron/20 border-2 border-brand-midnight relative overflow-hidden">
                  <NaanSVG className="w-32 h-32 text-brand-midnight relative z-10 group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="font-serif text-3xl italic text-brand-midnight mb-2">Garlic Naan</h3>
                <div className="flex gap-1 mb-4 opacity-50">
                  <span className="font-sans text-xs tracking-widest uppercase font-bold">Sin Picante</span>
                </div>
                <p className="font-sans text-xs tracking-widest uppercase text-brand-charcoal/60 mb-6 font-bold">
                  Crujiente · Mantequilla · Ajo
                </p>
                <blockquote className="font-body text-lg border-l-4 border-brand-saffron pl-4 mb-8 flex-1">
                  "Recién salido del horno. Perfecto para limpiar el plato y no dejar ni una gota de salsa."
                </blockquote>
                <Link href="/menu" className="inline-block font-sans text-sm font-bold tracking-widest uppercase border-b-2 border-brand-chili pb-1 self-start hover:text-brand-chili transition-colors">
                  Ver en el Menú →
                </Link>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{...fadeUp, hidden: { opacity: 0, y: 70 }}} className="group mt-0 md:mt-16">
              <div className="bg-white border-2 border-brand-midnight p-8 h-full flex flex-col shadow-editorial hover:shadow-editorial-lg transition-all duration-300">
                <div className="h-48 flex items-center justify-center mb-6 bg-brand-chili/10 border-2 border-brand-midnight relative overflow-hidden">
                  <BiryaniSVG className="w-32 h-32 text-brand-midnight relative z-10 group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="font-serif text-3xl italic text-brand-midnight mb-2">Lamb Biryani</h3>
                <div className="flex gap-1 mb-4">
                  <ChiliSVG className="w-5 h-5 text-brand-chili" />
                  <ChiliSVG className="w-5 h-5 text-brand-chili" />
                </div>
                <p className="font-sans text-xs tracking-widest uppercase text-brand-charcoal/60 mb-6 font-bold">
                  Aromático · Abundante · Auténtico
                </p>
                <blockquote className="font-body text-lg border-l-4 border-brand-saffron pl-4 mb-8 flex-1">
                  "Un festín de sabores. El arroz está perfecto y la carne se deshace sola."
                </blockquote>
                <Link href="/menu" className="inline-block font-sans text-sm font-bold tracking-widest uppercase border-b-2 border-brand-chili pb-1 self-start hover:text-brand-chili transition-colors">
                  Ver en el Menú →
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. STORY SECTION */}
      <section className="bg-brand-midnight text-brand-cream border-y-2 border-brand-midnight">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="p-12 md:p-24 flex flex-col justify-center border-b-2 lg:border-b-0 lg:border-r-2 border-brand-charcoal">
            <h2 className="font-display text-5xl md:text-7xl mb-8 text-brand-saffron">NUESTRA HISTORIA</h2>
            <div className="font-body text-xl md:text-2xl leading-relaxed space-y-6 text-brand-cream/90">
              <p>
                <span className="float-left text-7xl leading-[0.8] pr-2 font-display text-brand-chili pt-2">E</span>
                n Iquique, encontrar comida india verdaderamente auténtica era un desafío. Extrañábamos el calor de las especias reales, el aroma del horno tandoor y la hospitalidad incondicional de nuestra tierra.
              </p>
              <p>
                Everest_ nació de esa nostalgia. No adaptamos los sabores; los traemos tal como son.
              </p>
            </div>
            <Link 
              href="/about"
              className="mt-12 inline-block font-sans text-sm font-bold tracking-[0.2em] uppercase text-white bg-transparent border-2 border-brand-saffron py-4 px-8 self-start hover:bg-brand-saffron hover:text-brand-midnight transition-colors"
            >
              Conocernos →
            </Link>
          </div>
          <div className="bg-brand-charcoal relative p-12 md:p-24 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-spice-pattern opacity-10" />
            <div className="relative z-10 text-center border-4 border-brand-saffron p-12 bg-brand-midnight rotate-3 hover:rotate-0 transition-transform duration-500">
              <span className="block font-display text-8xl md:text-9xl text-brand-chili leading-none mb-4">290+</span>
              <span className="block font-serif text-3xl italic text-brand-cream mb-4">Reseñas Felices</span>
              <div className="flex justify-center gap-2 text-brand-saffron text-2xl">
                ★★★★★
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MENU HIGHLIGHTS */}
      <section className="py-24 bg-brand-cream relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="text-5xl md:text-7xl font-display text-brand-midnight leading-none mb-4">
                LO QUE PEDIMOS<br/>DE NUEVO Y DE NUEVO
              </h2>
              <p className="font-sans text-sm tracking-widest font-bold uppercase text-brand-chili">Una selección de la casa</p>
            </div>
            <Link href="/menu" className="font-sans text-sm font-bold tracking-widest uppercase border-b-2 border-brand-midnight pb-1 hover:text-brand-saffron hover:border-brand-saffron transition-colors shrink-0">
              Ver Menú Completo
            </Link>
          </div>

          {isLoading ? (
            <div className="h-64 flex items-center justify-center font-sans tracking-widest uppercase">Cargando delicias...</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {popularItems?.map((item, i) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white border-2 border-brand-midnight p-6 hover:bg-brand-saffron/10 transition-colors group cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className="font-sans text-[10px] font-bold tracking-widest uppercase bg-brand-midnight text-white px-2 py-1">
                      {item.category}
                    </span>
                    {item.spiceLevel > 0 && (
                      <div className="flex">
                        {[...Array(item.spiceLevel)].map((_, i) => (
                          <ChiliSVG key={i} className="w-4 h-4 text-brand-chili" />
                        ))}
                      </div>
                    )}
                  </div>
                  <h4 className="font-serif text-2xl italic text-brand-midnight mb-2 group-hover:text-brand-chili transition-colors">
                    {item.name}
                  </h4>
                  <p className="font-display text-3xl text-brand-midnight mt-6">
                    ${item.price.toLocaleString('es-CL')}
                  </p>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. REVIEWS */}
      <section className="py-24 bg-brand-charcoal text-brand-cream border-t-2 border-brand-midnight relative overflow-hidden">
        <div className="absolute top-0 right-0 text-[30rem] font-serif leading-none text-white/5 pointer-events-none select-none">"</div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-6xl md:text-8xl font-display text-center mb-16 text-brand-saffron">LO QUE DICE LA GENTE</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { author: "Jenny Loweth", text: "Great dinner at Everest in Iquique! The food was fresh and delicious, and we really appreciated being able to eat some spicy food, which can be hard to come by in Chile." },
              { author: "Simon Ha", text: "Very satisfying meal. Chicken tikka, garlic naan and rice 👌 The man who served me (Vishnu) was friendly." },
              { author: "Camila R.", text: "Cada vez que voy a comer nunca dejan de sorprender sus sabores! ✨ 100% recomendable si buscas probar comida hindú con las 3B!" }
            ].map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-brand-midnight border-2 border-brand-saffron p-8 relative"
              >
                <div className="text-brand-saffron mb-6">★★★★★</div>
                <p className="font-body text-xl mb-8 leading-relaxed">"{review.text}"</p>
                <p className="font-sans font-bold tracking-wider uppercase text-sm text-brand-cream/60">
                  — {review.author}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. OPTIONS STRIP */}
      <section className="grid grid-cols-1 md:grid-cols-3 border-y-2 border-brand-midnight bg-white">
        {[
          { title: "Cenar Aquí", desc: "La experiencia completa", bg: "bg-brand-cream", link: "/contact" },
          { title: "Para Llevar", desc: "Recoge tu pedido", bg: "bg-brand-saffron", link: "https://menu.fu.do", external: true },
          { title: "Delivery", desc: "Directo a tu puerta", bg: "bg-brand-chili", text: "text-white", link: "https://wa.me/56959937980", external: true }
        ].map((opt, i) => (
          <div key={i} className={cn("p-12 md:p-16 border-b-2 md:border-b-0 md:border-r-2 border-brand-midnight flex flex-col items-center text-center justify-center group cursor-pointer transition-colors", opt.bg, opt.text || "text-brand-midnight")}>
            <h3 className="font-display text-5xl mb-2 group-hover:scale-110 transition-transform">{opt.title}</h3>
            <p className="font-sans font-bold uppercase tracking-widest text-sm mb-8 opacity-80">{opt.desc}</p>
            {opt.external ? (
              <a href={opt.link} target="_blank" rel="noreferrer" className={cn("border-2 border-current px-6 py-2 font-sans text-xs font-bold uppercase tracking-widest hover:bg-current hover:text-brand-bg transition-colors")}>
                Empezar →
              </a>
            ) : (
              <Link href={opt.link} className={cn("border-2 border-current px-6 py-2 font-sans text-xs font-bold uppercase tracking-widest hover:bg-current hover:text-brand-bg transition-colors")}>
                Empezar →
              </Link>
            )}
          </div>
        ))}
      </section>

      {/* 8. LOCATION */}
      <section className="py-24 bg-brand-bg">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border-4 border-brand-midnight shadow-editorial-lg flex flex-col md:flex-row overflow-hidden">
            <div className="md:w-1/2 bg-brand-cream border-b-4 md:border-b-0 md:border-r-4 border-brand-midnight p-12 flex flex-col items-center justify-center relative">
              <div className="absolute inset-0 bg-spice-pattern opacity-30" />
              <MapPinSVG className="w-48 h-48 text-brand-chili relative z-10 animate-bounce" style={{ animationDuration: '3s' }} />
              <div className="mt-8 relative z-10 text-center">
                <p className="font-display text-4xl text-brand-midnight">Iquique</p>
                <p className="font-sans font-bold tracking-widest uppercase text-brand-charcoal text-xs mt-2">Corazón del Norte</p>
              </div>
            </div>
            <div className="md:w-1/2 p-12 flex flex-col justify-center bg-white">
              <h2 className="font-display text-6xl text-brand-midnight mb-8">VISÍTANOS</h2>
              
              <div className="space-y-6 font-sans text-sm tracking-widest uppercase font-bold text-brand-charcoal">
                <div>
                  <p className="text-brand-chili mb-1">Dirección</p>
                  <p className="text-base">Baquedano 732, Iquique</p>
                </div>
                <div>
                  <p className="text-brand-chili mb-1">Horario</p>
                  <p className="text-base">Lunes a Domingo<br/>12:30 - 22:00</p>
                </div>
                <div>
                  <p className="text-brand-chili mb-1">Contacto</p>
                  <p className="text-base">+56 9 5993 7980</p>
                </div>
              </div>

              <div className="mt-10">
                <a 
                  href="https://wa.me/56959937980" 
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full text-center bg-[#25D366] text-white font-sans font-bold uppercase tracking-widest text-sm px-8 py-4 border-2 border-brand-midnight shadow-editorial hover:shadow-none hover:translate-y-1 transition-all"
                >
                  Mensaje por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
