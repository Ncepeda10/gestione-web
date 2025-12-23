"use client";

import { Users, BarChart } from 'lucide-react';

const ServicesList = () => {
  return (
    <section className="py-20 px-4 bg-gestione-navy">
      <div className="max-w-6xl mx-auto">
        {/* Título */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white font-gilroy">
            Nuestros servicios
          </h2>
        </div>

        {/* Grid de Servicios */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Servicio 1 - Mentoría Personalizada */}
          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-8 border border-gestione-green/30 hover:border-gestione-green/60 transition-all duration-300 group">
            <div className="w-16 h-16 bg-gestione-green rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <Users className="w-8 h-8 text-gestione-navy" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 font-gilroy">
              Mentoría Personalizada
            </h3>
            <p className="text-gray-300 font-archia leading-relaxed">
              Sesiones 1 a 1 para dueños y fundadores que necesitan guía estratégica para ordenar y escalar su empresa.
            </p>
          </div>

          {/* Servicio 2 - Gerencia Externa */}
          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-8 border border-gestione-purple/30 hover:border-gestione-purple/60 transition-all duration-300 group">
            <div className="w-16 h-16 bg-gestione-purple rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <BarChart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 font-gilroy">
              Gerencia Externa
            </h3>
            <p className="text-gray-300 font-archia leading-relaxed">
              Asumimos el rol de gerente financiero y comercial en tu empresa, implementando procesos y liderando el crecimiento.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesList;
