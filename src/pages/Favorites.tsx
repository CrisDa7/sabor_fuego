import type { Dish } from '../types/restaurant';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { useRestaurant } from '../hooks/useRestaurant';
import { dishes } from '../data/dishes';
import { formatCurrency } from '../utils/formatCurrency';

const Favorites = () => {
  const { favorites, toggleFavorite, addToCart } = useRestaurant();

  const favoriteDishes = dishes.filter((dish) => favorites.includes(dish.id));

  const isFavorite = (dishId: number) => favorites.includes(dishId);

  const handleAddToCart = (dish: Dish) => {
    addToCart(dish);
  };

  const handleToggleFavorite = (dishId: number) => {
    toggleFavorite(dishId);
  };

  if (favoriteDishes.length === 0) {
    return (
      <div className="min-h-screen bg-[#111111] pt-20">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
            <Heart className="h-24 w-24 text-gray-600" />
            <h2 className="mt-4 text-2xl font-bold text-white">
              No tienes favoritos aún
            </h2>
            <p className="mt-2 text-gray-400">
              Guarda tus platos preferidos para encontrarlos fácilmente
            </p>
            <Link
              to="/menu"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-orange-500 px-8 py-3 font-semibold text-black transition-colors hover:bg-orange-400"
            >
              Explorar menú
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#111111] pt-20">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white md:text-4xl">
            Mis Favoritos
          </h1>
          <p className="mt-2 text-gray-400">
            {favoriteDishes.length} {favoriteDishes.length === 1 ? 'plato' : 'platos'} guardados
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favoriteDishes.map((dish) => (
            <article
              key={dish.id}
              className="group overflow-hidden rounded-lg bg-[#1A1A1A] shadow-lg transition-transform hover:scale-105"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <button
                  type="button"
                  onClick={() => handleToggleFavorite(dish.id)}
                  className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 p-2 text-white transition-colors hover:bg-black focus:outline-none focus:ring-2 focus:ring-orange-500"
                  aria-label="Quitar de favoritos"
                  aria-pressed={isFavorite(dish.id)}
                >
                  <Heart
                    className={`h-5 w-5 ${isFavorite(dish.id) ? 'fill-orange-500 text-orange-500' : ''}`}
                  />
                </button>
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
                  <button
                    type="button"
                    onClick={() => handleAddToCart(dish)}
                    className="flex items-center gap-2 rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Agregar
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Favorites;
