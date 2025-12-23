import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BarChart3, Target, Lightbulb, CheckCircle } from 'lucide-react';

export default function Servicios() {
  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="bg-gestione-navy py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 font-gilroy">
            Soluciones a tu medida
          </h1>
          <p className="text-xl text-gray-300 font-archia leading-relaxed">
            Servicios especializados de gestión financiera externa para Startups y PYMEs que buscan crecimiento sostenible.
          </p>
        </div>
      </section>

      {/* Servicio 1 - Control de Gestión (Izquierda) */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-16 h-16 bg-gestione-green rounded-full flex items-center justify-center mb-6">
                <BarChart3 className="w-8 h-8 text-gestione-navy" />
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gestione-navy mb-6 font-gilroy">
                Control de Gestión
              </h2>
              <p className="text-lg text-gray-600 font-archia leading-relaxed mb-6">
                Implementamos sistemas completos de control financiero que te permiten tomar decisiones informadas y mantener el orden en tu negocio.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-gestione-green flex-shrink-0" />
                  <span className="text-gray-700 font-archia">Reportes mensuales detallados</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-gestione-green flex-shrink-0" />
                  <span className="text-gray-700 font-archia">KPIs y métricas clave de rendimiento</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-gestione-green flex-shrink-0" />
                  <span className="text-gray-700 font-archia">Análisis de flujo de caja proyectado</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-gestione-green flex-shrink-0" />
                  <span className="text-gray-700 font-archia">Presupuestos y control de gastos</span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gestione-green mb-2">95%</div>
                  <div className="text-sm text-gray-600 font-archia">Precisión en reportes</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gestione-purple mb-2">24/7</div>
                  <div className="text-sm text-gray-600 font-archia">Disponibilidad</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Servicio 2 - Dirección Financiera (Derecha) */}
      <section className="py-20 px-4 bg-gestione-navy">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 bg-white/5 backdrop-blur-sm rounded-lg p-8 border border-white/10">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gestione-green mb-2">$2M+</div>
                  <div className="text-sm text-gray-300 font-archia">Capital levantado</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gestione-purple mb-2">50+</div>
                  <div className="text-sm text-gray-300 font-archia">Empresas asesoradas</div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="w-16 h-16 bg-gestione-purple rounded-full flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6 font-gilroy">
                Dirección Financiera (CFO Externo)
              </h2>
              <p className="text-lg text-gray-300 font-archia leading-relaxed mb-6">
                Asumimos el rol de CFO en tu empresa, proporcionando liderazgo estratégico en todas las áreas financieras.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-gestione-green flex-shrink-0" />
                  <span className="text-gray-300 font-archia">Estrategia financiera integral</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-gestione-green flex-shrink-0" />
                  <span className="text-gray-300 font-archia">Relación con bancos e inversionistas</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-gestione-green flex-shrink-0" />
                  <span className="text-gray-300 font-archia">Levantamiento de capital y rondas de inversión</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-gestione-green flex-shrink-0" />
                  <span className="text-gray-300 font-archia">Optimización fiscal y financiera</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Servicio 3 - Consultoría Estratégica (Izquierda) */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-16 h-16 bg-gestione-green rounded-full flex items-center justify-center mb-6">
                <Lightbulb className="w-8 h-8 text-gestione-navy" />
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gestione-navy mb-6 font-gilroy">
                Consultoría Estratégica
              </h2>
              <p className="text-lg text-gray-600 font-archia leading-relaxed mb-6">
                Evaluamos y valorizamos proyectos de negocio, proporcionando insights estratégicos para maximizar el valor de tu empresa.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-gestione-green flex-shrink-0" />
                  <span className="text-gray-700 font-archia">Evaluación de proyectos y viabilidad</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-gestione-green flex-shrink-0" />
                  <span className="text-gray-700 font-archia">Valorización de empresas y activos</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-gestione-green flex-shrink-0" />
                  <span className="text-gray-700 font-archia">Análisis de mercado y competencia</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-gestione-green flex-shrink-0" />
                  <span className="text-gray-700 font-archia">Modelado financiero y proyecciones</span>
                </div>
              </div>
            </div>
            <div className="bg-gestione-navy rounded-lg p-8 text-white">
              <h3 className="text-xl font-bold mb-4 font-gilroy">¿Listo para escalar?</h3>
              <p className="text-gray-300 font-archia mb-6">
                Nuestros servicios se adaptan a cada etapa de crecimiento de tu empresa.
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Startups Early Stage</span>
                  <span className="text-gestione-green">✓</span>
                </div>
                <div className="flex justify-between">
                  <span>PYMEs en crecimiento</span>
                  <span className="text-gestione-green">✓</span>
                </div>
                <div className="flex justify-between">
                  <span>Empresas consolidadas</span>
                  <span className="text-gestione-green">✓</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
