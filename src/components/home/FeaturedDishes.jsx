import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { dishes } from '../../data/dishes';
import { formatCurrency } from '../../utils/formatCurrency';

const FeaturedDishes = () => {
  const featuredDishes = dishes.slice(0, 4);

  return (
    <section className="bg-[#1A1A1A] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Platos Destacados
          </h2>
          <p className="mt-4 text-gray-400">
            Nuestros favoritos del mes, preparados con amor
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {featuredDishes.map((dish) => (
            <div
              key={dish.id}
              className="group overflow-hidden rounded-lg bg-[#111111] shadow-lg transition-transform hover:scale-105"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-black">
                  <Star className="h-3 w-3 fill-current" />
                  Popular
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-white">{dish.name}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-gray-400">
                  {dish.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-bold text-orange-500">
                    {formatCurrency(dish.price)}
                  </span>
                  <Link
                    to="/menu"
                    className="text-sm font-medium text-white transition-colors hover:text-orange-500"
                  >
                    Ver más →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/menu"
            className="inline-flex items-center justify-center rounded-full border-2 border-orange-500 px-8 py-3 font-semibold text-orange-500 transition-colors hover:bg-orange-500 hover:text-black focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-[#1A1A1A]"
          >
            Ver menú completo
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDishes;
