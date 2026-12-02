import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { dishes } from '../../data/dishes';
import { formatCurrency } from '../../utils/formatCurrency';

const FeaturedDishes = () => {
  const featuredDishes = dishes.slice(0, 4);

  return (
    <section className="sf-section">
      <div className="sf-container">
        <header className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="sf-eyebrow">
              Directo de nuestra cocina
            </span>

            <h2 className="sf-heading mt-4">
              Sabores que <span className="text-[#f58a25]">enamoran.</span>
            </h2>

            <p className="sf-description mt-4 max-w-xl">
              Descubre nuestra selección de platos artesanales,
              preparados con pasión y los mejores ingredientes.
            </p>
          </div>

          <Link to="/menu" className="sf-button sf-button-outline self-start">
            Explorar menú
            <ArrowRight size={18} />
          </Link>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {featuredDishes.map((dish) => (
            <article key={dish.id} className="sf-card group flex flex-col">
              <div className="relative aspect-[5/4] overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <span className="sf-eyebrow">
                  Selección de la casa
                </span>

                <h3 className="mt-3 text-xl font-bold text-white">
                  {dish.name}
                </h3>

                <p className="sf-description mt-3 line-clamp-2 text-sm">
                  {dish.description}
                </p>

                <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                  <span className="text-2xl font-bold text-[#f58a25]">
                    {formatCurrency(dish.price)}
                  </span>

                  <Link
                    to="/menu"
                    aria-label={`Ver ${dish.name} en el menú`}
                    className="sf-button sf-button-outline !p-3"
                  >
                    <ArrowUpRight size={20} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedDishes;
