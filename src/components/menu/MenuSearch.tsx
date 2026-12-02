interface MenuSearchProps {
  searchTerm: string;
  onSearch: (value: string) => void;
}

import { Search } from 'lucide-react';

const MenuSearch = ({ searchTerm, onSearch }: MenuSearchProps) => {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
      <input
        type="text"
        placeholder="Buscar platos..."
        value={searchTerm}
        onChange={(e) => onSearch(e.target.value)}
        className="w-full rounded-lg bg-[#1A1A1A] py-3 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
        aria-label="Buscar platos"
      />
    </div>
  );
};

export default MenuSearch;
