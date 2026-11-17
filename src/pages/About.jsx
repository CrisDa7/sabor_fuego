import { Flame, Target, Heart, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-[#111111] pt-20">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <Flame className="mx-auto h-16 w-16 text-orange-500" />
          <h1 className="mt-4 text-4xl font-bold text-white md:text-5xl">
            Nuestra Historia
          </h1>
          <p className="mt-4 text-xl text-gray-400">
            Una pasión por el fuego, un amor por el sabor
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <section className="mb-16">
            <h2 className="mb-4 text-2xl font-bold text-white">El Inicio</h2>
            <div className="space-y-4 text-gray-300">
              <p>
                <em>(Contenido ficticio para demostración de portafolio)</em>
              </p>
              <p>
                Sabor & Fuego nació en 2015 de la visión de chef Martín
                Rodríguez, quien soñaba con crear un espacio donde la
                tradición culinaria se encontrara con la innovación moderna.
                Comenzamos como un pequeño food truck en las calles de la
                ciudad, sirviendo hamburguesas artesanales que rápidamente
                conquistaron los paladares locales.
              </p>
              <p>
                Con el tiempo, nuestra dedicación a la calidad y el amor por
                lo que hacemos nos permitió crecer. En 2018 abrimos nuestras
                puertas en nuestra ubicación actual, transformándonos en el
                restaurante que hoy conocen nuestros clientes.
              </p>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="mb-4 text-2xl font-bold text-white">
              Nuestra Filosofía
            </h2>
            <div className="space-y-4 text-gray-300">
              <p>
                Creemos que la comida es más que nutrición: es una experiencia
                que conecta personas, crea memorias y celebra la vida. Cada
                plato que sale de nuestra cocina es el resultado de horas de
                dedicación, experimentación y perfeccionamiento.
              </p>
              <p>
                Nuestro enfoque combina técnicas tradicionales de parrilla con
                ingredientes frescos y locales. Trabajamos directamente con
                productores que comparten nuestra visión de calidad y
                sostenibilidad.
              </p>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="mb-4 text-2xl font-bold text-white">Misión y Valores</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-lg bg-[#1A1A1A] p-6">
                <Target className="mb-3 h-8 w-8 text-orange-500" />
                <h3 className="mb-2 font-semibold text-white">Nuestra Misión</h3>
                <p className="text-sm text-gray-400">
                  Ofrecer una experiencia gastronómica excepcional que combine
                  tradición e innovación, creando momentos memorables para cada
                  cliente.
                </p>
              </div>

              <div className="rounded-lg bg-[#1A1A1A] p-6">
                <Heart className="mb-3 h-8 w-8 text-orange-500" />
                <h3 className="mb-2 font-semibold text-white">Pasión</h3>
                <p className="text-sm text-gray-400">
                  Amamos lo que hacemos. Cada plato es preparado con el mismo
                  cuidado y dedicación que pondríamos en nuestra propia mesa.
                </p>
              </div>

              <div className="rounded-lg bg-[#1A1A1A] p-6">
                <Award className="mb-3 h-8 w-8 text-orange-500" />
                <h3 className="mb-2 font-semibold text-white">Calidad</h3>
                <p className="text-sm text-gray-400">
                  No comprometemos la calidad. Trabajamos con los mejores
                  ingredientes y mantenemos estándares rigurosos en cada paso.
                </p>
              </div>

              <div className="rounded-lg bg-[#1A1A1A] p-6">
                <Flame className="mb-3 h-8 w-8 text-orange-500" />
                <h3 className="mb-2 font-semibold text-white">Innovación</h3>
                <p className="text-sm text-gray-400">
                  Respetamos la tradición pero no temimos experimentar. Siempre
                  buscamos nuevas formas de sorprender a nuestros clientes.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="mb-4 text-2xl font-bold text-white">
              Experiencia Culinaria
            </h2>
            <div className="space-y-4 text-gray-300">
              <p>
                Nuestro equipo está formado por chefs con más de 15 años de
                experiencia en la industria gastronómica. Hemos trabajado en
                restaurantes de alta cocina, hoteles de lujo y hemos aprendido
                de maestros de diferentes partes del mundo.
              </p>
              <p>
                Esta diversidad de experiencias nos permite crear un menú único
                que fusiona lo mejor de múltiples tradiciones culinarias, todo
                adaptado al paladar local y preparado con el fuego que nos
                define.
              </p>
            </div>
          </section>

          <section className="rounded-lg bg-gradient-to-r from-orange-600/20 to-orange-500/20 p-8 text-center">
            <p className="text-lg text-gray-300">
              "El fuego transforma los ingredientes, pero la pasión transforma
              la experiencia."
            </p>
            <p className="mt-2 font-semibold text-orange-500">
              — Chef Martín Rodríguez, Fundador
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;
