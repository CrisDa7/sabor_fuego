import type { ChangeEvent, FormEvent } from 'react';

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from 'lucide-react';
import { config } from '../utils/config';

const Contact = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    const newErrors: ContactFormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El correo es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'El correo no es válido';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'El asunto es requerido';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'El mensaje es requerido';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'El mensaje debe tener al menos 10 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (validateForm()) {
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });

      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.currentTarget;

    if (
      name !== 'name' &&
      name !== 'email' &&
      name !== 'subject' &&
      name !== 'message'
    ) return;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="min-h-screen bg-[#111111] pt-20">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-3xl font-bold text-white md:text-4xl">
            Contáctanos
          </h1>
          <p className="mt-4 text-gray-400">
            Estamos aquí para responder tus preguntas
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-2xl font-bold text-white">
              Información de Contacto
            </h2>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500/10">
                  <MapPin className="h-6 w-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Dirección</h3>
                  <p className="text-gray-400">{config.contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500/10">
                  <Phone className="h-6 w-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Teléfono</h3>
                  <p className="text-gray-400">{config.contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500/10">
                  <Mail className="h-6 w-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Correo</h3>
                  <p className="text-gray-400">{config.contact.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500/10">
                  <Clock className="h-6 w-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Horarios</h3>
                  <div className="text-gray-400">
                    <p>{config.hours.weekdays}</p>
                    <p>{config.hours.saturday}</p>
                    <p>{config.hours.sunday}</p>
                  </div>
                </div>
              </div>
            </div>

            {config.whatsapp.enabled && config.whatsapp.number && (
              <div className="mt-8">
                <a
                  href={`https://wa.me/${config.whatsapp.number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-green-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-green-500"
                >
                  <MessageCircle className="h-5 w-5" />
                  Contactar por WhatsApp
                </a>
              </div>
            )}
          </div>

          <div>
            <h2 className="mb-6 text-2xl font-bold text-white">
              Envíanos un Mensaje
            </h2>

            {isSubmitted ? (
              <div className="rounded-lg bg-green-600/20 border border-green-600 p-6 text-center">
                <p className="text-lg font-semibold text-green-500">
                  ¡Mensaje enviado correctamente!
                </p>
                <p className="mt-2 text-gray-400">
                  Te responderemos lo antes posible.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-white">
                    Nombre
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full rounded-lg bg-[#1A1A1A] px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${
                      errors.name ? 'ring-red-500' : 'ring-orange-500'
                    }`}
                    placeholder="Tu nombre"
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1 text-sm text-red-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-white">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full rounded-lg bg-[#1A1A1A] px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${
                      errors.email ? 'ring-red-500' : 'ring-orange-500'
                    }`}
                    placeholder="tu@correo.com"
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1 text-sm text-red-500">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="subject" className="mb-2 block text-sm font-medium text-white">
                    Asunto
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full rounded-lg bg-[#1A1A1A] px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${
                      errors.subject ? 'ring-red-500' : 'ring-orange-500'
                    }`}
                    placeholder="Asunto de tu mensaje"
                    aria-invalid={errors.subject ? 'true' : 'false'}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                  />
                  {errors.subject && (
                    <p id="subject-error" className="mt-1 text-sm text-red-500">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-white">
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className={`w-full rounded-lg bg-[#1A1A1A] px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${
                      errors.message ? 'ring-red-500' : 'ring-orange-500'
                    }`}
                    placeholder="Escribe tu mensaje aquí..."
                    aria-invalid={errors.message ? 'true' : 'false'}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && (
                    <p id="message-error" className="mt-1 text-sm text-red-500">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-3 font-semibold text-black transition-colors hover:bg-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <Send className="h-5 w-5" />
                  Enviar Mensaje
                </button>

                <p className="text-center text-sm text-gray-500">
                  Nota: Este formulario es una demostración. Para implementar
                  el envío real, integra Formspree o EmailJS.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
