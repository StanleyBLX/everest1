import { Link } from "wouter";
import { EverestLogo, WavyDivider } from "@/components/Icons";

export function Footer() {
  return (
    <footer className="bg-brand-midnight text-brand-cream pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Logo & Intro */}
          <div className="md:col-span-4 lg:col-span-5 flex flex-col gap-6">
            <EverestLogo className="text-6xl text-brand-saffron" />
            <p className="font-body text-lg text-brand-cream/80 max-w-sm text-balance">
              La auténtica cocina de la India en el corazón del norte de Chile. Traemos los sabores reales, sin compromisos.
            </p>
          </div>

          {/* Nav Links */}
          <div className="md:col-span-3 lg:col-span-3">
            <h4 className="font-sans uppercase tracking-[0.2em] text-sm font-bold text-brand-saffron mb-6">Explorar</h4>
            <ul className="flex flex-col gap-4 font-serif text-lg">
              <li><Link href="/" className="hover:text-white transition-colors">Inicio</Link></li>
              <li><Link href="/menu" className="hover:text-white transition-colors">Nuestro Menú</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">La Historia</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Visítanos</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-5 lg:col-span-4">
            <h4 className="font-sans uppercase tracking-[0.2em] text-sm font-bold text-brand-saffron mb-6">Contacto</h4>
            <div className="flex flex-col gap-4 font-sans text-sm tracking-wide text-brand-cream/90">
              <p className="flex flex-col gap-1">
                <span className="opacity-60 text-xs">DIRECCIÓN</span>
                <span className="text-base font-medium">Baquedano 732, Iquique<br/>Tarapacá, Chile</span>
              </p>
              <p className="flex flex-col gap-1 mt-2">
                <span className="opacity-60 text-xs">HORARIO</span>
                <span className="text-base font-medium">Lunes a Domingo<br/>12:30 - 22:00</span>
              </p>
              <p className="flex flex-col gap-1 mt-2">
                <span className="opacity-60 text-xs">WHATSAPP / RESERVAS</span>
                <a href="https://wa.me/56959937980" className="text-base font-medium text-brand-saffron hover:underline">
                  +56 9 5993 7980
                </a>
              </p>
            </div>
          </div>

        </div>

        <WavyDivider className="w-full h-8 text-brand-charcoal my-12" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 font-sans text-xs tracking-widest text-brand-cream/50 uppercase">
          <p>© {new Date().getFullYear()} Everest_ Restaurant. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-brand-saffron transition-colors">Instagram</a>
            <a href="#" className="hover:text-brand-saffron transition-colors">Facebook</a>
            <a href="https://menu.fu.do" target="_blank" rel="noreferrer" className="hover:text-brand-saffron transition-colors">Menú Online</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
