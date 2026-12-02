import { useState, useMemo } from 'react';
import { SearchX } from 'lucide-react';

import type {
  Dish,
  CategoryFilter as CategoryFilterType,
} from '../types/restaurant';

import CategoryFilter from '../components/menu/CategoryFilter';
import MenuSearch from '../components/menu/MenuSearch';
import DishCard from '../components/menu/DishCard';
import DishModal from '../components/menu/DishModal';
import { dishes } from '../data/dishes';
import { useRestaurant } from '../hooks/useRestaurant';

export default function Menu() {
  const { addToCart, toggleFavorite, isFavorite } = useRestaurant();

  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilterType>('todos');

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

  const filteredDishes = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return dishes.filter((dish) => {
      const matchesCategory =
        selectedCategory === 'todos' ||
        dish.category === selectedCategory;

      const matchesSearch =
        dish.name.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('todos');
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] pt-20">

      <header className="relative isolate overflow-hidden border-b border-white/5 py-16 md:py-24">

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,#f58a2518,transparent_65%)]"
        />

        <div className="sf-container">
          <span className="sf-eyebrow">
            Nuestra carta
          </span>

          <h1 className="sf-heading mt-5">
            Descubre nuestro
            <span className="block text-[#f58a25]">
              auténtico sabor.
            </span>
          </h1>

          <p className="sf-description mt-5 max-w-xl">
            Explora nuestras especialidades y encuentra
            tu próxima combinación favorita.
          </p>
        </div>

      </header>

      <section className="sf-container py-10 md:py-14">

        <div className="mb-10 space-y-6 rounded-2xl border border-white/5 bg-[#101010] p-5 md:p-7">

          <MenuSearch
            searchTerm={searchTerm}
            onSearch={setSearchTerm}
          />

          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

          <p
            className="text-sm text-neutral-400"
            role="status"
          >
            Mostrando {filteredDishes.length} de {dishes.length} platos
          </p>

          {(searchTerm || selectedCategory !== 'todos') && (
            <button
              type="button"
              onClick={clearFilters}
              className="cursor-pointer text-sm font-semibold text-[#f58a25]"
            >
              Limpiar filtros
            </button>
          )}

        </div>

        {filteredDishes.length === 0 ? (
          <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 p-8 text-center">

            <SearchX
              size={48}
              strokeWidth={1.4}
              className="mb-6 text-[#f58a25]"
            />

            <h2 className="text-xl font-bold text-white">
              No encontramos platos
            </h2>

            <p className="sf-description mt-3">
              Prueba con otra búsqueda o selecciona una categoría diferente.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="sf-button mt-6"
            >
              Ver todos los platos
            </button>

          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {filteredDishes.map((dish) => (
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
