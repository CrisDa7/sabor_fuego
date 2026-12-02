import type {
  CategoryFilter as CategoryFilterType,
} from '../../types/restaurant';

import { categories } from '../../data/dishes';

interface CategoryFilterProps {
  selectedCategory: CategoryFilterType;
  onSelectCategory: (category: CategoryFilterType) => void;
}

export default function CategoryFilter({
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  return (
    <div
      className="flex flex-wrap gap-3"
      role="group"
      aria-label="Categorías del menú"
    >
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          onClick={() => onSelectCategory(category.id)}
          aria-pressed={selectedCategory === category.id}
          className={`min-h-11 cursor-pointer rounded-xl border px-5 py-3 text-sm font-semibold transition-colors ${
            selectedCategory === category.id
              ? 'border-[#f58a25] bg-[#f58a25] text-black'
              : 'border-white/10 bg-[#151515] text-neutral-400 hover:border-[#f58a25]/50 hover:text-white'
          }`}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}
