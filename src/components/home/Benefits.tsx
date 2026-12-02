import { Flame, ChefHat, Leaf, Heart } from 'lucide-react';

const benefits = [
  {
    icon: Flame,
    title: 'El auténtico sabor',
    description: 'Preparaciones que combinan tradición y pasión por la parrilla.',
  },
  {
    icon: ChefHat,
    title: 'Cocina artesanal',
    description: 'Cada plato preparado con dedicación y atención al detalle.',
  },
  {
    icon: Leaf,
    title: 'Ingredientes frescos',
    description: 'Una selección de ingredientes que realzan cada sabor.',
  },
  {
    icon: Heart,
    title: 'Hecho con pasión',
    description: 'Una experiencia gastronómica para disfrutar y compartir.',
  },
];

export default function Benefits() {
  return (
    <section className="sf-section border-y border-white/5">
      <div className="sf-container">
        <header className="mx-auto mb-14 max-w-2xl text-center">
          <span className="sf-eyebrow">
            Nuestra esencia
          </span>

          <h2 className="sf-heading mt-4">
            Más que una comida,
            <span className="block text-[#f58a25]">
              una experiencia.
            </span>
          </h2>

          <p className="sf-description mt-5">
            Cuidamos cada detalle para que disfrutes
            el verdadero placer del buen comer.
          </p>
        </header>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="sf-card group p-8"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#f58a25]/20 bg-[#f58a25]/10">
                <Icon
                  size={27}
                  strokeWidth={1.6}
                  className="text-[#f58a25]"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-7 text-lg font-bold text-white">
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
  );
}
