import { useState } from 'react';
import type { FormEvent } from 'react';
import { MessageCircle, Send, ArrowUpRight } from 'lucide-react';
import { config } from '../utils/config';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const available = Boolean(
    config.whatsapp.enabled && config.whatsapp.number
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!available) return;

    if (!name.trim() || !subject.trim() || message.trim().length < 10) {
      setError('Completa los campos y escribe un mensaje de al menos 10 caracteres.');
      return;
    }

    setError('');

    const text = [
      'Hola, tengo una consulta sobre Sabor & Fuego.',
      '',
      `Nombre: ${name.trim()}`,
      `Correo: ${email.trim()}`,
      `Asunto: ${subject.trim()}`,
      `Mensaje: ${message.trim()}`,
    ].join('\n');

    window.open(
      `https://wa.me/${config.whatsapp.number}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] pt-20">

      <header className="border-b border-white/5 py-12 md:py-20">
        <div className="sf-container">
          <span className="sf-eyebrow">
            Estamos para ayudarte
          </span>

          <h1 className="sf-heading mt-5">
            Hablemos de
            <span className="block text-[#f58a25]">
              buen sabor.
            </span>
          </h1>

          <p className="sf-description mt-5">
            ¿Tienes alguna consulta? Ponte en contacto con nosotros.
          </p>
        </div>
      </header>

      <section className="sf-container grid items-start gap-8 py-12 lg:grid-cols-[1fr_1.4fr]">

        <aside className="rounded-2xl border border-white/10 bg-[#151515] p-7 md:p-9">

          <div className="grid h-14 w-14 place-items-center rounded-xl bg-[#f58a25]/10">
            <MessageCircle
              size={28}
              className="text-[#f58a25]"
            />
          </div>

          <h2 className="mt-6 text-2xl font-bold">
            Atención por WhatsApp
          </h2>

          <p className="sf-description mt-4">
            Consulta nuestra carta, realiza preguntas
            o prueba el sistema de pedidos digitales.
          </p>

          {available && (
            <a
              href={`https://wa.me/${config.whatsapp.number}`}
              target="_blank"
              rel="noopener noreferrer"
              className="sf-button sf-button-outline mt-6"
            >
              Iniciar conversación
              <ArrowUpRight size={18} />
            </a>
          )}

          <div className="my-7 h-px bg-white/10" />

          <p className="text-sm leading-relaxed text-neutral-400">
            Sabor & Fuego es una demostración comercial.
            Las consultas y los pedidos corresponden
            a pruebas de funcionamiento.
          </p>

        </aside>

        <div className="rounded-2xl border border-white/10 bg-[#151515] p-7 md:p-9">

          <h2 className="text-2xl font-bold">
            Envíanos una consulta
          </h2>

          <p className="sf-description mt-3 text-sm">
            Completa el formulario para preparar tu mensaje.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">

            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label htmlFor="name" className="sf-label">
                  Nombre
                </label>
                <input
                  id="name"
                  className="sf-input"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Tu nombre"
                  maxLength={100}
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="sf-label">
                  Correo electrónico
                </label>
                <input
                  id="email"
                  type="email"
                  className="sf-input"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="tu@correo.com"
                  maxLength={254}
                  required
                />
              </div>

            </div>

            <div>
              <label htmlFor="subject" className="sf-label">
                Asunto
              </label>
              <input
                id="subject"
                className="sf-input"
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                placeholder="¿En qué podemos ayudarte?"
                maxLength={150}
                required
              />
            </div>

            <div>
              <label htmlFor="message" className="sf-label">
                Mensaje
              </label>
              <textarea
                id="message"
                className="sf-input resize-y"
                rows={5}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Escribe tu consulta..."
                minLength={10}
                maxLength={1000}
                required
              />
            </div>

            {error && (
              <p role="alert" className="text-sm text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={!available}
              className="sf-button w-full"
            >
              <Send size={18} />
              Continuar en WhatsApp
            </button>

            <p className="text-center text-xs leading-relaxed text-neutral-400">
              Tu mensaje se preparará en WhatsApp.
              Podrás revisarlo antes de enviarlo.
            </p>

          </form>
        </div>

      </section>
    </div>
  );
}
