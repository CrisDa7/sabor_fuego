import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1920&q=80)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#111111]/70 via-[#111111]/50 to-[#111111]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 text-center sm:px-6 lg:px-8">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">
          Bienvenido a Sabor & Fuego
        </p>

        <h1 className="max-w-4xl mx-auto text-5xl font-bold text-white md:text-7xl">
          El auténtico sabor
          <span className="block text-orange-500">comienza aquí.</span>
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-300 md:text-xl">
          Descubre una experiencia gastronómica única, preparada con pasión
          y los mejores ingredientes seleccionados.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link
            to="/menu"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 px-8 py-4 font-semibold text-black transition-colors hover:bg-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-[#111111]"
          >
            Explorar menú
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            to="/contacto"
            className="inline-flex items-center justify-center rounded-full border-2 border-white px-8 py-4 font-semibold text-white transition-colors hover:bg-white hover:text-[#111111] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#111111]"
          >
            Reservar mesa
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
