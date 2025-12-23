import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Calendar, Tag, ArrowRight } from 'lucide-react';

// Datos dummy de artículos
const articles = [
  {
    id: 1,
    title: "5 Errores Financieros que las Startups Cometen (y Cómo Evitarlos)",
    excerpt: "Descubre los errores más comunes en la gestión financiera de startups chilenas y estrategias probadas para mantener el flujo de caja saludable desde el día uno.",
    date: "2024-12-15",
    category: "Finanzas",
    readTime: "5 min",
    slug: "errores-financieros-startups"
  },
  {
    id: 2,
    title: "Cómo Preparar tu Startup para una Ronda de Inversión",
    excerpt: "Guía completa para estructurar tu empresa y preparar la documentación financiera que los inversionistas necesitan ver antes de comprometer su capital.",
    date: "2024-12-10",
    category: "Inversión",
    readTime: "8 min",
    slug: "preparar-startup-ronda-inversion"
  },
  {
    id: 3,
    title: "El Rol del CFO Externo en el Crecimiento de PYMEs",
    excerpt: "Por qué cada vez más empresas optan por contratar CFOs externos y cómo este modelo acelera el crecimiento sostenible sin los costos fijos tradicionales.",
    date: "2024-12-05",
    category: "Estrategia",
    readTime: "6 min",
    slug: "cfo-externo-pymes"
  },
  {
    id: 4,
    title: "Análisis de Flujo de Caja: La Métrica que Salva Empresas",
    excerpt: "Entendiendo el flujo de caja proyectado como herramienta predictiva para tomar decisiones estratégicas y evitar crisis financieras inesperadas.",
    date: "2024-11-28",
    category: "Finanzas",
    readTime: "4 min",
    slug: "analisis-flujo-caja"
  },
  {
    id: 5,
    title: "De la Idea al Modelo de Negocio Sostenible: Framework Práctico",
    excerpt: "Metodología paso a paso para validar ideas de negocio y construir modelos financieros viables que resistan el tiempo y la competencia.",
    date: "2024-11-20",
    category: "Emprendimiento",
    readTime: "7 min",
    slug: "idea-modelo-negocio-sostenible"
  },
  {
    id: 6,
    title: "Cómo Elegir el Mejor Software de Contabilidad para tu Startup",
    excerpt: "Comparativa detallada de las mejores herramientas de gestión financiera para startups, considerando escalabilidad, integración y costo-beneficio.",
    date: "2024-11-15",
    category: "Tecnología",
    readTime: "6 min",
    slug: "software-contabilidad-startup"
  }
];

export default function Blog() {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="bg-gestione-navy py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 font-gilroy">
            Blog Gestione
          </h1>
          <p className="text-xl text-gray-300 font-archia leading-relaxed">
            Insights, estrategias y consejos para emprendedores que buscan crecimiento sostenible.
          </p>
        </div>
      </section>

      {/* Grid de Artículos */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                {/* Header de la tarjeta */}
                <div className="p-6">
                  {/* Categoría y fecha */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4 text-gestione-green" />
                      <span className="text-sm font-semibold text-gestione-green font-archia">
                        {article.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span className="font-archia">
                        {new Date(article.date).toLocaleDateString('es-ES', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </span>
                    </div>
                  </div>

                  {/* Título */}
                  <h2 className="text-xl font-bold text-gestione-navy mb-3 font-gilroy leading-tight group-hover:text-gestione-green transition-colors">
                    {article.title}
                  </h2>

                  {/* Extracto */}
                  <p className="text-gray-600 font-archia leading-relaxed mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>

                  {/* Footer de la tarjeta */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 font-archia">
                      {article.readTime} de lectura
                    </span>
                    <Link
                      href={`/blog/${article.slug}`}
                      className="flex items-center gap-2 text-gestione-green hover:text-gestione-navy font-semibold font-archia transition-colors group-hover:translate-x-1 transform duration-200"
                    >
                      Leer más
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 px-4 bg-gestione-navy">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 font-gilroy">
            Mantente al día
          </h2>
          <p className="text-lg text-gray-300 font-archia mb-8">
            Recibe nuestros mejores insights directamente en tu email.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Tu email"
              className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-gestione-green font-archia"
            />
            <button className="bg-gestione-green text-gestione-navy px-6 py-3 rounded-lg font-bold hover:bg-white transition-all duration-300 font-archia">
              Suscribirse
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
