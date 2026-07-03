/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Target, MapPin, Phone, Mail, FileText, Image, Gift, Check, Sparkles } from 'lucide-react';
import { Business } from '../types';

interface CreateBusinessFormProps {
  onCreate: (business: Omit<Business, 'id' | 'reviews' | 'rating'>) => void;
}

const TEMPLATE_IMAGES = [
  { label: 'Hotel de Lujo Bosque', url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80' },
  { label: 'Hotel Boutique Playa', url: 'https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=80' },
  { label: 'Bistró / Restaurante', url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80' },
  { label: 'Cafetería Loft', url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80' },
];

export default function CreateBusinessForm({ onCreate }: CreateBusinessFormProps) {
  const [name, setName] = useState('');
  const [type, setType] = useState<'hotel' | 'local'>('hotel');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [imageUrl, setImageUrl] = useState(TEMPLATE_IMAGES[0].url);
  const [promo, setPromo] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !description || !location || !phone || !email) {
      setError('Por favor llena todos los campos marcados como obligatorios.');
      return;
    }

    const promotions = promo.trim() ? [promo.trim()] : [];

    onCreate({
      name: name.trim(),
      type,
      description: description.trim(),
      location: location.trim(),
      phone: phone.trim(),
      email: email.trim(),
      image: imageUrl.trim() || 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
      promotions,
    });

    // Reset Form
    setName('');
    setDescription('');
    setLocation('');
    setPhone('');
    setEmail('');
    setPromo('');
    setError('');
    setSuccess(true);
    setTimeout(() => setSuccess(false), 4000);
  };

  return (
    <div className="bg-zinc-900 rounded-2xl border border-zinc-800/80 shadow-2xl p-6 md:p-8 space-y-6">
      
      <div>
        <h2 className="text-xl md:text-2xl font-serif font-semibold text-zinc-100 tracking-wide flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          Registra tu Propio Negocio o Establecimiento
        </h2>
        <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
          Posiciona tu marca en nuestro directorio interactivo, recibe reservaciones, configura promociones y atiende chats directamente de tus clientes.
        </p>
      </div>

      {success && (
        <div id="create-business-success" className="bg-zinc-950 text-amber-400 p-4 rounded-xl border border-amber-500/30 font-medium text-xs font-mono">
          ✓ ¡Tu negocio ha sido creado y publicado correctamente! Ya está disponible en la lista de exploración general.
        </div>
      )}

      <form id="create-business-form" onSubmit={handleSubmit} className="space-y-5">
        
        {/* Form Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          
          {/* Business Name */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 font-mono">
              Nombre de tu Negocio *
            </label>
            <div className="relative">
              <input
                id="biz-name-input"
                type="text"
                placeholder="Ej. Hotel El Paraíso Escondido"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-zinc-950/80 border border-zinc-800 focus:outline-hidden focus:border-amber-500/55 rounded-xl px-3.5 py-2.5 text-sm text-zinc-200"
                required
              />
            </div>
          </div>

          {/* Business Reservation Category */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 font-mono">
              ¿Qué tipo de operaciones maneja tu negocio? *
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                id="biz-type-hotel"
                type="button"
                onClick={() => setType('hotel')}
                className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                  type === 'hotel'
                    ? 'bg-zinc-800 border-amber-500/40 text-amber-450 shadow-inner'
                    : 'bg-zinc-950 border-zinc-850 text-zinc-450 hover:bg-zinc-900/50'
                }`}
              >
                🏨 Hotel / Hospedaje
              </button>
              <button
                id="biz-type-local"
                type="button"
                onClick={() => setType('local')}
                className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                  type === 'local'
                    ? 'bg-zinc-800 border-amber-500/40 text-amber-450 shadow-inner'
                    : 'bg-zinc-950 border-zinc-850 text-zinc-450 hover:bg-zinc-900/50'
                }`}
              >
                🏪 Local / Restaurante
              </button>
            </div>
          </div>

          {/* Location */}
          <div className="space-y-1.5 col-span-1 md:col-span-2">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 font-mono">
              Dirección/Ubicación Completa *
            </label>
            <div className="flex bg-zinc-950/80 border border-zinc-800 focus-within:border-amber-500/55 rounded-xl px-3.5 py-1 items-center">
              <MapPin className="w-5 h-5 text-zinc-500 mr-2" />
              <input
                id="biz-location-input"
                type="text"
                placeholder="Ej. Calle 5 de Mayo #345, Col. Centro, Oaxaca, Oax."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-transparent border-0 focus:ring-0 text-sm py-2 text-zinc-200 focus:outline-hidden"
                required
              />
            </div>
          </div>

          {/* Contact Details Grid */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 font-mono">
              Teléfono de Atención *
            </label>
            <div className="flex bg-zinc-950/80 border border-zinc-800 focus-within:border-amber-500/55 rounded-xl px-3.5 py-1 items-center">
              <Phone className="w-5 h-5 text-zinc-500 mr-2" />
              <input
                id="biz-phone-input"
                type="tel"
                placeholder="Ej. +52 951 123 4567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-transparent border-0 focus:ring-0 text-sm py-2 text-zinc-200 focus:outline-hidden font-mono"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 font-mono">
              Correo Electrónico de Contacto *
            </label>
            <div className="flex bg-zinc-950/80 border border-zinc-800 focus-within:border-amber-500/55 rounded-xl px-3.5 py-1 items-center">
              <Mail className="w-5 h-5 text-zinc-500 mr-2" />
              <input
                id="biz-email-input"
                type="email"
                placeholder="Ej. contacto@mi-negocio.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border-0 focus:ring-0 text-sm py-2 text-zinc-200 focus:outline-hidden font-mono"
                required
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5 col-span-1 md:col-span-2">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 font-mono">
              Descripción de lo que ofreces *
            </label>
            <textarea
              id="biz-description-input"
              rows={3}
              placeholder="Cuéntales a tus clientes especiales de qué trata tu negocio, la atmósfera, los platillos más deliciosos o los tipos de habitaciones disponibles..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-zinc-950/80 border border-zinc-800 focus:outline-hidden focus:border-amber-500/55 rounded-xl px-3.5 py-2.5 text-sm text-zinc-200"
              required
            ></textarea>
          </div>

          {/* Image and Templates Selection */}
          <div className="space-y-2 col-span-1 md:col-span-2">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 font-mono">
              Imagen del Establecimiento o Negocio
            </label>
            
            <div className="flex bg-zinc-950/80 border border-zinc-800 focus-within:border-amber-500/55 rounded-xl px-3.5 py-1 items-center mb-2.5">
              <Image className="w-5 h-5 text-zinc-500 mr-2" />
              <input
                id="biz-image-input"
                type="url"
                placeholder="Pega cualquier enlace/URL de imagen de internet"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full bg-transparent border-0 focus:ring-0 text-sm py-2 text-zinc-200 focus:outline-hidden"
              />
            </div>

            {/* Template options */}
            <div className="space-y-1.5">
              <span className="text-[10px] text-zinc-550 block font-medium uppercase font-mono">O elige una plantilla fotografiada sugerida:</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {TEMPLATE_IMAGES.map((img) => (
                  <button
                    key={img.label}
                    type="button"
                    onClick={() => setImageUrl(img.url)}
                    className={`p-1.5 rounded-lg border text-left flex flex-col gap-1 transition-all group cursor-pointer ${
                      imageUrl === img.url
                        ? 'border-amber-500 bg-zinc-800 ring-1 ring-amber-500 text-amber-400'
                        : 'border-zinc-850 bg-zinc-950 hover:bg-zinc-900 text-zinc-400'
                    }`}
                  >
                    <div className="w-full aspect-[4/3] rounded-md overflow-hidden bg-zinc-900">
                      <img src={img.url} alt={img.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200" referrerPolicy="no-referrer" />
                    </div>
                    <span className="text-[10px] font-semibold truncate max-w-full block">
                      {img.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Promotions option */}
          <div className="space-y-1.5 col-span-1 md:col-span-2">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 font-mono">
              Promoción de Lanzamiento Especial (Opcional)
            </label>
            <div className="flex bg-zinc-950/80 border border-zinc-800 focus-within:border-amber-500/55 rounded-xl px-3.5 py-1 items-center">
              <Gift className="w-5 h-5 text-zinc-500 mr-2" />
              <input
                id="biz-promo-input"
                type="text"
                placeholder="Ej. 10% de descuento mencionando esta página"
                value={promo}
                onChange={(e) => setPromo(e.target.value)}
                className="w-full bg-transparent border-0 focus:ring-0 text-sm py-2 text-zinc-200 focus:outline-hidden"
              />
            </div>
          </div>

        </div>

        {error && (
          <p className="text-red-400 text-xs font-semibold">{error}</p>
        )}

        <div className="pt-4 border-t border-zinc-800/80 flex justify-end">
          <button
            id="create-business-submit"
            type="submit"
            className="bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 hover:brightness-110 font-bold px-6 py-2.5 rounded-xl text-xs tracking-wider shadow-lg shadow-amber-500/5 flex items-center gap-1.5 cursor-pointer uppercase font-mono"
          >
            <Check className="w-4 h-4" />
            Publicar Negocio
          </button>
        </div>

      </form>
    </div>
  );
}
