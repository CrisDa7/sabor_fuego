import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

const PromoSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-orange-600 to-orange-500 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex-1">
            <div className="flex items-center justify-center gap-2 md:justify-start">
              <Sparkles className="h-6 w-6 text-black" />
              <span className="text-sm font-semibold uppercase tracking-wider text-black">
                Promoción especial
              </span>
            </div>
            <h2 className="mt-4 text-3xl font-bold text-black md:text-4xl">
              20% de descuento en tu primera orden
            </h2>
            <p className="mt-3 text-lg text-black/80">
              Usa el código PRIMERA20 al realizar tu pedido
            </p>
          </div>

          <Link
            to="/menu"
            className="inline-flex items-center justify-center rounded-full bg-black px-8 py-4 font-semibold text-white transition-colors hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 focus:ring-offset-orange-500"
          >
            Pedir ahora
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PromoSection;
