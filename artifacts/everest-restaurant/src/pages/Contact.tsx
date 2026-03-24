import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Layout } from "@/components/layout/Layout";
import { MapPinSVG } from "@/components/Icons";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactSchema = z.object({
  name: z.string().min(2, "El nombre es requerido"),
  phone: z.string().min(8, "Teléfono válido requerido"),
  date: z.string().min(1, "Fecha requerida"),
  guests: z.string().min(1, "Número de personas"),
  message: z.string().optional()
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "",
      date: "",
      guests: "2",
      message: ""
    }
  });

  const onSubmit = (data: ContactFormValues) => {
    setIsSubmitting(true);
    
    // Construct WhatsApp message
    const text = `Hola Everest! Me gustaría consultar por una reserva:%0A%0A*Nombre:* ${data.name}%0A*Teléfono:* ${data.phone}%0A*Fecha/Hora:* ${data.date}%0A*Personas:* ${data.guests}%0A*Mensaje:* ${data.message || 'Sin mensaje adicional'}`;
    
    const whatsappUrl = `https://wa.me/56959937980?text=${text}`;
    
    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
      setIsSubmitting(false);
      form.reset();
    }, 500);
  };

  return (
    <Layout>
      <div className="flex-1 flex flex-col md:flex-row min-h-screen">
        
        {/* Left Column: Info */}
        <div className="w-full md:w-5/12 bg-brand-midnight text-brand-cream p-12 md:p-24 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-spice-pattern opacity-10" />
          
          <div className="relative z-10">
            <MapPinSVG className="w-24 h-24 text-brand-saffron mb-10" />
            
            <h1 className="font-display text-6xl md:text-8xl mb-12">ESTAMOS<br/>AQUÍ.</h1>
            
            <div className="space-y-10 font-sans tracking-widest text-sm uppercase">
              
              <div>
                <h3 className="text-brand-chili font-bold mb-2">Dirección</h3>
                <p className="text-lg font-medium text-white normal-case">Baquedano 732<br/>Iquique, Tarapacá, Chile</p>
              </div>

              <div>
                <h3 className="text-brand-chili font-bold mb-2">Horario</h3>
                <table className="w-full text-left text-base normal-case text-brand-cream/80">
                  <tbody>
                    <tr className="border-b border-brand-charcoal">
                      <td className="py-2">Lunes - Domingo</td>
                      <td className="py-2 text-right">12:30 - 22:00</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div>
                <h3 className="text-brand-chili font-bold mb-2">Contacto Directo</h3>
                <p className="text-lg font-medium text-white normal-case mb-4">+56 9 5993 7980</p>
                <a 
                  href="https://wa.me/56959937980" 
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center bg-[#25D366] text-white px-6 py-3 font-bold hover:bg-[#20bd5a] transition-colors"
                >
                  Abrir WhatsApp
                </a>
              </div>

              <div className="pt-8 border-t-2 border-brand-charcoal">
                <a href="https://menu.fu.do" target="_blank" rel="noreferrer" className="text-brand-saffron hover:text-white transition-colors flex items-center gap-2">
                  Ver Menú Online (Pedidos) <span className="text-xl">→</span>
                </a>
              </div>

            </div>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="w-full md:w-7/12 bg-brand-bg p-12 md:p-24 flex flex-col justify-center">
          <div className="max-w-xl w-full mx-auto">
            <h2 className="font-display text-5xl md:text-7xl text-brand-midnight mb-4">RESERVAR MESA</h2>
            <p className="font-body text-xl text-brand-charcoal mb-10">
              Déjanos tus datos y confirmaremos tu reserva vía WhatsApp en menos de 1 hora.
            </p>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-sans font-bold tracking-widest uppercase text-xs text-brand-midnight">Nombre Completo</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          className="bg-white border-2 border-brand-midnight p-4 h-auto rounded-none font-body text-lg focus-visible:ring-brand-saffron focus-visible:ring-offset-0 focus-visible:border-brand-saffron shadow-[4px_4px_0_hsl(var(--color-brand-midnight))] transition-shadow focus:shadow-[2px_2px_0_hsl(var(--color-brand-midnight))]" 
                          placeholder="Tu nombre"
                        />
                      </FormControl>
                      <FormMessage className="text-brand-chili font-sans text-xs" />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-sans font-bold tracking-widest uppercase text-xs text-brand-midnight">WhatsApp / Teléfono</FormLabel>
                        <FormControl>
                          <Input 
                            {...field} 
                            type="tel"
                            className="bg-white border-2 border-brand-midnight p-4 h-auto rounded-none font-body text-lg focus-visible:ring-brand-saffron focus-visible:ring-offset-0 focus-visible:border-brand-saffron shadow-[4px_4px_0_hsl(var(--color-brand-midnight))]" 
                            placeholder="+56 9..."
                          />
                        </FormControl>
                        <FormMessage className="text-brand-chili font-sans text-xs" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="guests"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="font-sans font-bold tracking-widest uppercase text-xs text-brand-midnight">Personas</FormLabel>
                        <FormControl>
                          <select 
                            {...field} 
                            className="flex w-full bg-white border-2 border-brand-midnight p-4 h-[60px] rounded-none font-body text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-saffron focus-visible:border-brand-saffron shadow-[4px_4px_0_hsl(var(--color-brand-midnight))]"
                          >
                            {[1,2,3,4,5,6,7,8,"9+"].map(n => (
                              <option key={n} value={n}>{n} personas</option>
                            ))}
                          </select>
                        </FormControl>
                        <FormMessage className="text-brand-chili font-sans text-xs" />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-sans font-bold tracking-widest uppercase text-xs text-brand-midnight">Fecha y Hora Deseada</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          type="datetime-local"
                          className="bg-white border-2 border-brand-midnight p-4 h-auto rounded-none font-body text-lg focus-visible:ring-brand-saffron focus-visible:ring-offset-0 focus-visible:border-brand-saffron shadow-[4px_4px_0_hsl(var(--color-brand-midnight))]" 
                        />
                      </FormControl>
                      <FormMessage className="text-brand-chili font-sans text-xs" />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-sans font-bold tracking-widest uppercase text-xs text-brand-midnight">Mensaje Adicional (Opcional)</FormLabel>
                      <FormControl>
                        <Textarea 
                          {...field} 
                          className="bg-white border-2 border-brand-midnight p-4 rounded-none font-body text-lg min-h-[120px] focus-visible:ring-brand-saffron focus-visible:ring-offset-0 focus-visible:border-brand-saffron shadow-[4px_4px_0_hsl(var(--color-brand-midnight))]" 
                          placeholder="Alergias, celebraciones, pedidos especiales..."
                        />
                      </FormControl>
                      <FormMessage className="text-brand-chili font-sans text-xs" />
                    </FormItem>
                  )}
                />

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-brand-saffron text-brand-midnight font-display text-3xl py-4 border-2 border-brand-midnight shadow-editorial hover:shadow-none hover:translate-y-1 transition-all flex items-center justify-center gap-4 disabled:opacity-70 disabled:hover:transform-none disabled:hover:shadow-editorial"
                >
                  {isSubmitting ? "Enviando..." : "ENVIAR A WHATSAPP"}
                </button>

              </form>
            </Form>
          </div>
        </div>

      </div>
    </Layout>
  );
}
