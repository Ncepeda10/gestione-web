"use client";

import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer>
      {/* Banda Superior - CTA */}
      <div className="bg-gradient-to-r from-gestione-green to-gestione-purple py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gestione-navy mb-4 font-gilroy">
            ¡Reserva una evaluación gratis!
          </h2>
          <p className="text-lg md:text-xl text-gestione-navy/80 mb-8 font-archia">
            Agenda tu sesión de 30 minutos para conocer tu negocio y ver cómo podemos ayudarte.
          </p>
          <Link
            href="#contacto"
            className="inline-block bg-white text-gestione-navy px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Reservar ahora
          </Link>
        </div>
      </div>

      {/* Sección Inferior - Datos */}
      <div className="bg-gray-900 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Columna 1 - Logo y Contacto */}
            <div>
              <div className="relative h-12 w-40 mb-6">
                <Image
                  src="/images/logo-02.png"
                  alt="Gestione Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="space-y-2 text-gray-300 font-archia">
                <p>
                  <span className="font-semibold text-white">Email:</span>{" "}
                  <a href="mailto:contacto@gestione.cl" className="hover:text-gestione-green transition-colors">
                    contacto@gestione.cl
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-white">Teléfono:</span>{" "}
                  <a href="tel:+56912345678" className="hover:text-gestione-green transition-colors">
                    +56 9 1234 5678
                  </a>
                </p>
              </div>
            </div>

            {/* Columna 2 - Partners */}
            <div>
              <h3 className="text-xl font-bold text-white mb-6 font-gilroy">Partners</h3>
              <div className="space-y-3">
                <div className="bg-gray-800 rounded-lg p-3 text-center">
                  <span className="text-gray-300 font-archia">Cumbres</span>
                </div>
                <div className="bg-gray-800 rounded-lg p-3 text-center">
                  <span className="text-gray-300 font-archia">Alianza</span>
                </div>
                <div className="bg-gray-800 rounded-lg p-3 text-center">
                  <span className="text-gray-300 font-archia">Biofert</span>
                </div>
              </div>
            </div>

            {/* Columna 3 - Links Rápidos */}
            <div>
              <h3 className="text-xl font-bold text-white mb-6 font-gilroy">Links Rápidos</h3>
              <div className="space-y-3">
                <Link href="/" className="block text-gray-300 hover:text-gestione-green transition-colors font-archia">
                  Inicio
                </Link>
                <Link href="/nosotros" className="block text-gray-300 hover:text-gestione-green transition-colors font-archia">
                  Nosotros
                </Link>
                <Link href="/servicios" className="block text-gray-300 hover:text-gestione-green transition-colors font-archia">
                  Servicios
                </Link>
                <Link href="/contacto" className="block text-gray-300 hover:text-gestione-green transition-colors font-archia">
                  Contacto
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Barra de Copyright */}
      <div className="bg-black py-6 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400 font-archia">
            © 2024 Gestione. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
