import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';

import type { Dish } from '../types/restaurant';
import { dishes } from '../data/dishes';
import { useRestaurant } from '../hooks/useRestaurant';
import DishCard from '../components/menu/DishCard';
import DishModal from '../components/menu/DishModal';

export default function Favorites() {
  const {
    favorites,
    toggleFavorite,
    isFavorite,
    addToCart,
  } = useRestaurant();

  const [selectedDish, setSelectedDish] =
    useState<Dish | null>(null);

  const favoriteDishes = dishes.filter(
    (dish) => favorites.includes(dish.id)
  );

  return (
    <div className="min-h-screen bg-[#0b0b0b] pt-20">

      <header className="border-b border-white/5 py-16 md:py-24">
        <div className="sf-container">
          <span className="sf-eyebrow">
            Tu selección personal
          </span>

          <h1 className="sf-heading mt-5">
            Tus <span className="text-[#f58a25]">favoritos.</span>
          </h1>

          <p className="sf-description mt-5">
            Todos esos sabores que quieres volver a disfrutar.
          </p>
        </div>
      </header>

      <section className="sf-container py-12">

        {favoriteDishes.length === 0 ? (
          <div className="flex min-h-[380px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 p-8 text-center">

            <div className="mb-7 grid h-20 w-20 place-items-center rounded-full bg-[#f58a25]/10">
              <Heart
                size={36}
                strokeWidth={1.5}
                className="text-[#f58a25]"
              />
            </div>

            <h2 className="text-2xl font-bold text-white">
              Aún no tienes favoritos
            </h2>

            <p className="sf-description mt-4 max-w-md">
              Explora nuestra carta y guarda los platos
              que más te gusten.
            </p>

            <Link to="/menu" className="sf-button mt-7">
              Explorar menú
              <ArrowRight size={18} />
            </Link>

          </div>
        ) : (
          <>
            <p className="mb-6 text-sm text-neutral-400" role="status">
              {favoriteDishes.length} platos guardados
            </p>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

              {favoriteDishes.map((dish) => (
                <DishCard
                  key={dish.id}
                  dish={dish}
                  onViewDetails={setSelectedDish}
                  addToCart={addToCart}
                  toggleFavorite={toggleFavorite}
                  isFavorite={isFavorite}
                />
              ))}

            </div>
          </>
        )}

      </section>

      <DishModal
        dish={selectedDish}
        isOpen={selectedDish !== null}
        onClose={() => setSelectedDish(null)}
        addToCart={addToCart}
        toggleFavorite={toggleFavorite}
        isFavorite={isFavorite}
      />

    </div>
  );
}
