"use client";

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react'; // Iconos para menú móvil

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: 'Nosotros', href: '/nosotros' },
    { name: 'Servicios', href: '/servicios' },
    { name: 'Blog', href: '/blog' },
  ];

  return (
    <header className="w-full bg-gestione-navy sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* LOGO */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/">
              <div className="relative h-10 w-40">
                {/* Usamos el PNG que subiste */}
                <Image 
                  src="/images/logo-02.png" 
                  alt="Gestione Logo" 
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </Link>
          </div>

          {/* MENÚ DE ESCRITORIO */}
          <nav className="hidden md:flex space-x-8 items-center">
            {navigation.map((item) => (
              <Link 
                key={item.name} 
                href={item.href}
                className="text-white hover:text-gestione-green transition-colors duration-300 font-medium text-lg"
              >
                {item.name}
              </Link>
            ))}
            {/* Botón de Acción Principal */}
            <Link
              href="#contacto"
              className="bg-gestione-green text-gestione-navy px-6 py-2 rounded-full font-bold hover:bg-white transition-all duration-300 transform hover:scale-105"
            >
              Contacto
            </Link>
          </nav>

          {/* BOTÓN MENÚ MÓVIL */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-gestione-green focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* MENÚ MÓVIL (Desplegable) */}
      {isOpen && (
        <div className="md:hidden bg-gestione-navy border-t border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-gestione-green hover:bg-white/10"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
             <Link
                href="#contacto"
                className="block mt-4 mx-3 px-3 py-3 rounded-md text-center font-bold bg-gestione-green text-gestione-navy"
                onClick={() => setIsOpen(false)}
              >
                Contacto
              </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;