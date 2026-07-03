/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X, Tag, DollarSign, User, Phone, Mail, ArrowRight, MessageSquare, ShoppingCart, HelpCircle } from 'lucide-react';
import { Article } from '../types';

interface ArticleDetailsModalProps {
  article: Article;
  allArticles: Article[];
  onClose: () => void;
  onBuyArticle: (article: Article) => void;
  onStartChatWithSeller: (sellerId: string, sellerName: string, articleName: string, articleImage: string) => void;
  onSelectArticle: (article: Article) => void;
}

export default function ArticleDetailsModal({
  article,
  allArticles,
  onClose,
  onBuyArticle,
  onStartChatWithSeller,
  onSelectArticle
}: ArticleDetailsModalProps) {
  const [purchaseSuccess, setPurchaseSuccess] = useState<boolean>(false);

  // Requirement 8: Find articles closest in price to current article
  const similarArticles = allArticles
    .filter((o) => o.id !== article.id)
    .sort((a, b) => Math.abs(a.price - article.price) - Math.abs(b.price - article.price))
    .slice(0, 3);

  const handleBuy = () => {
    onBuyArticle(article);
    setPurchaseSuccess(true);
    setTimeout(() => {
      setPurchaseSuccess(false);
      onClose();
    }, 2500);
  };

  return (
    <div id={`article-modal-${article.id}`} className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-zinc-950 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-zinc-800/80 animate-in fade-in duration-200 text-zinc-100">
        
        {/* Header area with close button */}
        <div className="p-4 border-b border-zinc-800 flex items-center justify-between flex-shrink-0 bg-zinc-900/50">
          <div className="flex items-center gap-2">
            <span className="bg-zinc-900 text-amber-400 border border-amber-500/30 text-[10px] px-2.5 py-1 rounded-md font-bold font-mono tracking-widest uppercase">
              SELECCIÓN NEXUS
            </span>
            <span className="text-zinc-550 text-[10px] font-mono">ID: {article.id}</span>
          </div>
          <button 
            id="close-article-modal"
            onClick={onClose}
            className="text-zinc-500 hover:text-zinc-200 p-1.5 hover:bg-zinc-900 rounded-full transition-colors duration-150 cursor-pointer"
            aria-label="Cerrar modal de artículo"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content body - scrollable */}
        <div className="overflow-y-auto p-6 md:p-8 flex-1 grid grid-cols-1 md:grid-cols-2 gap-8 text-zinc-300">
          
          {/* Main Visuals & Buy Actions */}
          <div className="space-y-5 text-left">
            <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-zinc-900 shadow-xs border border-zinc-800/80">
              <img 
                src={article.image || 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80'} 
                alt={article.name} 
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-4 right-4 bg-amber-400 text-zinc-950 px-3.5 py-1.5 rounded-lg text-sm font-extrabold font-mono flex items-center">
                ${article.price.toLocaleString()} MXN
              </span>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h1 className="text-xl md:text-2xl font-serif font-bold text-zinc-100 tracking-wide leading-tight">{article.name}</h1>
              <p className="text-xs text-zinc-400 font-mono tracking-wide bg-zinc-900 inline-block px-2.5 py-1 rounded-md border border-zinc-800">
                Categoría: {article.category}
              </p>
              <p className="text-zinc-300 text-sm leading-relaxed whitespace-pre-line pt-2.5">
                {article.description}
              </p>
              <p className="text-zinc-500 text-xs italic">
                Disponible en: <span className="font-semibold text-zinc-400">{article.location}</span>
              </p>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-zinc-800/85 space-y-3">
              {purchaseSuccess ? (
                <div className="bg-zinc-950 text-amber-400 p-4 rounded-xl text-xs font-semibold border border-amber-500/20 text-center font-mono">
                  ✓ ¡Felicidades! Pedido procesado con éxito. El vendedor fue alertado.
                </div>
              ) : (
                <button
                  id={`buy-article-btn-${article.id}`}
                  onClick={handleBuy}
                  className="w-full bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 hover:brightness-110 font-bold py-3 rounded-xl shadow-lg shadow-amber-500/5 text-center flex items-center justify-center gap-2 cursor-pointer uppercase font-mono text-xs tracking-wider"
                >
                  <ShoppingCart className="w-4 h-4 text-zinc-950" />
                  Comprar o Separar este artículo
                </button>
              )}
            </div>
          </div>

          {/* Seller Profile & Similar Products Pricing (Requirement 8) */}
          <div className="space-y-6 text-left">
            
            {/* Seller Contact panel */}
            <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800">
              <h2 className="font-serif font-bold text-zinc-200 text-xs tracking-wider uppercase mb-3 flex items-center gap-1.5">
                <User className="w-4 h-4 text-amber-400" />
                Información del Vendedor
              </h2>
              <div className="space-y-2.5 text-xs text-zinc-400 font-medium">
                <div className="flex items-center justify-between">
                  <span>Nombre/Alias:</span>
                  <span className="font-bold text-zinc-200">{article.sellerName}</span>
                </div>
                <div className="flex items-center justify-between font-mono">
                  <span>Email:</span>
                  <a href={`mailto:${article.sellerEmail}`} className="text-amber-400 hover:underline">{article.sellerEmail}</a>
                </div>
                <div className="flex items-center justify-between font-mono">
                  <span>Teléfono:</span>
                  <a href={`tel:${article.sellerPhone}`} className="text-amber-400 hover:underline">{article.sellerPhone}</a>
                </div>
              </div>

              {/* Chat option with the seller */}
              <button
                id={`chat-seller-btn-${article.id}`}
                onClick={() => onStartChatWithSeller(article.sellerId, article.sellerName, article.name, article.image)}
                className="w-full mt-4 flex items-center justify-center gap-2 bg-zinc-950 hover:bg-zinc-900 text-zinc-100 border border-zinc-800 py-2 rounded-xl text-xs font-semibold cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-zinc-450" />
                Chatear con {article.sellerName}
              </button>
            </div>

            {/* Requirement 8: Similar Items in Price */}
            <div className="space-y-3">
              <h2 className="font-serif font-bold text-zinc-200 text-xs tracking-wider uppercase flex items-center gap-1.5">
                <Tag className="w-4 h-4 text-amber-400" />
                Opciones Parecidas en Precio
              </h2>
              <p className="text-[10px] text-zinc-500 uppercase font-mono">
                Encontramos artículos con rango de precio similar en la galería:
              </p>

              <div id="similar-items-container" className="space-y-2.5">
                {similarArticles.length === 0 ? (
                  <p className="text-zinc-550 text-xs italic py-2">No hay otros artículos disponibles en estos momentos.</p>
                ) : (
                  similarArticles.map((similar) => {
                    const priceDiff = Math.abs(similar.price - article.price);
                    return (
                      <div 
                        key={similar.id} 
                        id={`similar-item-${similar.id}`}
                        onClick={() => onSelectArticle(similar)}
                        className="flex gap-3 items-center p-2.5 bg-zinc-900 border border-zinc-800 hover:border-amber-500/50 cursor-pointer rounded-xl hover:bg-zinc-850/50 transition-all group"
                      >
                        <div className="w-14 h-14 rounded-lg overflow-hidden bg-zinc-950 flex-shrink-0">
                          <img 
                            src={similar.image} 
                            alt={similar.name} 
                            className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-110"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-xs font-bold text-zinc-200 truncate group-hover:text-amber-400">
                            {similar.name}
                          </h3>
                          <div className="flex gap-2 items-center text-[10px] text-zinc-500 mt-0.5 font-mono">
                            <span className="bg-zinc-950 text-zinc-300 px-1.5 py-0.5 rounded">
                              ${similar.price}
                            </span>
                            <span>• {similar.category}</span>
                          </div>
                        </div>
                        <div className="text-right flex flex-col items-end">
                          <span className="text-[9px] bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono font-bold px-1.5 py-0.5 rounded-sm">
                            {priceDiff === 0 ? 'Mismo precio' : `Difiere $${priceDiff}`}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5 text-zinc-500 mt-1 transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
