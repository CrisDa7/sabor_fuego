import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const image = `${import.meta.env.BASE_URL}images/hero/burger-bbq-transparent.webp`;

export default function PromoSection() {
  return (
    <section className="sf-section">
      <div className="sf-container">
        <div className="relative isolate overflow-hidden rounded-3xl border border-[#f58a25]/20 bg-[#15110e]">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_right,#f58a2520,transparent_65%)]"
          />

          <div className="relative grid items-center gap-8 px-8 py-12 md:grid-cols-2 md:px-16 md:py-16">

            <div>
              <span className="sf-eyebrow">
                El sabor que mereces
              </span>

              <h2 className="sf-heading mt-5">
                Hoy es un buen día
                <span className="block text-[#f58a25]">
                  para darte un gusto.
                </span>
              </h2>

              <p className="sf-description mt-5 max-w-md">
                Descubre nuestras hamburguesas artesanales,
                combinaciones irresistibles y todo el sabor
                que nos caracteriza.
              </p>

              <Link to="/menu" className="sf-button mt-8">
                Explorar nuestro menú
                <ArrowRight size={19} />
              </Link>
            </div>

            <div className="flex items-center justify-center">
              <img
                src={image}
                alt="Hamburguesa artesanal BBQ"
                loading="lazy"
                decoding="async"
                className="w-full max-w-[380px] object-contain drop-shadow-2xl"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
