import type { Dish } from '../../types/restaurant';

interface DishModalProps {
  dish: Dish | null;
  isOpen: boolean;
  onClose: () => void;
  addToCart: (dish: Dish) => void;
  toggleFavorite: (dishId: number) => void;
  isFavorite: (dishId: number) => boolean;
}

import { X, Heart, Plus } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';

const DishModal = ({ dish, isOpen, onClose, addToCart, toggleFavorite, isFavorite }: DishModalProps) => {

  if (!isOpen || !dish) return null;

  const handleAddToCart = () => {
    addToCart(dish);
    onClose();
  };

  const handleToggleFavorite = () => {
    toggleFavorite(dish.id);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
    >
      <div className="relative max-w-2xl w-full overflow-hidden rounded-lg bg-[#1A1A1A] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black focus:outline-none focus:ring-2 focus:ring-orange-500"
          aria-label="Cerrar modal"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="relative aspect-video overflow-hidden">
          <img
            src={dish.image}
            alt={dish.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2
                id="dish-modal-title"
                className="text-2xl font-bold text-white"
              >
                {dish.name}
              </h2>
              <p className="mt-2 text-3xl font-bold text-orange-500">
                {formatCurrency(dish.price)}
              </p>
            </div>
            <button
              type="button"
              onClick={handleToggleFavorite}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#111111] text-white transition-colors hover:bg-[#252525] focus:outline-none focus:ring-2 focus:ring-orange-500"
              aria-label={isFavorite(dish.id) ? 'Quitar de favoritos' : 'Agregar a favoritos'}
              aria-pressed={isFavorite(dish.id)}
            >
              <Heart
                className={`h-6 w-6 ${isFavorite(dish.id) ? 'fill-orange-500 text-orange-500' : ''}`}
              />
            </button>
          </div>

          <p className="mt-4 text-gray-300">{dish.description}</p>

          <div className="mt-6 flex gap-4">
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-3 font-semibold text-black transition-colors hover:bg-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <Plus className="h-5 w-5" />
              Agregar al carrito
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border-2 border-gray-600 px-6 py-3 font-semibold text-white transition-colors hover:border-white focus:outline-none focus:ring-2 focus:ring-white"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DishModal;
