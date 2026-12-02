import type { CategoryFilter as CategoryFilterType } from '../../types/restaurant';

interface CategoryFilterProps {
  selectedCategory: CategoryFilterType;
  onSelectCategory: (category: CategoryFilterType) => void;
}

import { categories } from '../../data/dishes';

const CategoryFilter = ({ selectedCategory, onSelectCategory }: CategoryFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          onClick={() => onSelectCategory(category.id)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            selectedCategory === category.id
              ? 'bg-orange-500 text-black'
              : 'bg-[#1A1A1A] text-gray-300 hover:bg-[#252525] hover:text-white'
          }`}
          aria-pressed={selectedCategory === category.id}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
