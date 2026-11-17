import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, MessageCircle } from 'lucide-react';
import { useRestaurant } from '../hooks/useRestaurant';
import { formatCurrency } from '../utils/formatCurrency';
import { config } from '../utils/config';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart, cartTotal } =
    useRestaurant();

  const handleWhatsAppOrder = () => {
    if (!config.whatsapp.enabled || !config.whatsapp.number) {
      alert(
        'La función de WhatsApp no está configurada. Contacta al administrador.'
      );
      return;
    }

    const message = cart
      .map(
        (item) =>
          `• ${item.quantity}x ${item.name} - ${formatCurrency(
            item.price * item.quantity
          )}`
      )
      .join('\n');

    const totalMessage = `\n\nTotal: ${formatCurrency(cartTotal)}`;
    const fullMessage = encodeURIComponent(
      `Hola, quisiera hacer el siguiente pedido:\n\n${message}${totalMessage}`
    );

    window.open(
      `https://wa.me/${config.whatsapp.number}?text=${fullMessage}`,
      '_blank'
    );
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#111111] pt-20">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
            <ShoppingBag className="h-24 w-24 text-gray-600" />
            <h2 className="mt-4 text-2xl font-bold text-white">
              Tu carrito está vacío
            </h2>
            <p className="mt-2 text-gray-400">
              Agrega algunos platos deliciosos para comenzar tu pedido
            </p>
            <Link
              to="/menu"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-orange-500 px-8 py-3 font-semibold text-black transition-colors hover:bg-orange-400"
            >
              Ver menú
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#111111] pt-20">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="mb-8 text-3xl font-bold text-white md:text-4xl">
          Tu Carrito
        </h1>

        <div className="space-y-6">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 rounded-lg bg-[#1A1A1A] p-4 sm:flex-row sm:items-center"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-24 w-24 rounded-lg object-cover"
              />

              <div className="flex-1">
                <h3 className="font-semibold text-white">{item.name}</h3>
                <p className="mt-1 text-sm text-gray-400">{item.description}</p>
                <p className="mt-2 font-bold text-orange-500">
                  {formatCurrency(item.price)}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center rounded-lg bg-[#111111]">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-2 text-white transition-colors hover:text-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    aria-label="Disminuir cantidad"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center font-semibold text-white">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-2 text-white transition-colors hover:text-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    aria-label="Aumentar cantidad"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-red-500 transition-colors hover:text-red-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                  aria-label="Eliminar del carrito"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-lg bg-[#1A1A1A] p-6">
          <div className="flex justify-between text-lg">
            <span className="text-gray-400">Subtotal</span>
            <span className="font-semibold text-white">
              {formatCurrency(cartTotal)}
            </span>
          </div>
          <div className="mt-4 flex justify-between text-2xl">
            <span className="font-bold text-white">Total</span>
            <span className="font-bold text-orange-500">
              {formatCurrency(cartTotal)}
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <button
            type="button"
            onClick={handleWhatsAppOrder}
            disabled={!config.whatsapp.enabled}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-green-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-green-500 disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <MessageCircle className="h-5 w-5" />
            {config.whatsapp.enabled
              ? 'Pedir por WhatsApp'
              : 'WhatsApp no configurado'}
          </button>

          <button
            type="button"
            onClick={clearCart}
            className="rounded-full border-2 border-red-500 px-6 py-3 font-semibold text-red-500 transition-colors hover:bg-red-500 hover:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            Vaciar carrito
          </button>
        </div>

        <p className="mt-4 text-center text-sm text-gray-500">
          Nota: Esta es una demostración. No se procesan pagos reales.
        </p>
      </div>
    </div>
  );
};

export default Cart;
