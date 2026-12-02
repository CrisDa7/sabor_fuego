import { Link } from 'react-router-dom';
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  MessageCircle,
  ArrowLeft,
} from 'lucide-react';

import { useRestaurant } from '../hooks/useRestaurant';
import { formatCurrency } from '../utils/formatCurrency';
import { config } from '../utils/config';
import { MAX_QUANTITY } from '../services/cart.service';

export default function Cart() {
  const {
    cart,
    cartCount,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
  } = useRestaurant();

  const whatsappAvailable = Boolean(
    config.whatsapp.enabled && config.whatsapp.number
  );

  const handleWhatsAppOrder = () => {
    if (!whatsappAvailable || cart.length === 0) return;

    const items = cart.map(
      (item) =>
        `• ${item.quantity}x ${item.name} - ${formatCurrency(
          item.price * item.quantity
        )}`
    ).join('\n');

    const message = encodeURIComponent(
      `Hola, quisiera hacer el siguiente pedido:\n\n${items}\n\nTotal: ${formatCurrency(cartTotal)}`
    );

    window.open(
      `https://wa.me/${config.whatsapp.number}?text=${message}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] pt-20">

      <header className="border-b border-white/5 py-8 md:py-12">
        <div className="sf-container">

          <span className="sf-eyebrow">
            Tu pedido
          </span>

          <h1 className="sf-heading mt-5">
            Tu <span className="text-[#f58a25]">carrito.</span>
          </h1>

          <p className="sf-description mt-4">
            Revisa tus platos antes de realizar el pedido.
          </p>

        </div>
      </header>

      <section className="sf-container py-8">

        {cart.length === 0 ? (
          <div className="flex min-h-[380px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 p-8 text-center">

            <div className="mb-7 grid h-20 w-20 place-items-center rounded-full bg-[#f58a25]/10">
              <ShoppingBag
                size={36}
                strokeWidth={1.5}
                className="text-[#f58a25]"
              />
            </div>

            <h2 className="text-2xl font-bold text-white">
              Tu carrito está vacío
            </h2>

            <p className="sf-description mt-4">
              Descubre nuestros platos y comienza tu pedido.
            </p>

            <Link to="/menu" className="sf-button mt-7">
              Explorar menú
            </Link>

          </div>
        ) : (
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">

            <div>

              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

                <span className="text-sm text-neutral-400">
                  {cartCount} productos en tu pedido
                </span>

                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm('¿Deseas vaciar tu carrito?')) {
                      clearCart();
                    }
                  }}
                  className="flex cursor-pointer items-center gap-2 text-sm text-red-400 hover:text-red-300"
                >
                  <Trash2 size={16} />
                  Vaciar carrito
                </button>

              </div>

              <div className="space-y-3">

                {cart.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-wrap items-center gap-4 rounded-xl border border-white/10 bg-[#151515] p-4"
                  >

                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      decoding="async"
                      className="h-16 w-16 shrink-0 rounded-lg object-cover sm:h-20 sm:w-20"
                    />

                    <div className="min-w-[120px] flex-1">

                      <h2 className="font-bold text-white">
                        {item.name}
                      </h2>

                      <p className="sf-description mt-2 line-clamp-2 text-sm">
                        {item.description}
                      </p>

                      <p className="mt-3 font-semibold text-[#f58a25]">
                        {formatCurrency(item.price)}
                        <span className="ml-1 text-xs font-normal text-neutral-500">
                          / unidad
                        </span>
                      </p>

                    </div>

                    <div className="flex w-full flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-4 sm:w-auto sm:border-0 sm:pt-0">

                      <div className="flex items-center rounded-xl border border-white/10 bg-[#0b0b0b]">

                        <button
                          type="button"
                          disabled={item.quantity <= 1}
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          aria-label={`Disminuir cantidad de ${item.name}`}
                          className="grid h-11 w-10 cursor-pointer place-items-center hover:text-[#f58a25] disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <Minus size={17} />
                        </button>

                        <span className="min-w-8 text-center font-semibold">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          disabled={item.quantity >= MAX_QUANTITY}
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          aria-label={`Aumentar cantidad de ${item.name}`}
                          className="grid h-11 w-10 cursor-pointer place-items-center hover:text-[#f58a25] disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <Plus size={17} />
                        </button>

                      </div>

                      <strong className="text-lg text-white">
                        {formatCurrency(item.price * item.quantity)}
                      </strong>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Eliminar ${item.name} del carrito`}
                        className="grid h-10 w-10 cursor-pointer place-items-center rounded-lg text-neutral-400 hover:bg-red-500/10 hover:text-red-400"
                      >
                        <Trash2 size={19} />
                      </button>

                    </div>
                  </article>
                ))}

              </div>

              <Link
                to="/menu"
                className="sf-button sf-button-outline mt-7"
              >
                <ArrowLeft size={18} />
                Seguir explorando
              </Link>

            </div>

            <aside className="rounded-2xl border border-white/10 bg-[#151515] p-7 lg:sticky lg:top-28">

              <h2 className="text-xl font-bold text-white">
                Resumen del pedido
              </h2>

              <div className="mt-7 space-y-4">

                <div className="flex justify-between text-sm">
                  <span className="text-neutral-400">
                    Productos
                  </span>
                  <span>{cartCount}</span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-neutral-400">
                    Subtotal
                  </span>
                  <span>{formatCurrency(cartTotal)}</span>
                </div>

              </div>

              <div className="my-6 h-px bg-white/10" />

              <div className="flex items-center justify-between gap-3">
                <span className="font-semibold">
                  Total
                </span>

                <strong className="text-3xl text-[#f58a25]" aria-live="polite">
                  {formatCurrency(cartTotal)}
                </strong>
              </div>

              <button
                type="button"
                disabled={!whatsappAvailable}
                onClick={handleWhatsAppOrder}
                className="sf-button mt-7 w-full"
              >
                <MessageCircle size={20} />

                {whatsappAvailable
                  ? 'Pedir por WhatsApp'
                  : 'Pedidos no disponibles'}
              </button>

              <p className="mt-4 text-center text-xs leading-relaxed text-neutral-500">
                Demostración comercial de CK Systems. Los pedidos enviados son de prueba.
              </p>

            </aside>

          </div>
        )}

      </section>
    </div>
  );
}
