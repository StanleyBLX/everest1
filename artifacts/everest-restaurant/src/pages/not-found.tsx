import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { MountainSVG } from "@/components/Icons";

export default function NotFound() {
  return (
    <Layout>
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-brand-bg text-center">
        <MountainSVG className="w-48 h-48 text-brand-saffron opacity-50 mb-8" />
        <h1 className="font-display text-8xl text-brand-midnight mb-4">404</h1>
        <p className="font-serif text-2xl italic text-brand-charcoal mb-8">
          Parece que te has perdido en la montaña.
        </p>
        <Link 
          href="/" 
          className="bg-brand-midnight text-brand-cream font-sans font-bold uppercase tracking-widest px-8 py-4 border-2 border-brand-midnight shadow-editorial hover:shadow-none hover:translate-y-1 transition-all"
        >
          Volver al Inicio
        </Link>
      </div>
    </Layout>
  );
}
