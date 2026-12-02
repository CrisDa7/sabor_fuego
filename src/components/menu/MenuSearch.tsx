import { Search, X } from 'lucide-react';

interface MenuSearchProps {
  searchTerm: string;
  onSearch: (value: string) => void;
}

export default function MenuSearch({
  searchTerm,
  onSearch,
}: MenuSearchProps) {
  return (
    <div className="relative w-full max-w-lg">

      <Search
        size={20}
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#f58a25]"
      />

      <input
        type="text"
        value={searchTerm}
        onChange={(event) => onSearch(event.target.value)}
        placeholder="¿Qué te apetece hoy?"
        aria-label="Buscar platos"
        className="h-14 w-full rounded-xl border border-white/10 bg-[#151515] pl-12 pr-12 text-sm text-white outline-none transition-colors placeholder:text-neutral-500 focus:border-[#f58a25]"
      />

      {searchTerm && (
        <button
          type="button"
          onClick={() => onSearch('')}
          aria-label="Limpiar búsqueda"
          className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center text-neutral-400 hover:text-white"
        >
          <X size={19} />
        </button>
      )}

    </div>
  );
}
