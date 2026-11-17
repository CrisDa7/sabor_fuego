import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-orange-500">404</h1>
        <h2 className="mt-4 text-2xl font-bold text-white md:text-3xl">
          Página no encontrada
        </h2>
        <p className="mt-4 text-gray-400">
          Lo sentimos, la página que buscas no existe o ha sido movida.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-3 font-semibold text-black transition-colors hover:bg-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <Home className="h-5 w-5" />
            Ir al inicio
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white px-6 py-3 font-semibold text-white transition-colors hover:bg-white hover:text-[#111111] focus:outline-none focus:ring-2 focus:ring-white"
          >
            <ArrowLeft className="h-5 w-5" />
            Volver atrás
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
