import { Link } from 'react-router-dom';
import { Flame, MessageCircle, Code2, ArrowUpRight } from 'lucide-react';
import { config, developerConfig } from '../../utils/config';

const links = [
  { path: '/', label: 'Inicio' },
  { path: '/menu', label: 'Menú' },
  { path: '/nosotros', label: 'Nosotros' },
  { path: '/contacto', label: 'Contacto' },
  { path: '/favoritos', label: 'Favoritos' },
  { path: '/carrito', label: 'Carrito' },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080808]">
      <div className="sf-container py-12">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">

          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xl font-black text-white"
            >
              <Flame size={26} className="text-[#f58a25]" />
              Sabor & Fuego
            </Link>

            <p className="sf-description mt-5 max-w-xs text-sm">
              Pasión por el fuego. Amor por el sabor.
              Descubre una experiencia gastronómica
              pensada para disfrutar y compartir.
            </p>
          </div>

          <div>
            <h2 className="sf-eyebrow mb-5">
              Explora
            </h2>

            <ul className="grid grid-cols-2 gap-3">
              {links.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-neutral-400 hover:text-[#f58a25]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="sf-eyebrow mb-5">
              Estamos en contacto
            </h2>

            <p className="sf-description mb-5 text-sm">
              Consulta nuestros productos y prueba
              la experiencia de pedidos digitales.
            </p>

            {config.whatsapp.enabled && config.whatsapp.number && (
              <a
                href={`https://wa.me/${config.whatsapp.number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="sf-button sf-button-outline text-sm"
              >
                <MessageCircle size={18} />
                WhatsApp
                <ArrowUpRight size={15} />
              </a>
            )}
          </div>

        </div>

        <div className="mt-12 border-t border-white/10 pt-8">

          <div className="flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">

            <div>
              <p className="text-sm text-neutral-400">
                © {new Date().getFullYear()} {developerConfig.name}.
                Todos los derechos reservados.
              </p>

              <p className="mt-2 text-xs text-neutral-500">
                Producto demostrativo del portafolio de software.
              </p>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-center gap-2 text-sm lg:justify-end">
                <Code2 size={17} className="text-[#f58a25]" />

                <span className="text-neutral-400">
                  Diseñado y desarrollado por
                </span>

                {developerConfig.website ? (
                  <a
                    href={developerConfig.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#f58a25]"
                  >
                    {developerConfig.name}
                  </a>
                ) : (
                  <span className="font-bold text-[#f58a25]">
                    {developerConfig.name}
                  </span>
                )}
              </div>

              <p className="mt-2 text-xs text-neutral-500">
                {developerConfig.slogan}.
              </p>
            </div>

          </div>
        </div>

      </div>
    </footer>
  );
}
