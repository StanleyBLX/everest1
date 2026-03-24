import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { EverestLogo } from "@/components/Icons";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Check if we are on home page where nav starts transparent
  const isHome = location === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: "Menú", path: "/menu" },
    { name: "Nosotros", path: "/about" },
    { name: "Contacto", path: "/contact" },
  ];

  const headerBg = isMobileMenuOpen 
    ? "bg-brand-midnight text-brand-cream" 
    : isHome && !isScrolled 
      ? "bg-transparent text-brand-midnight" 
      : "bg-brand-cream text-brand-midnight border-b-2 border-brand-midnight shadow-sm";

  return (
    <>
      <header className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
        headerBg
      )}>
        {/* Top Announcement Bar */}
        <div className="bg-brand-midnight text-brand-cream">
          <div className="flex items-center justify-between text-xs font-sans tracking-wide py-1.5 px-4 max-w-7xl mx-auto">
            <div className="hidden sm:block">BAQUEDANO 732, IQUIQUE</div>
            <div className="flex-1 text-center sm:text-right text-brand-saffron">
              <a href="https://wa.me/56959937980" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                WHATSAPP +56 9 5993 7980
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/" className="group flex-shrink-0 flex items-center gap-2">
              <EverestLogo className="text-4xl sm:text-5xl text-brand-saffron group-hover:text-brand-chili transition-colors" />
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  href={link.path}
                  className={cn(
                    "font-sans text-sm font-bold tracking-[0.15em] uppercase transition-colors hover:text-brand-saffron relative group py-2",
                    location === link.path && "text-brand-saffron"
                  )}
                >
                  {link.name}
                  <span className={cn(
                    "absolute bottom-0 left-0 w-full h-0.5 bg-brand-saffron transform origin-left transition-transform duration-300",
                    location === link.path ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  )} />
                </Link>
              ))}
              
              <div className="flex items-center gap-4 border-l-2 border-current pl-6">
                <span className="font-sans text-xs font-bold tracking-widest cursor-pointer hover:opacity-70">ES</span>
                <span className="font-sans text-xs opacity-40">|</span>
                <span className="font-sans text-xs font-bold tracking-widest cursor-pointer opacity-50 hover:opacity-100">EN</span>
              </div>

              <Link 
                href="/contact"
                className="bg-brand-chili text-white font-sans font-bold uppercase tracking-widest text-xs px-6 py-3 border-2 border-brand-midnight shadow-editorial hover:shadow-none hover:translate-y-1 transition-all"
              >
                Reservar
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 -mr-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-brand-midnight text-brand-cream pt-32 px-6 flex flex-col"
          >
            <nav className="flex flex-col gap-6 mt-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  href={link.path}
                  className="font-display text-6xl tracking-wide hover:text-brand-saffron transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            
            <div className="mt-auto mb-12 flex flex-col gap-6">
              <a 
                href="https://wa.me/56959937980" 
                target="_blank" 
                rel="noreferrer"
                className="bg-brand-saffron text-brand-midnight text-center font-sans font-bold uppercase tracking-widest py-4 border-2 border-brand-cream"
              >
                Reservar por WhatsApp
              </a>
              <div className="font-sans text-sm tracking-widest opacity-80">
                <p>Baquedano 732, Iquique</p>
                <p className="mt-2">+56 9 5993 7980</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
