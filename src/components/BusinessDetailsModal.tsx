/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, MapPin, Phone, Mail, Award, Key, Send, Calendar, Users, Star, MessageSquare } from 'lucide-react';
import { Business, Review } from '../types';

interface BusinessDetailsModalProps {
  business: Business;
  onClose: () => void;
  onAddReview: (businessId: string, rating: number, comment: string, userName: string) => void;
  onMakeReservation: (businessId: string, guestsCount: number, date: string, notes?: string) => void;
  onStartChat: (business: Business) => void;
}

export default function BusinessDetailsModal({
  business,
  onClose,
  onAddReview,
  onMakeReservation,
  onStartChat
}: BusinessDetailsModalProps) {
  // Review form states
  const [newRating, setNewRating] = useState<number>(5);
  const [newComment, setNewComment] = useState<string>('');
  const [newUserName, setNewUserName] = useState<string>('');
  const [reviewError, setReviewError] = useState<string>('');
  const [reviewSuccess, setReviewSuccess] = useState<boolean>(false);

  // Reservation form states
  const [reservationDate, setReservationDate] = useState<string>('');
  const [guestsCount, setGuestsCount] = useState<number>(2);
  const [notes, setNotes] = useState<string>('');
  const [reservationSuccess, setReservationSuccess] = useState<boolean>(false);
  const [reservationError, setReservationError] = useState<string>('');

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim() || !newComment.trim()) {
      setReviewError('Por favor introduce tu nombre y un comentario para la reseña.');
      return;
    }
    onAddReview(business.id, newRating, newComment.trim(), newUserName.trim());
    setNewComment('');
    setNewUserName('');
    setNewRating(5);
    setReviewError('');
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 4000);
  };

  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reservationDate) {
      setReservationError('Por favor selecciona una fecha y hora para tu reservación.');
      return;
    }
    onMakeReservation(business.id, guestsCount, reservationDate, notes.trim());
    setReservationSuccess(true);
    setReservationError('');
    setNotes('');
    setTimeout(() => setReservationSuccess(false), 5000);
  };  return (
    <div id={`business-modal-${business.id}`} className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-zinc-950 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-zinc-800/80 animate-in fade-in duration-200 text-zinc-100">
        
        {/* Banner with image and close button */}
        <div className="relative h-64 md:h-80 w-full bg-zinc-950 flex-shrink-0">
          <img 
            src={business.image || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'} 
            alt={business.name} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent"></div>
          
          <button 
            id="close-business-modal"
            onClick={onClose}
            className="absolute top-4 right-4 bg-zinc-90 w-10 h-10 flex items-center justify-center text-zinc-400 hover:text-zinc-100 p-2 rounded-full transition-colors duration-200 border border-zinc-800 backdrop-blur-md cursor-pointer"
            aria-label="Cerrar detalles del negocio"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-6 left-6 right-6 text-white text-left">
            <span className="inline-block px-3 py-1 rounded-md text-[10px] font-extrabold tracking-widest uppercase mb-2 bg-zinc-900/90 text-amber-400 border border-amber-500/35">
              {business.type === 'hotel' ? '🏨 Hotel Boutique' : '🏪 Local selecto'}
            </span>
            <h2 className="text-2xl md:text-3.5xl font-serif font-bold tracking-wide text-zinc-100">{business.name}</h2>
            <p className="text-zinc-300 text-xs mt-2 max-w-2xl line-clamp-2 md:line-clamp-none">
              {business.description}
            </p>
          </div>
        </div>

        {/* Content body - scrollable */}
        <div className="overflow-y-auto p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 text-zinc-300">
          
          {/* LEFT COLUMN: CONTACT, PROMOS & BOOKINGS */}
          <div className="md:col-span-7 space-y-6 text-left">
            
            {/* Contact Details Card */}
            <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800 space-y-3.5">
              <h3 className="font-serif font-bold text-zinc-100 text-lg border-b border-zinc-800 pb-2">
                Información de Contacto
              </h3>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-zinc-300">{business.location}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-400 flex-shrink-0" />
                <a href={`tel:${business.phone}`} className="text-sm text-zinc-350 hover:text-amber-400 transition-colors font-mono">
                  {business.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-400 flex-shrink-0" />
                <a href={`mailto:${business.email}`} className="text-sm text-zinc-350 hover:text-amber-400 transition-colors font-mono">
                  {business.email}
                </a>
              </div>

              {/* Chat action button */}
              <div className="pt-2">
                <button
                  id={`chat-owner-btn-${business.id}`}
                  onClick={() => onStartChat(business)}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-amber-550 text-zinc-950 py-2.5 rounded-xl text-xs font-extrabold uppercase font-mono shadow-md hover:brightness-110 transition-all cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-zinc-950" />
                  Escribir al Encargado (Chat Privado)
                </button>
              </div>
            </div>

            {/* Active Promotions */}
            {business.promotions && business.promotions.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-bold text-zinc-200 text-sm flex items-center gap-1.5 uppercase font-mono tracking-wider">
                  <Award className="w-5 h-5 text-amber-400" />
                  Promociones Activas Especiales
                </h3>
                <div className="space-y-2">
                  {business.promotions.map((promo, idx) => (
                    <div key={idx} className="flex gap-2.5 items-start bg-amber-500/10 p-3 rounded-xl border border-amber-500/20 text-xs text-zinc-300 font-medium">
                      <span className="bg-amber-500 text-zinc-950 rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-extrabold flex-shrink-0 mt-0.5">
                        %
                      </span>
                      <span>{promo}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Reservation Form */}
            <div className="bg-zinc-900/50 p-5 rounded-2xl border border-dashed border-zinc-800">
              <h3 className="font-serif font-semibold text-zinc-100 text-md flex items-center gap-2 mb-3">
                <Calendar className="w-5 h-5 text-amber-400" />
                Hacer Reservación en este {business.type === 'hotel' ? 'Hotel' : 'Local'}
              </h3>
              
              {reservationSuccess ? (
                <div className="bg-zinc-950 text-amber-400 p-4 rounded-xl text-xs border border-amber-500/30 font-mono space-y-1">
                  <p className="font-bold">✓ ¡Reservación agendada exitosamente!</p>
                  <p className="text-zinc-400">Puedes consultar los detalles actualizados en la pestaña "Mis Reservas" en la barra superior.</p>
                </div>
              ) : (
                <form id="reservation-form" onSubmit={handleReservationSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-455 uppercase tracking-widest font-mono mb-1">
                        Fecha y Hora
                      </label>
                      <input 
                        id="res-date"
                        type="datetime-local"
                        value={reservationDate}
                        onChange={(e) => setReservationDate(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs focus:outline-hidden focus:border-amber-500/50 font-mono text-zinc-200"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-zinc-455 uppercase tracking-widest font-mono mb-1">
                        Capacidad / Personas
                      </label>
                      <div className="flex items-center bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs">
                        <Users className="w-4 h-4 text-zinc-500 mr-2" />
                        <input 
                          id="res-guests"
                          type="number"
                          min="1"
                          max="20"
                          value={guestsCount}
                          onChange={(e) => setGuestsCount(parseInt(e.target.value) || 1)}
                          className="w-full focus:outline-hidden text-xs bg-transparent border-0 focus:ring-0 text-zinc-200"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-zinc-455 uppercase tracking-widest font-mono mb-1">
                      Peticiones Especiales (Instrucciones de reserva, check-in, etc.)
                    </label>
                    <textarea 
                      id="res-notes"
                      rows={2}
                      placeholder="Ej. Habitación piso alto con aire acondicionado, mesa de exterior en terraza, etc."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs focus:outline-hidden focus:border-amber-500/50 text-zinc-200 placeholder-zinc-600"
                    ></textarea>
                  </div>

                  {reservationError && (
                    <p className="text-red-400 text-xs font-medium">{reservationError}</p>
                  )}

                  <button
                    id="submit-reservation"
                    type="submit"
                    className="w-full bg-zinc-100 hover:bg-zinc-200 text-zinc-950 font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider cursor-pointer font-mono"
                  >
                    Confirmar Reservación
                  </button>
                </form>
              )}
            </div>

          </div>

          {/* RIGHT COLUMN: REVIEWS FEEDBACK */}
          <div className="md:col-span-5 space-y-6 text-left">
            
            {/* Star Metrics Header */}
            <div>
              <h3 className="font-serif font-bold text-zinc-150 text-lg border-b border-zinc-800 pb-2 flex items-center justify-between">
                <span>Reseñas de Usuarios</span>
                <span className="flex items-center gap-1 text-amber-400 text-xs font-bold bg-zinc-900 px-2 py-1 rounded-lg border border-zinc-800 font-mono">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  {business.rating.toFixed(1)} / 5.0
                </span>
              </h3>
            </div>

            {/* Leave a review interactive segment */}
            <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800 space-y-4">
              <h4 className="font-serif font-bold text-zinc-100 text-xs uppercase tracking-wider">
                Escribe tu Experiencia
              </h4>
              
              {reviewSuccess ? (
                <div className="bg-zinc-950 text-amber-400 p-3 rounded-xl text-xs font-medium border border-amber-500/20">
                  Reseña de usuario publicada con éxito. ¡Gracias por participar!
                </div>
              ) : (
                <form id="review-form" onSubmit={handleReviewSubmit} className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-zinc-400 mb-1 uppercase tracking-widest font-mono">
                      Tu Nombre Completo / Apodo
                    </label>
                    <input 
                      id="rev-username"
                      type="text"
                      placeholder="Ej. Juan Pérez"
                      value={newUserName}
                      onChange={(e) => setNewUserName(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 focus:outline-hidden focus:border-amber-500/50"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-zinc-400 mb-1 uppercase tracking-widest font-mono">
                      Calificación (Elige tus Estrellas)
                    </label>
                    <div className="flex gap-1.5 mt-1">
                      {[1, 2, 3, 4, 5].map((starIdx) => (
                        <button
                          key={starIdx}
                          id={`star-${starIdx}`}
                          type="button"
                          onClick={() => setNewRating(starIdx)}
                          className="focus:outline-hidden transition-transform duration-100 active:scale-125 cursor-pointer"
                        >
                          <Star className={`w-6 h-6 ${
                            starIdx <= newRating 
                              ? 'text-amber-400 fill-amber-405' 
                              : 'text-zinc-800'
                          }`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-zinc-400 mb-1 uppercase tracking-widest font-mono">
                      Escribe tu comentario detallado
                    </label>
                    <textarea 
                      id="rev-comment"
                      rows={2.5}
                      placeholder="Cuéntale a otros qué tal estuvo la atención, el precio o el lugar..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-xs text-zinc-200 focus:outline-hidden focus:border-amber-500/50 placeholder-zinc-600"
                    ></textarea>
                  </div>

                  {reviewError && (
                    <p className="text-red-400 text-[10px] font-medium">{reviewError}</p>
                  )}

                  <button
                    id="submit-review"
                    type="submit"
                    className="w-full bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 font-bold py-2 rounded-xl text-xs hover:brightness-110 transition-all uppercase tracking-wider cursor-pointer font-mono"
                  >
                    Publicar Reseña
                  </button>
                </form>
              )}
            </div>

            {/* List of current reviews */}
            <div className="space-y-3.5 max-h-72 overflow-y-auto pr-1">
              {business.reviews.length === 0 ? (
                <p className="text-zinc-500 text-xs italic text-center py-4">Aún no hay reseñas registradas para este negocio. ¡Sé el primero!</p>
              ) : (
                business.reviews.map((rev) => (
                  <div key={rev.id} id={`review-card-${rev.id}`} className="bg-zinc-900 p-3.5 rounded-xl border border-zinc-800 space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-zinc-200 text-xs">{rev.userName}</span>
                      <span className="text-[10px] text-zinc-500 font-mono">{rev.date}</span>
                    </div>
                    
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((starIdx) => (
                        <Star key={starIdx} className={`w-3 h-3 ${
                          starIdx <= rev.rating ? 'text-amber-400 fill-amber-400 text-amber-400' : 'text-zinc-800'
                        }`} />
                      ))}
                    </div>

                    <p className="text-xs text-zinc-400 italic bg-zinc-950 p-2.5 rounded-lg border border-zinc-830/40">
                      "{rev.comment}"
                    </p>
                  </div>
                ))
              )}
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
