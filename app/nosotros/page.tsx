import Header from "@/components/Header";
import Founders from "@/components/Founders";
import Footer from "@/components/Footer";
import { Eye, Award, Heart } from 'lucide-react';

export default function Nosotros() {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="bg-gestione-navy py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 font-gilroy">
            Sobre Gestione
          </h1>
          <p className="text-xl text-gray-300 font-archia leading-relaxed">
            Conectamos el mundo empresarial con el expertise financiero para transformar intuición en decisiones estratégicas.
          </p>
        </div>
      </section>

      {/* Nuestra Historia */}
      <section className="py-20 px-4 bg-gestione-navy">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-8 text-center font-gilroy">
            Nuestra Historia
          </h2>
          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-8 border border-white/10">
            <p className="text-lg text-gray-300 font-archia leading-relaxed mb-6">
              Gestione nació de la necesidad urgente de cerrar la brecha financiera en el ecosistema de Startups y PYMEs chilenas. Como emprendedores experimentados, vimos cómo muchas empresas con modelos de negocio sólidos fracasaban por falta de orden financiero y decisiones basadas en datos.
            </p>
            <p className="text-lg text-gray-300 font-archia leading-relaxed">
              Desde nuestros inicios en 2020, hemos acompañado a más de 50 empresas en su crecimiento sostenible, implementando sistemas de control de gestión, levantando capital y desarrollando estrategias financieras que convierten la intuición emprendedora en resultados medibles.
            </p>
          </div>
        </div>
      </section>

      {/* Nuestros Valores */}
      <section className="py-20 px-4 bg-gestione-navy">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-16 text-center font-gilroy">
            Nuestros Valores
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Transparencia */}
            <div className="text-center group">
              <div className="w-20 h-20 bg-gestione-green rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Eye className="w-10 h-10 text-gestione-navy" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 font-gilroy">Transparencia</h3>
              <p className="text-gray-300 font-archia leading-relaxed">
                Creemos en la comunicación abierta y honesta. Nuestros clientes siempre conocen la realidad financiera de su negocio, sin sorpresas ni datos ocultos.
              </p>
            </div>

            {/* Excelencia */}
            <div className="text-center group">
              <div className="w-20 h-20 bg-gestione-purple rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Award className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 font-gilroy">Excelencia</h3>
              <p className="text-gray-300 font-archia leading-relaxed">
                Nos comprometemos con los más altos estándares profesionales. Cada entrega, cada reporte, cada recomendación cumple con criterios de calidad excepcional.
              </p>
            </div>

            {/* Cercanía */}
            <div className="text-center group">
              <div className="w-20 h-20 bg-gestione-green rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Heart className="w-10 h-10 text-gestione-navy" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 font-gilroy">Cercanía</h3>
              <p className="text-gray-300 font-archia leading-relaxed">
                Entendemos que cada empresa es única. Construimos relaciones de confianza basadas en el acompañamiento cercano y personalizado.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Founders />
      <Footer />
    </main>
  );
}
