import { Link } from 'react-router-dom';
import { Home, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-[#0b0b0b] px-6 pb-16 pt-32 text-center">

      <div className="max-w-xl">

        <span className="sf-eyebrow">
          Página no encontrada
        </span>

        <p className="my-6 text-8xl font-black tracking-tighter text-[#f58a25] md:text-[160px]">
          404
        </p>

        <h1 className="sf-heading">
          Este plato no está en la carta.
        </h1>

        <p className="sf-description mt-5">
          La página que buscas no existe o ya no está disponible.
          Regresa al inicio para seguir explorando.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">

          <Link to="/" className="sf-button">
            <Home size={18} />
            Ir al inicio
          </Link>

          <Link to="/menu" className="sf-button sf-button-outline">
            Ver menú
            <ArrowRight size={18} />
          </Link>

        </div>
      </div>

    </div>
  );
}
