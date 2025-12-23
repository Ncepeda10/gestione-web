"use client";

import { Search, FileText, TrendingUp } from 'lucide-react';

const ValueProp = () => {
  return (
    <section className="py-20 px-4 bg-gestione-navy">
      {/* Bloque Superior */}
      <div className="max-w-6xl mx-auto mb-20">
        <div className="text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-8 font-gilroy">
            ¿Cómo te podemos ayudar?
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed font-archia">
            A través de asesorías personalizadas y servicios de gestión financiera externa, te ayudamos a ordenar tus números, entender tu negocio y tomar decisiones estratégicas para crecer de forma sostenible.
          </p>
        </div>
      </div>

      {/* Bloque Inferior - Pasos */}
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white font-gilroy">
            Te acompañamos paso a paso
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Paso 1 */}
          <div className="text-center group">
            <div className="w-20 h-20 bg-gestione-green rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <Search className="w-10 h-10 text-gestione-navy" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4 font-gilroy">1. Diagnóstico Inicial</h3>
            <p className="text-gray-300 font-archia leading-relaxed">
              Evaluamos la situación actual de tu negocio.
            </p>
          </div>

          {/* Paso 2 */}
          <div className="text-center group">
            <div className="w-20 h-20 bg-gestione-purple rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <FileText className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4 font-gilroy">2. Plan de Acción</h3>
            <p className="text-gray-300 font-archia leading-relaxed">
              Diseñamos una hoja de ruta a tu medida.
            </p>
          </div>

          {/* Paso 3 */}
          <div className="text-center group">
            <div className="w-20 h-20 bg-gestione-green rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
              <TrendingUp className="w-10 h-10 text-gestione-navy" />
            </div>
            <h3 className="text-xl font-bold text-white mb-4 font-gilroy">3. Implementación y Seguimiento</h3>
            <p className="text-gray-300 font-archia leading-relaxed">
              Te acompañamos en la ejecución para asegurar resultados.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ValueProp;
