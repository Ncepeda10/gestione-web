"use client";

import Link from 'next/link';

const PainPoints = () => {
  return (
    <section className="py-20 px-4 bg-gestione-navy">
      <div className="max-w-6xl mx-auto text-center">
        {/* Título principal */}
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-8 leading-tight">
          ¿Trabajas mucho en tu PYME o Startup, pero sientes que avanzas poco?
        </h2>

        {/* Texto descriptivo */}
        <div className="max-w-4xl mx-auto mb-12">
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-archia mb-6">
            Muchos dueños y fundadores pasan horas interminables en su negocio, pero los resultados no llegan.
            La raíz está en la falta de orden financiero: datos dispersos, procesos manuales ineficientes y
            decisiones basadas en intuición más que en información real.
          </p>

          <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-archia">
            Sin un sistema claro de gestión, es imposible escalar. Cada decisión se vuelve una apuesta,
            y el crecimiento se estanca. Es hora de cambiar eso.
          </p>
        </div>

        {/* Elementos visuales de dolor/problemas */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Datos Dispersos</h3>
            <p className="text-gray-300 text-sm">Información financiera en múltiples lugares sin conexión</p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">⏰</span>
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Tiempo Perdido</h3>
            <p className="text-gray-300 text-sm">Procesos manuales que consumen horas valiosas</p>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-6 border border-white/10">
            <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Decisiones a Ciegas</h3>
            <p className="text-gray-300 text-sm">Crecimiento basado en intuición, no en datos</p>
          </div>
        </div>

        {/* Botón CTA */}
        <div className="flex justify-center">
          <Link
            href="#contacto"
            className="border-2 border-gestione-green text-gestione-green px-8 py-4 rounded-lg font-bold text-xl hover:bg-gestione-green hover:text-gestione-navy transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Quiero una consultoría para ordenar mi negocio
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PainPoints;
