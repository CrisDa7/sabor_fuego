import { useEffect, useRef } from 'react';
import { X, Heart, ShoppingBag } from 'lucide-react';
import type { Dish } from '../../types/restaurant';
import { categories } from '../../data/dishes';
import { formatCurrency } from '../../utils/formatCurrency';

interface DishModalProps {
  dish: Dish | null;
  isOpen: boolean;
  onClose: () => void;
  addToCart: (dish: Dish) => void;
  toggleFavorite: (dishId: number) => void;
  isFavorite: (dishId: number) => boolean;
}

export default function DishModal({
  dish,
  isOpen,
  onClose,
  addToCart,
  toggleFavorite,
  isFavorite,
}: DishModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog || !isOpen || !dish) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, dish]);

  if (!isOpen || !dish) return null;

  const favorite = isFavorite(dish.id);

  const category = categories.find(
    (item) => item.id === dish.category
  );

  return (
    <dialog
      ref={dialogRef}
      className="sf-product-dialog"
      aria-labelledby="dish-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative grid md:grid-cols-2">

        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalles"
          className="absolute right-4 top-4 z-10 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-white/15 bg-black/70 text-white backdrop-blur-md hover:bg-black"
        >
          <X size={22} />
        </button>

        <div className="relative min-h-[240px] overflow-hidden md:min-h-[460px]">
          <img
            src={dish.image}
            alt={dish.name}
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"
          />
        </div>

        <div className="flex flex-col justify-center p-7 md:p-10">

          <span className="sf-eyebrow">
            {category?.name ?? 'Nuestra carta'}
          </span>

          <h2
            id="dish-modal-title"
            className="mt-4 text-3xl font-extrabold leading-tight text-white md:text-4xl"
          >
            {dish.name}
          </h2>

          <p className="sf-description mt-5">
            {dish.description}
          </p>

          <div className="my-7 h-px bg-white/10" />

          <span className="text-sm text-neutral-400">
            Precio por unidad
          </span>

          <p className="mt-2 text-4xl font-extrabold text-[#f58a25]">
            {formatCurrency(dish.price)}
          </p>

          <div className="mt-8 flex gap-3">

            <button
              type="button"
              onClick={() => {
                addToCart(dish);
                onClose();
              }}
              className="sf-button flex-1"
            >
              <ShoppingBag size={19} />
              Agregar al carrito
            </button>

            <button
              type="button"
              onClick={() => toggleFavorite(dish.id)}
              aria-label={favorite
                ? 'Quitar de favoritos'
                : 'Agregar a favoritos'}
              aria-pressed={favorite}
              className="sf-button sf-button-outline !px-4"
            >
              <Heart
                size={22}
                className={favorite
                  ? 'fill-[#f58a25] text-[#f58a25]'
                  : ''}
              />
            </button>

          </div>

          <button
            type="button"
            onClick={onClose}
            className="mt-5 cursor-pointer text-center text-sm text-neutral-400 hover:text-white"
          >
            Continuar explorando
          </button>

        </div>
      </div>
    </dialog>
  );
}
