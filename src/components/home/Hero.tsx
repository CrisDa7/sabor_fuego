import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
} from 'lucide-react';

import { dishes } from '../../data/dishes';
import { useRestaurant } from '../../hooks/useRestaurant';
import { formatCurrency } from '../../utils/formatCurrency';

import './Hero.css';

const assetPath = `${import.meta.env.BASE_URL}images/hero/`;

const heroImages: Partial<Record<number, string>> = {
  1: 'burger-classic-transparent.webp',
  2: 'burger-bbq-transparent.webp',
  3: 'burger-double-transparent.webp',
  16: 'burger-veggie-transparent.webp',
};

const burgers = dishes
  .filter((dish) => dish.category === 'hamburguesas')
  .map((dish) => ({
    dish,
    image: heroImages[dish.id]
      ? `${assetPath}${heroImages[dish.id]}`
      : dish.image,
  }));

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');

  const { addToCart, cart } = useRestaurant();

  const product = burgers[activeIndex];

  const selectProduct = (index: number) => {
    setActiveIndex(index);
    setQuantity(1);
    setMessage('');
  };

  const navigate = (direction: number) => {
    selectProduct(
      (activeIndex + direction + burgers.length) %
        burgers.length
    );
  };

  const handleOrder = () => {
    const currentQuantity =
      cart.find((item) => item.id === product.dish.id)
        ?.quantity ?? 0;

    const available = Math.max(0, 99 - currentQuantity);
    const amount = Math.min(quantity, available);

    for (let index = 0; index < amount; index++) {
      addToCart(product.dish);
    }

    setMessage(
      amount > 0
        ? `${amount} producto(s) agregado(s) al carrito`
        : 'Cantidad máxima alcanzada'
    );
  };

  return (
    <section
      className="burger-hero"
      style={{
        backgroundImage: `url("${assetPath}background.webp")`,
      }}
    >
      <div className="burger-hero-inner">

        <div className="burger-copy">
          <h1>Sabor & Fuego</h1>

          <p>
            Donde el antojo encuentra la perfección.
            <br />
            Sabores intensos. Ingredientes frescos.
          </p>

          <div className="burger-actions">
            <button
              type="button"
              className="burger-order"
              onClick={handleOrder}
            >
              Ordenar ahora
            </button>

            <Link to="/menu" className="burger-menu-link">
              Ver menú
            </Link>
          </div>

          <div className="burger-feedback" role="status">
            {message}
          </div>
        </div>

        <div className="burger-thumbnails">
          {burgers.map((item, index) => (
            <button
              type="button"
              key={item.dish.id}
              aria-label={`Seleccionar ${item.dish.name}`}
              aria-pressed={index === activeIndex}
              onClick={() => selectProduct(index)}
              className={`burger-thumbnail ${
                index === activeIndex ? 'is-active' : ''
              }`}
            >
              <img
                src={item.image}
                alt={item.dish.name}
              />
            </button>
          ))}
        </div>

        <div className="burger-product-info">
          <h2>{product.dish.name}</h2>

          <strong>
            {formatCurrency(product.dish.price * quantity)}
          </strong>

          <div className="burger-quantity">
            <button
              type="button"
              aria-label="Reducir cantidad"
              disabled={quantity === 1}
              onClick={() =>
                setQuantity((value) => Math.max(1, value - 1))
              }
            >
              <Minus size={14} />
            </button>

            <span>{quantity}</span>

            <button
              type="button"
              aria-label="Aumentar cantidad"
              disabled={quantity === 99}
              onClick={() =>
                setQuantity((value) => Math.min(99, value + 1))
              }
            >
              <Plus size={14} />
            </button>
          </div>
        </div>

        <div className="burger-navigation">
          <button
            type="button"
            aria-label="Producto anterior"
            onClick={() => navigate(-1)}
          >
            <ChevronLeft size={32} />
          </button>

          <button
            type="button"
            aria-label="Producto siguiente"
            onClick={() => navigate(1)}
          >
            <ChevronRight size={32} />
          </button>
        </div>

        <div className="burger-showcase">
          <img
            key={product.dish.id}
            src={product.image}
            alt={product.dish.name}
            fetchPriority="high"
            className="burger-main-image"
          />
        </div>

      </div>
    </section>
  );
}
