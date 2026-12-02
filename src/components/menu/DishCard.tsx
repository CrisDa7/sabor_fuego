import { Heart, Plus, ArrowUpRight } from 'lucide-react';
import type { Dish } from '../../types/restaurant';
import { formatCurrency } from '../../utils/formatCurrency';

interface DishCardProps {
  dish: Dish;
  onViewDetails: (dish: Dish) => void;
  addToCart: (dish: Dish) => void;
  toggleFavorite: (dishId: number) => void;
  isFavorite: (dishId: number) => boolean;
}

export default function DishCard({
  dish,
  onViewDetails,
  addToCart,
  toggleFavorite,
  isFavorite,
}: DishCardProps) {
  const favorite = isFavorite(dish.id);

  return (
    <article className="sf-card group flex h-full flex-col">

      <div className="relative aspect-[5/4] overflow-hidden">

        <button
          type="button"
          onClick={() => onViewDetails(dish)}
          aria-label={`Ver detalles de ${dish.name}`}
          className="block h-full w-full cursor-pointer"
        >
          <img
            src={dish.image}
            alt={dish.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
          />

          <span className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </button>

        <button
          type="button"
          onClick={() => toggleFavorite(dish.id)}
          aria-label={favorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          aria-pressed={favorite}
          className="absolute right-4 top-4 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-white/15 bg-black/60 backdrop-blur-md transition-colors hover:bg-black"
        >
          <Heart
            size={20}
            className={favorite
              ? 'fill-[#f58a25] text-[#f58a25]'
              : 'text-white'}
          />
        </button>

      </div>

      <div className="flex flex-1 flex-col p-5">

        <button
          type="button"
          onClick={() => onViewDetails(dish)}
          className="flex cursor-pointer items-start justify-between gap-3 text-left"
        >
          <h3 className="text-lg font-bold text-white">
            {dish.name}
          </h3>

          <ArrowUpRight
            size={18}
            className="shrink-0 text-[#f58a25]"
          />
        </button>

        <p className="sf-description mt-3 line-clamp-2 text-sm">
          {dish.description}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">

          <span className="text-2xl font-bold text-[#f58a25]">
            {formatCurrency(dish.price)}
          </span>

          <button
            type="button"
            onClick={() => addToCart(dish)}
            aria-label={`Agregar ${dish.name} al carrito`}
            className="sf-button !px-4 text-sm"
          >
            <Plus size={17} />
            Agregar
          </button>

        </div>
      </div>
    </article>
  );
}
