import { Clock, ChefHat, Heart, Truck } from 'lucide-react';

const benefits = [
  {
    icon: Clock,
    title: 'Entrega Rápida',
    description: 'Tu pedido arrives caliente en menos de 45 minutos'
  },
  {
    icon: ChefHat,
    title: 'Chefs Profesionales',
    description: 'Equipo culinario con más de 15 años de experiencia'
  },
  {
    icon: Heart,
    title: 'Ingredientes Frescos',
    description: 'Productos locales de la más alta calidad'
  },
  {
    icon: Truck,
    title: 'Envío Gratis',
    description: 'En pedidos superiores a $30'
  }
];

const Benefits = () => {
  return (
    <section className="bg-[#111111] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            ¿Por qué elegirnos?
          </h2>
          <p className="mt-4 text-gray-400">
            La mejor experiencia gastronómica garantizada
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-500/10">
                  <Icon className="h-8 w-8 text-orange-500" />
                </div>
                <h3 className="mt-4 font-semibold text-white">{benefit.title}</h3>
                <p className="mt-2 text-sm text-gray-400">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
