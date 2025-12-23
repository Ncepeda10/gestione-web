"use client";

import Link from 'next/link';

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-gestione-navy overflow-hidden">
      {/* Degradado sutil violeta/azul */}
      <div className="absolute inset-0 bg-gradient-to-br from-gestione-navy via-gestione-navy to-gestione-purple opacity-20"></div>

      {/* Patrón de fondo sutil (placeholder para imagen de redes) */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 border border-gestione-green rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border border-gestione-purple rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-40 left-1/4 w-20 h-20 border border-gestione-green rounded-full animate-pulse delay-2000"></div>
        <div className="absolute bottom-20 right-1/3 w-16 h-16 border border-gestione-purple rounded-full animate-pulse delay-3000"></div>
        {/* Líneas conectando los círculos */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <line x1="10" y1="20" x2="50" y2="40" stroke="var(--color-gestione-green)" strokeWidth="0.5" opacity="0.3" />
          <line x1="80" y1="30" x2="50" y2="40" stroke="var(--color-gestione-purple)" strokeWidth="0.5" opacity="0.3" />
          <line x1="25" y1="80" x2="50" y2="40" stroke="var(--color-gestione-green)" strokeWidth="0.5" opacity="0.3" />
          <line x1="65" y1="75" x2="50" y2="40" stroke="var(--color-gestione-purple)" strokeWidth="0.5" opacity="0.3" />
        </svg>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="max-w-6xl mx-auto text-center">
          {/* Título principal */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
            Orden, datos y resultados para{" "}
            <span className="text-gestione-green">PYMEs y Startups</span>
          </h1>

          {/* Subtítulo */}
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto font-archia leading-relaxed">
            Conectamos a dueños y emprendedores para convertir la intuición en decisiones informadas.
          </p>

          {/* Botón CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="#contacto"
              className="bg-gestione-green text-gestione-navy px-8 py-4 rounded-lg font-bold text-xl hover:bg-white hover:text-gestione-navy transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Reserva una auditoría gratuita
            </Link>
          </div>

          {/* Indicador de scroll */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
