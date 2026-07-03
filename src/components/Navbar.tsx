/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Building, ShoppingCart, PlusCircle, MessageSquare, Briefcase } from 'lucide-react';

interface NavbarProps {
  activeTab: 'explore' | 'shop' | 'create' | 'messages' | 'reservations';
  setActiveTab: (tab: 'explore' | 'shop' | 'create' | 'messages' | 'reservations') => void;
  unreadChatsCount: number;
  reservationsCount: number;
}

export default function Navbar({ activeTab, setActiveTab, unreadChatsCount, reservationsCount }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800 shadow-xl shadow-black/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Brand */}
          <div className="flex items-center space-x-2.5 cursor-pointer" onClick={() => setActiveTab('explore')}>
            <div className="bg-gradient-to-br from-amber-400/20 to-amber-600/5 text-amber-400 p-2 rounded-xl flex items-center justify-center border border-amber-500/35 shadow-md shadow-amber-500/5">
              <Building className="w-5.5 h-5.5" />
            </div>
            <div>
              <span className="font-serif font-bold text-lg tracking-wide text-zinc-100 block leading-tight">
                NEXUS<span className="text-amber-400">ECOPARK</span>
              </span>
              <span className="text-[9px] font-mono uppercase tracking-widest text-zinc-400 block -mt-0.5">
                Luxury Store & Bookings
              </span>
            </div>
          </div>

          {/* Navigation Links - Desktop and Tablet */}
          <nav className="flex space-x-1 sm:space-x-2">
            <button
              id="nav-tab-explore"
              onClick={() => setActiveTab('explore')}
              className={`flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl transition-all duration-200 cursor-pointer ${
                activeTab === 'explore'
                  ? 'bg-zinc-900 border border-amber-500/30 text-amber-400 shadow-inner'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/50'
              }`}
            >
              <Building className="w-4 h-4" />
              <span className="hidden md:inline">Locales y Hoteles</span>
              <span className="md:hidden">Explorar</span>
            </button>

            <button
              id="nav-tab-shop"
              onClick={() => setActiveTab('shop')}
              className={`flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl transition-all duration-200 cursor-pointer ${
                activeTab === 'shop'
                  ? 'bg-zinc-900 border border-amber-500/30 text-amber-400 shadow-inner'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/50'
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden md:inline">Tienda Virtual</span>
              <span className="md:hidden">Tienda</span>
            </button>

            <button
              id="nav-tab-create"
              onClick={() => setActiveTab('create')}
              className={`flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl transition-all duration-200 cursor-pointer ${
                activeTab === 'create'
                  ? 'bg-zinc-900 border border-amber-500/30 text-amber-400 shadow-inner'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/50'
              }`}
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden md:inline">Centro de Control</span>
              <span className="md:hidden">Publicar</span>
            </button>

            <button
              id="nav-tab-messages"
              onClick={() => setActiveTab('messages')}
              className={`relative flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl transition-all duration-200 cursor-pointer ${
                activeTab === 'messages'
                  ? 'bg-zinc-900 border border-amber-500/30 text-amber-400 shadow-inner'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/50'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span className="hidden md:inline">Chat Privado</span>
              <span className="md:hidden">Chats</span>
              {unreadChatsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-zinc-950 text-[9px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center animate-pulse">
                  {unreadChatsCount}
                </span>
              )}
            </button>

            <button
              id="nav-tab-reservations"
              onClick={() => setActiveTab('reservations')}
              className={`relative flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl transition-all duration-200 cursor-pointer ${
                activeTab === 'reservations'
                  ? 'bg-zinc-900 border border-amber-500/30 text-amber-400 shadow-inner'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/50'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span className="hidden md:inline">Mis Reservas</span>
              <span className="md:hidden">Reservas</span>
              {reservationsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-zinc-950 text-[9px] font-bold h-4.5 min-w-[18px] px-1 rounded-full flex items-center justify-center">
                  {reservationsCount}
                </span>
              )}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
