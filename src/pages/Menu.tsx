import type { Dish, CategoryFilter as CategoryFilterType } from '../types/restaurant';
import { useState, useMemo } from 'react';
import CategoryFilter from '../components/menu/CategoryFilter';
import MenuSearch from '../components/menu/MenuSearch';
import DishCard from '../components/menu/DishCard';
import DishModal from '../components/menu/DishModal';
import { dishes } from '../data/dishes';
import { useRestaurant } from '../hooks/useRestaurant';

const Menu = () => {
  const { addToCart, toggleFavorite, isFavorite } = useRestaurant();
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilterType>('todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

  const filteredDishes = useMemo(() => {
    return dishes.filter((dish) => {
      const matchesCategory =
        selectedCategory === 'todos' || dish.category === selectedCategory;
      const matchesSearch = dish.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const handleViewDetails = (dish: Dish) => {
    setSelectedDish(dish);
  };

  const handleCloseModal = () => {
    setSelectedDish(null);
  };

  return (
    <div className="min-h-screen bg-[#111111] pt-20">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white md:text-4xl">
            Nuestro Menú
          </h1>
          <p className="mt-2 text-gray-400">
            Descubre nuestra selección de platos artesanales
          </p>
        </div>

        <div className="mb-8 space-y-4">
          <MenuSearch searchTerm={searchTerm} onSearch={setSearchTerm} />
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        {filteredDishes.length === 0 ? (
          <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
            <p className="text-xl text-gray-400">
              No se encontraron platos que coincidan con tu búsqueda.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('todos');
              }}
              className="mt-4 text-orange-500 hover:text-orange-400"
            >
              Limpiar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredDishes.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                onViewDetails={handleViewDetails}
                addToCart={addToCart}
                toggleFavorite={toggleFavorite}
                isFavorite={isFavorite}
              />
            ))}
          </div>
        )}
      </div>

      <DishModal
        dish={selectedDish}
        isOpen={selectedDish !== null}
        onClose={handleCloseModal}
        addToCart={addToCart}
        toggleFavorite={toggleFavorite}
        isFavorite={isFavorite}
      />
    </div>
  );
};

export default Menu;
