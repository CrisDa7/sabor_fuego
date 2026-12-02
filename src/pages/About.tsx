import { Link } from 'react-router-dom';
import { Flame, Heart, Leaf, ChefHat, ArrowRight } from 'lucide-react';

const values = [
  {
    icon: Flame,
    title: 'Tradición',
    description: 'El fuego como protagonista de nuestra propuesta gastronómica.',
  },
  {
    icon: Heart,
    title: 'Pasión',
    description: 'El cuidado por los detalles en cada preparación.',
  },
  {
    icon: Leaf,
    title: 'Calidad',
    description: 'Ingredientes seleccionados para disfrutar cada bocado.',
  },
  {
    icon: ChefHat,
    title: 'Creatividad',
    description: 'Una combinación de sabores clásicos y nuevas experiencias.',
  },
];

const image = `${import.meta.env.BASE_URL}images/hero/burger-double-transparent.webp`;

export default function About() {
  return (
    <div className="min-h-screen bg-[#0b0b0b] pt-20">

      <section className="sf-container grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">

        <div>
          <span className="sf-eyebrow">
            Nuestra esencia
          </span>

          <h1 className="sf-heading mt-5">
            Pasión por el fuego.
            <span className="block text-[#f58a25]">
              Amor por el sabor.
            </span>
          </h1>

          <p className="sf-description mt-6 max-w-xl">
            Sabor & Fuego representa una propuesta gastronómica
            inspirada en la cocina artesanal, las hamburguesas
            y el auténtico sabor de la parrilla.
          </p>

          <p className="sf-description mt-4 max-w-xl">
            Nuestra filosofía es sencilla: disfrutar de una buena
            comida, compartir momentos y descubrir sabores
            que merecen repetirse.
          </p>

          <Link to="/menu" className="sf-button mt-8">
            Descubre nuestra carta
            <ArrowRight size={19} />
          </Link>
        </div>

        <div className="flex min-h-[320px] items-center justify-center rounded-3xl border border-white/5 bg-[radial-gradient(ellipse_at_center,#f58a2520,transparent_70%)] p-8">

          <img
            src={image}
            alt="Hamburguesa artesanal doble"
            decoding="async"
            className="w-full max-w-[420px] object-contain drop-shadow-2xl"
          />

        </div>

      </section>

      <section className="sf-section border-y border-white/5">
        <div className="sf-container">

          <header className="mb-12 max-w-2xl">
            <span className="sf-eyebrow">
              Lo que nos define
            </span>

            <h2 className="sf-heading mt-4">
              Nuestra filosofía.
            </h2>
          </header>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {values.map(({ icon: Icon, title, description }) => (
              <article key={title} className="sf-card p-7">

                <Icon
                  size={30}
                  strokeWidth={1.5}
                  className="text-[#f58a25]"
                />

                <h3 className="mt-6 text-xl font-bold">
                  {title}
                </h3>

                <p className="sf-description mt-3 text-sm">
                  {description}
                </p>

              </article>
            ))}

          </div>
        </div>
      </section>

      <section className="sf-container py-16 text-center">

        <Flame
          size={40}
          className="mx-auto mb-6 text-[#f58a25]"
        />

        <h2 className="mx-auto max-w-3xl text-2xl font-bold leading-relaxed md:text-4xl">
          El fuego transforma los ingredientes.
          <span className="block text-[#f58a25]">
            La pasión transforma la experiencia.
          </span>
        </h2>

        <Link to="/menu" className="sf-button mt-8">
          Explorar menú
          <ArrowRight size={18} />
        </Link>

      </section>

    </div>
  );
}
