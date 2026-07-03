/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShoppingCart, Tag, Mail, Phone, DollarSign, Image, Check, Sparkles, User, MapPin } from 'lucide-react';
import { Article } from '../types';

interface CreateArticleFormProps {
  onCreate: (article: Omit<Article, 'id' | 'sellerId'>) => void;
}

const TEMPLATE_PRODUCT_IMAGES = [
  { label: 'Reloj de Mano Minimalista', url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80' },
  { label: 'Mochila Impermeable de Viaje', url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80' },
  { label: 'Auriculares Inalámbricos Premium', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80' },
  { label: 'Termo Inteligente de Acero', url: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80' },
];

export default function CreateArticleForm({ onCreate }: CreateArticleFormProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState<number>(100);
  const [category, setCategory] = useState('Tecnología');
  const [location, setLocation] = useState('');
  const [imageUrl, setImageUrl] = useState(TEMPLATE_PRODUCT_IMAGES[0].url);
  const [sellerName, setSellerName] = useState('');
  const [sellerPhone, setSellerPhone] = useState('');
  const [sellerEmail, setSellerEmail] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !description || !location || !sellerName || !sellerPhone || !sellerEmail || price <= 0) {
      setError('Por favor llena todos los campos marcados como obligatorios.');
      return;
    }

    onCreate({
      name: name.trim(),
      description: description.trim(),
      price,
      image: imageUrl.trim() || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      location: location.trim(),
      category,
      sellerName: sellerName.trim(),
      sellerEmail: sellerEmail.trim(),
      sellerPhone: sellerPhone.trim(),
    });

    // Reset Form
    setName('');
    setDescription('');
    setPrice(100);
    setLocation('');
    setSellerName('');
    setSellerPhone('');
    setSellerEmail('');
    setError('');
    setSuccess(true);
    setTimeout(() => setSuccess(false), 4000);
  };

  return (
    <div className="bg-zinc-900 rounded-2xl border border-zinc-800/80 shadow-2xl p-6 md:p-8 space-y-6">
      
      <div>
        <h2 className="text-xl md:text-2xl font-serif font-semibold text-zinc-100 tracking-wide flex items-center gap-2">
          <ShoppingCart className="w-5 h-5 text-amber-400" />
          Vender un Artículo Nuevo o Usado
        </h2>
        <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
          Publica lo que ya no uses o vende tus creaciones en el tianguis virtual de Nexus. Podrás chatear en tiempo real con prospectos.
        </p>
      </div>

      {success && (
        <div id="create-article-success" className="bg-zinc-950 text-amber-400 p-4 rounded-xl border border-amber-500/30 font-medium text-xs font-mono">
          ✓ ¡Tu artículo se ha publicado exitosamente! Ya está visible para todos los compradores en la sección "Tienda Virtual".
        </div>
      )}

      <form id="create-article-form" onSubmit={handleSubmit} className="space-y-5">
        
        {/* Form Fields Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          
          {/* Article Name */}
          <div className="space-y-1.5 col-span-1 md:col-span-2">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 font-mono">
              Nombre del artículo para Vender *
            </label>
            <input
              id="art-name-input"
              type="text"
              placeholder="Ej. Cámara semiprofesional vintage, Termo inteligente etc."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-zinc-950/80 border border-zinc-800 focus:outline-hidden focus:border-amber-500/55 rounded-xl px-3.5 py-2.5 text-sm text-zinc-200 placeholder-zinc-600"
              required
            />
          </div>

          {/* Price */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 font-mono">
              Precio de venta ($ MXN) *
            </label>
            <div className="flex bg-zinc-950/80 border border-zinc-800 focus-within:border-amber-500/55 rounded-xl px-3.5 py-1 items-center">
              <span className="text-zinc-500 font-bold mr-1">$</span>
              <input
                id="art-price-input"
                type="number"
                min="1"
                placeholder="Ej. 350"
                value={price}
                onChange={(e) => setPrice(parseFloat(e.target.value) || 0)}
                className="w-full bg-transparent border-0 focus:ring-0 text-sm py-2 text-zinc-200 focus:outline-hidden font-mono"
                required
              />
            </div>
          </div>

          {/* Category selection */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 font-mono">
              Categoría del artículo *
            </label>
            <select
              id="art-category-input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 focus:outline-hidden focus:border-amber-500/55 rounded-xl px-3.5 py-2.5 text-sm text-zinc-200 cursor-pointer"
            >
              <option value="Tecnología">🔌 Tecnología</option>
              <option value="Fotografía">📷 Fotografía</option>
              <option value="Deportes">🚴 Deportes</option>
              <option value="Hogar">🏠 Hogar</option>
              <option value="Moda">👕 Moda y Calzado</option>
              <option value="Libros">📚 Libros y Papelería</option>
              <option value="Otros">📦 Otros</option>
            </select>
          </div>

          {/* Product deliver location */}
          <div className="space-y-1.5 col-span-1 md:col-span-2">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 font-mono">
              Zona de entrega / Ciudad *
            </label>
            <div className="flex bg-zinc-950/80 border border-zinc-800 focus-within:border-amber-500/55 rounded-xl px-3.5 py-1 items-center">
              <MapPin className="w-5 h-5 text-zinc-500 mr-2" />
              <input
                id="art-location-input"
                type="text"
                placeholder="Ej. Col. Chapultepec, Guadalajara o Envíos nacionales"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-transparent border-0 focus:ring-0 text-sm py-2 text-zinc-200 focus:outline-hidden"
                required
              />
            </div>
          </div>

          {/* Seller Name */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 font-mono">
              Tu Nombre / Alias de Vendedor *
            </label>
            <div className="flex bg-zinc-950/80 border border-zinc-800 focus-within:border-amber-500/55 rounded-xl px-3.5 py-1 items-center">
              <User className="w-5 h-5 text-zinc-500 mr-2" />
              <input
                id="art-seller-name-input"
                type="text"
                placeholder="Ej. Sofía Ruiz"
                value={sellerName}
                onChange={(e) => setSellerName(e.target.value)}
                className="w-full bg-transparent border-0 focus:ring-0 text-sm py-2 text-zinc-200 focus:outline-hidden"
                required
              />
            </div>
          </div>

          {/* Seller Telegram/Line/Phone for direct calls */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 font-mono">
              Número Telefónico de Vendedor *
            </label>
            <div className="flex bg-zinc-950/80 border border-zinc-800 focus-within:border-amber-500/55 rounded-xl px-3.5 py-1 items-center">
              <Phone className="w-5 h-5 text-zinc-500 mr-2" />
              <input
                id="art-seller-phone-input"
                type="tel"
                placeholder="Ej. +52 331 454 9911"
                value={sellerPhone}
                onChange={(e) => setSellerPhone(e.target.value)}
                className="w-full bg-transparent border-0 focus:ring-0 text-sm py-2 text-zinc-200 focus:outline-hidden font-mono"
                required
              />
            </div>
          </div>

          {/* Seller email */}
          <div className="space-y-1.5 col-span-1 md:col-span-2">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 font-mono">
              Tu Correo electrónico *
            </label>
            <div className="flex bg-zinc-950/80 border border-zinc-800 focus-within:border-amber-500/55 rounded-xl px-3.5 py-1 items-center">
              <Mail className="w-5 h-5 text-zinc-500 mr-2" />
              <input
                id="art-seller-email-input"
                type="email"
                placeholder="Ej. sofia.ruiz@mail.com"
                value={sellerEmail}
                onChange={(e) => setSellerEmail(e.target.value)}
                className="w-full bg-transparent border-0 focus:ring-0 text-sm py-2 text-zinc-200 focus:outline-hidden font-mono"
                required
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5 col-span-1 md:col-span-2">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 font-mono">
              Detalles y Estado físico del Artículo *
            </label>
            <textarea
              id="art-description-input"
              rows={3}
              placeholder="Especifica el estado (nuevo, usado, como nuevo), accesorios que se incluyen, marcas de uso u otros detalles que consideres necesarios..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-zinc-950/80 border border-zinc-800 focus:outline-hidden focus:border-amber-500/55 rounded-xl px-3.5 py-2.5 text-sm text-zinc-200"
              required
            ></textarea>
          </div>

          {/* Image and Template selection */}
          <div className="space-y-2 col-span-1 md:col-span-2">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 font-mono">
              Imagen del Artículo (URL)
            </label>
            
            <div className="flex bg-zinc-950/80 border border-zinc-800 focus-within:border-amber-500/55 rounded-xl px-3.5 py-1 items-center mb-2">
              <Image className="w-5 h-5 text-zinc-500 mr-2" />
              <input
                id="art-image-input"
                type="url"
                placeholder="Pega cualquier enlace público de imagen"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full bg-transparent border-0 focus:ring-0 text-sm py-2 text-zinc-200 focus:outline-hidden"
              />
            </div>

            {/* Template options */}
            <div className="space-y-1.5">
              <span className="text-[10px] text-zinc-550 block font-medium uppercase font-mono">O elige una plantilla fotografiada sugerida:</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {TEMPLATE_PRODUCT_IMAGES.map((img) => (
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
                    <div className="w-full aspect-[4/3] rounded-md overflow-hidden bg-zinc-950">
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

        </div>

        {error && (
          <p className="text-red-400 text-xs font-semibold">{error}</p>
        )}

        <div className="pt-4 border-t border-zinc-800/85 flex justify-end">
          <button
            id="create-article-submit"
            type="submit"
            className="bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 hover:brightness-110 font-bold px-6 py-2.5 rounded-xl text-xs tracking-wider shadow-lg shadow-amber-500/5 flex items-center gap-1.5 cursor-pointer uppercase font-mono"
          >
            <Check className="w-4 h-4" />
            Publicar Artículo
          </button>
        </div>

      </form>
    </div>
  );
}
