import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Flame, Menu, X, ShoppingCart, Heart } from 'lucide-react';
import { useRestaurant } from '../../hooks/useRestaurant';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { cartCount } = useRestaurant();

  const navLinks = [
    { path: '/', label: 'Inicio' },
    { path: '/menu', label: 'Menú' },
    { path: '/nosotros', label: 'Nosotros' },
    { path: '/contacto', label: 'Contacto' },
  ];

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#090909]/90 backdrop-blur-xl border-b border-white/5">
      <div className="sf-container">
        <div className="flex h-20 items-center justify-between">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2 text-base sm:text-xl font-black tracking-tight text-white"
            onClick={closeMenu}
          >
            <Flame className="h-6 w-6 text-orange-500" />
            <span>Sabor & Fuego</span>
          </Link>

          <div className="hidden lg:flex lg:items-center lg:gap-10">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-orange-500'
                      : 'text-gray-300 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-1 sm:gap-4">
            <Link
              to="/favoritos"
              onClick={closeMenu}
              className="relative p-2 text-gray-300 transition-colors hover:text-white"
              aria-label="Favoritos"
            >
              <Heart className="h-5 w-5" />
            </Link>

            <Link
              to="/carrito"
              onClick={closeMenu}
              className="relative p-2 text-gray-300 transition-colors hover:text-white"
              aria-label="Carrito de compras"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-black">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              className="lg:hidden p-2 text-gray-300 hover:text-white"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-[#090909] border-t border-white/10">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `block py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-orange-500'
                      : 'text-gray-300 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
