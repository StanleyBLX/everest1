import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { MountainSVG, WavyDivider } from "@/components/Icons";

export default function About() {
  return (
    <Layout>
      <section className="bg-brand-midnight text-brand-cream border-b-2 border-brand-midnight pt-24 pb-32 px-4 relative overflow-hidden">
        <div className="absolute -right-20 top-10 opacity-10">
          <MountainSVG className="w-[800px] h-[800px]" />
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-[clamp(6rem,15vw,15rem)] leading-none text-brand-saffron mb-8"
          >
            EVEREST_
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="font-serif text-3xl italic text-brand-cream/80 max-w-2xl mx-auto"
          >
            Nacidos en las montañas, establecidos en el desierto.
          </motion.p>
        </div>
      </section>

      <section className="bg-brand-bg py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg md:prose-2xl prose-p:font-body prose-p:text-brand-charcoal prose-p:leading-relaxed mx-auto">
            <p className="text-3xl md:text-4xl leading-tight text-brand-midnight font-bold mb-12">
              <span className="text-7xl font-display text-brand-chili float-left mr-4 mt-2 leading-[0.8]">L</span>
              a historia de Everest no es solo sobre comida; es sobre el hogar. Cuando Vishnu llegó a Iquique, trajo consigo una maleta llena de recuerdos y una caja llena de especias.
            </p>
            
            <p>
              En el norte de Chile, los sabores vibrantes de la India eran un mito. Los restaurantes "internacionales" diluían las recetas, temiendo que el paladar local no estuviera listo para el verdadero impacto de un buen garam masala o el calor abrasador de un vindaloo.
            </p>

            <blockquote className="my-16 pl-8 border-l-8 border-brand-saffron italic font-serif text-3xl text-brand-midnight">
              "En Iquique, encontrar picante real era casi imposible. Nosotros decidimos cambiar eso, un plato a la vez."
            </blockquote>

            <p>
              Empezamos pequeños, cocinando para amigos que extrañaban los sabores de casa. El boca a boca hizo lo suyo. Pronto, no solo los expatriados buscaban nuestra comida, sino también los iquiqueños aventureros que querían experimentar algo genuino.
            </p>

            <p>
              Hoy, Everest_ es un pedazo de India en Baquedano. No hacemos concesiones. Si un plato debe ser picante, será picante. Si el naan debe hornearse en tandoor, tenemos el tandoor ardiendo a 400 grados todos los días. 
            </p>
          </div>
        </div>
      </section>

      <section className="bg-brand-saffron py-24 border-t-2 border-brand-midnight">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-6xl md:text-8xl text-brand-midnight mb-16">LO QUE NOS MUEVE</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "AUTENTICIDAD", desc: "Cero adaptaciones. Nuestras recetas son las mismas que se cocinan en los hogares de Delhi y Mumbai." },
              { title: "HOSPITALIDAD", desc: "En India, el huésped es Dios. En Everest_, te tratamos con el mismo nivel de reverencia y calor." },
              { title: "ESPECIAS REALES", desc: "Importamos nuestras especias y mezclamos nuestros propios masalas para garantizar frescura y potencia." }
            ].map((val, i) => (
              <div key={i} className="bg-brand-cream border-2 border-brand-midnight p-12 shadow-editorial text-left">
                <div className="font-display text-7xl text-brand-saffron opacity-50 mb-6">0{i+1}</div>
                <h3 className="font-display text-4xl text-brand-midnight mb-4">{val.title}</h3>
                <WavyDivider className="w-16 h-2 text-brand-chili mb-6" />
                <p className="font-body text-lg text-brand-charcoal">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
