import type { MouseEvent } from 'react';
import type { Dish } from '../../types/restaurant';

interface DishCardProps {
  dish: Dish;
  onViewDetails: (dish: Dish) => void;
  addToCart: (dish: Dish) => void;
  toggleFavorite: (dishId: number) => void;
  isFavorite: (dishId: number) => boolean;
}

import { Heart, Plus } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';

const DishCard = ({ dish, onViewDetails, addToCart, toggleFavorite, isFavorite }: DishCardProps) => {
  const handleAddToCart = () => {
    addToCart(dish);
  };

  const handleToggleFavorite = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    toggleFavorite(dish.id);
  };

  return (
    <article className="group overflow-hidden rounded-lg bg-[#1A1A1A] shadow-lg transition-transform hover:scale-105">
      <div className="relative aspect-[4/3] overflow-hidden cursor-pointer" onClick={() => onViewDetails(dish)}>
        <img
          src={dish.image}
          alt={dish.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <button
          type="button"
          onClick={handleToggleFavorite}
          className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 p-2 text-white transition-colors hover:bg-black focus:outline-none focus:ring-2 focus:ring-orange-500"
          aria-label={isFavorite(dish.id) ? 'Quitar de favoritos' : 'Agregar a favoritos'}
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
            onClick={handleAddToCart}
            className="flex items-center gap-2 rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <Plus className="h-4 w-4" />
            Agregar
          </button>
        </div>
      </div>
    </article>
  );
};

export default DishCard;
