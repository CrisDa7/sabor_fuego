import { Link } from 'react-router-dom';
import { Flame, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { config } from '../../utils/config';

const Footer = () => {
  return (
    <footer className="bg-[#0A0A0A] border-t border-gray-800">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <Link to="/" className="flex items-center gap-2 text-xl font-bold text-white">
              <Flame className="h-6 w-6 text-orange-500" />
              <span>Sabor & Fuego</span>
            </Link>
            <p className="mt-4 text-sm text-gray-400">
              Experiencia gastronómica única con los mejores ingredientes y
              pasión por el buen comer.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Enlaces
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-sm text-gray-400 transition-colors hover:text-orange-500"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  to="/menu"
                  className="text-sm text-gray-400 transition-colors hover:text-orange-500"
                >
                  Menú
                </Link>
              </li>
              <li>
                <Link
                  to="/nosotros"
                  className="text-sm text-gray-400 transition-colors hover:text-orange-500"
                >
                  Nosotros
                </Link>
              </li>
              <li>
                <Link
                  to="/contacto"
                  className="text-sm text-gray-400 transition-colors hover:text-orange-500"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contacto
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="h-5 w-5 flex-shrink-0 text-orange-500" />
                <span>{config.contact.address}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Phone className="h-5 w-5 flex-shrink-0 text-orange-500" />
                <span>{config.contact.phone}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Mail className="h-5 w-5 flex-shrink-0 text-orange-500" />
                <span>{config.contact.email}</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <Clock className="h-5 w-5 flex-shrink-0 text-orange-500" />
                <div className="flex flex-col">
                  <span>{config.hours.weekdays}</span>
                  <span>{config.hours.saturday}</span>
                  <span>{config.hours.sunday}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-800 pt-8 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Sabor & Fuego. Todos los derechos reservados.
          </p>
          <p className="mt-2 text-xs text-gray-600">
            Proyecto de portafolio - Contenido ficticio para demostración
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
