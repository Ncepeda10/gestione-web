"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Linkedin } from 'lucide-react';

const Founders = () => {
  return (
    <section className="py-20 px-4 bg-gestione-navy">
      <div className="max-w-6xl mx-auto">
        {/* Título */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white font-gilroy">
            Nuestros Fundadores
          </h2>
        </div>

        {/* Grid de Fundadores */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Carlos Inostroza */}
          <div className="text-center group">
            <div className="relative w-48 h-48 mx-auto mb-6">
              <Image
                src="/images/Carlos.avif"
                alt="Carlos Inostroza"
                fill
                className="rounded-full object-cover border-4 border-gestione-green group-hover:border-gestione-green/80 transition-all duration-300"
                priority
              />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2 font-gilroy">
              Carlos Inostroza
            </h3>
            <p className="text-gestione-green font-semibold mb-4 font-archia">
              Co-Fundador & Gerente General
            </p>
            <p className="text-gray-300 font-archia leading-relaxed mb-6">
              Ingeniero Comercial de la Universidad de Concepción. Cuenta con estudios de diplomado en Control de Gestión (Universidad de Santiago) y en Inteligencia de Negocios (Universidad Católica).
              <br /><br />
              Más de 8 años de experiencia en control de gestión y en el desarrollo de proyectos de innovación en organizaciones públicas y privadas. También es mentor en CIDERE Biobio.
            </p>
            <Link
              href="https://www.linkedin.com/in/cinostrozav/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-gestione-green hover:text-white transition-colors duration-300"
            >
              <Linkedin className="w-5 h-5" />
              <span className="font-archia">LinkedIn</span>
            </Link>
          </div>

          {/* Emilio Aguillón */}
          <div className="text-center group">
            <div className="relative w-48 h-48 mx-auto mb-6">
              <Image
                src="/images/Emilio.avif"
                alt="Emilio Aguillón"
                fill
                className="rounded-full object-cover border-4 border-gestione-purple group-hover:border-gestione-purple/80 transition-all duration-300"
                priority
              />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2 font-gilroy">
              Emilio Aguillón
            </h3>
            <p className="text-gestione-purple font-semibold mb-4 font-archia">
              Co-Fundador & Gerente de Finanzas
            </p>
            <p className="text-gray-300 font-archia leading-relaxed mb-6">
              Ingeniero Comercial de la Universidad de Concepción. Magíster en Políticas Públicas (Universidad Católica). Más de 7 años de experiencia en docencia en finanzas, economía y control de gestión.
              <br /><br />
              Ha sido asesor de empresas y de importantes organizaciones públicas y privadas.
            </p>
            <Link
              href="https://www.linkedin.com/in/emilioaguillon/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-gestione-purple hover:text-white transition-colors duration-300"
            >
              <Linkedin className="w-5 h-5" />
              <span className="font-archia">LinkedIn</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Founders;
