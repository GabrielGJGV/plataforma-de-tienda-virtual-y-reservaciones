/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Building, Hotel, ShoppingCart, PlusCircle, MessageSquare, Briefcase, 
  Search, Star, MapPin, Tag, ArrowRight, Layers, Sparkles, Filter, 
  Trash2, Phone, Mail, Clock, ShoppingBag, ArrowUpRight
} from 'lucide-react';
import { Business, Article, Chat, Reservation, Review, Message } from './types';
import { INITIAL_BUSINESSES, INITIAL_ARTICLES, INITIAL_CHATS } from './data';

import Navbar from './components/Navbar';
import BusinessDetailsModal from './components/BusinessDetailsModal';
import ArticleDetailsModal from './components/ArticleDetailsModal';
import CreateBusinessForm from './components/CreateBusinessForm';
import CreateArticleForm from './components/CreateArticleForm';
import ChatsList from './components/ChatsList';

// Framer Motion premium layout transition/stagger configurations
const gridContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

const cardItemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15
    }
  }
};

export default function App() {
  // Sync core state with LocalStorage for flawless persistent operation
  const [businesses, setBusinesses] = useState<Business[]>(() => {
    const saved = localStorage.getItem('nexus_businesses');
    return saved ? JSON.parse(saved) : INITIAL_BUSINESSES;
  });

  const [articles, setArticles] = useState<Article[]>(() => {
    const saved = localStorage.getItem('nexus_articles');
    return saved ? JSON.parse(saved) : INITIAL_ARTICLES;
  });

  const [chats, setChats] = useState<Chat[]>(() => {
    const saved = localStorage.getItem('nexus_chats');
    return saved ? JSON.parse(saved) : INITIAL_CHATS;
  });

  const [reservations, setReservations] = useState<Reservation[]>(() => {
    const saved = localStorage.getItem('nexus_reservations');
    return saved ? JSON.parse(saved) : [];
  });

  // Navigation states
  const [activeTab, setActiveTab] = useState<'explore' | 'shop' | 'create' | 'messages' | 'reservations'>('explore');
  
  // Selection models for display (Requirement 7 & 8)
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  
  // Active chat channel
  const [activeChatId, setActiveChatId] = useState<string | null>(null);

  // Search and Category filters
  const [searchQuery, setSearchQuery] = useState('');
  const [exploreFilter, setExploreFilter] = useState<'all' | 'hotel' | 'local'>('all');
  const [shopCategoryFilter, setShopCategoryFilter] = useState<string>('all');
  const [shopSearchQuery, setShopSearchQuery] = useState('');

  // Save to LocalStorage whenever state modifies
  useEffect(() => {
    localStorage.setItem('nexus_businesses', JSON.stringify(businesses));
  }, [businesses]);

  useEffect(() => {
    localStorage.setItem('nexus_articles', JSON.stringify(articles));
  }, [articles]);

  useEffect(() => {
    localStorage.setItem('nexus_chats', JSON.stringify(chats));
  }, [chats]);

  useEffect(() => {
    localStorage.setItem('nexus_reservations', JSON.stringify(reservations));
  }, [reservations]);

  // Handle created business (Requirement 2)
  const handleCreateBusiness = (newBiz: Omit<Business, 'id' | 'reviews' | 'rating'>) => {
    const formatted: Business = {
      ...newBiz,
      id: `b_${Date.now()}`,
      reviews: [],
      rating: 5.0, // initial default perfect rating
      ownerId: 'currentUser'
    };
    setBusinesses(prev => [formatted, ...prev]);
  };

  // Handle created article (Requirement 5)
  const handleCreateArticle = (newArt: Omit<Article, 'id' | 'sellerId'>) => {
    const formatted: Article = {
      ...newArt,
      id: `a_${Date.now()}`,
      sellerId: `seller_${Date.now()}`, // uniquely identifies chat threads
      ownerId: 'currentUser'
    };
    setArticles(prev => [formatted, ...prev]);
  };

  // Handle star review submission (Requirement 3)
  const handleAddReview = (businessId: string, rating: number, comment: string, userName: string) => {
    setBusinesses(prev => {
      return prev.map(b => {
        if (b.id === businessId) {
          const newReview: Review = {
            id: `r_${Date.now()}`,
            userName,
            rating,
            comment,
            date: new Date().toISOString().split('T')[0]
          };
          const updatedReviews = [newReview, ...b.reviews];
          const avgRating = updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length;
          
          const updatedBiz = {
            ...b,
            reviews: updatedReviews,
            rating: parseFloat(avgRating.toFixed(1))
          };

          // Also update selected business modal state
          if (selectedBusiness && selectedBusiness.id === businessId) {
            setSelectedBusiness(updatedBiz);
          }

          return updatedBiz;
        }
        return b;
      });
    });
  };

  // Handle reservation scheduler (Requirement 1)
  const handleMakeReservation = (businessId: string, guestsCount: number, date: string, notes?: string) => {
    const target = businesses.find(b => b.id === businessId);
    if (!target) return;

    const newRes: Reservation = {
      id: `res_${Date.now()}`,
      targetId: businessId,
      targetName: target.name,
      targetImage: target.image,
      type: target.type,
      date,
      guestsCount,
      notes,
      status: 'confirmed'
    };

    setReservations(prev => [newRes, ...prev]);
  };

  // Cancel reservation
  const handleCancelReservation = (resId: string) => {
    setReservations(prev => prev.filter(r => r.id !== resId));
  };

  // Buy or separate article (Requirement 5)
  const handleBuyArticle = (article: Article) => {
    // Simulates payment processing, can also alert seller via private chat automatically
    const buyerChatId = `chat_${article.id}_checkout`;
    
    // Create automatic checkout notification chat
    setChats(prev => {
      const exists = prev.find(c => c.id === buyerChatId);
      if (exists) return prev;

      const automatedInitChat: Chat = {
        id: buyerChatId,
        targetId: article.sellerId,
        targetName: `${article.sellerName} (Compra - ${article.name})`,
        targetType: 'article',
        image: article.image,
        messages: [
          {
            id: `m_sys_1`,
            sender: 'buyer',
            text: `¡Hola! He reservado tu artículo "${article.name}" por $${article.price} MXN. ¿Cómo coordinamos el pago y la entrega?`,
            timestamp: new Date().toISOString()
          },
          {
            id: `m_sys_2`,
            sender: 'seller',
            text: `¡Hola! Excelente elección de artículo. Agradezco tu preferencia. Me pongo en contacto contigo de inmediato para gestionar los detalles de entrega en ${article.location}.`,
            timestamp: new Date().toISOString()
          }
        ]
      };
      return [automatedInitChat, ...prev];
    });
  };

  // Initialize Private Chat with Business Owner or Seller (Requirement 4)
  const handleStartChatWithBusiness = (business: Business) => {
    const chatId = `chat_${business.id}`;
    
    setChats(prev => {
      const exists = prev.find(c => c.id === chatId);
      if (exists) return prev;

      const newChat: Chat = {
        id: chatId,
        targetId: business.id,
        targetName: `${business.name} (Encargado)`,
        targetType: business.type,
        image: business.image,
        messages: [
          {
            id: `minit_${Date.now()}`,
            sender: 'seller',
            text: `¡Hola! Bienvenido al canal oficial de atención privada de ${business.name}. ¿Tienes alguna duda sobre nuestras habitaciones, menús, ubicaciones o promociones especiales? Escríbenos y te responderemos inmediatamente.`,
            timestamp: new Date().toISOString()
          }
        ]
      };
      return [newChat, ...prev];
    });

    setSelectedBusiness(null); // close modal
    setActiveChatId(chatId);
    setActiveTab('messages');
  };

  const handleStartChatWithSeller = (sellerId: string, sellerName: string, articleName: string, articleImage: string) => {
    const chatId = `chat_${sellerId}`;

    setChats(prev => {
      const exists = prev.find(c => c.id === chatId);
      if (exists) return prev;

      const newChat: Chat = {
        id: chatId,
        targetId: sellerId,
        targetName: `${sellerName} (Vendedor - ${articleName})`,
        targetType: 'article',
        image: articleImage,
        messages: [
          {
            id: `minit_${Date.now()}`,
            sender: 'buyer',
            text: `Hola ${sellerName}, me interesa mucho tu artículo "${articleName}". ¿Sigue disponible para trato inmediato?`,
            timestamp: new Date().toISOString()
          },
          {
            id: `mreply_${Date.now()}`,
            sender: 'seller',
            text: `¡Hola! Sí claro, se encuentra en excelente estado y listo para entrega. ¿De qué zona te comunicas?`,
            timestamp: new Date().toISOString()
          }
        ]
      };
      return [newChat, ...prev];
    });

    setSelectedArticle(null); // close modal
    setActiveChatId(chatId);
    setActiveTab('messages');
  };

  // Submits a message to an active chat
  const handleSendMessage = (chatId: string, text: string, sender: 'buyer' | 'seller') => {
    setChats(prev => {
      return prev.map(c => {
        if (c.id === chatId) {
          const newMsg: Message = {
            id: `msg_${Date.now()}`,
            sender,
            text,
            timestamp: new Date().toISOString()
          };
          return {
            ...c,
            messages: [...c.messages, newMsg],
            unread: sender === 'seller' // trigger unread dot for user if response is from business
          };
        }
        return c;
      });
    });
  };

  // Remove self-listed item or store for easy sandbox reset
  const handleRemoveBusiness = (id: string) => {
    setBusinesses(prev => prev.filter(b => b.id !== id));
  };

  const handleRemoveArticle = (id: string) => {
    setArticles(prev => prev.filter(a => a.id !== id));
  };


  // --- FILTERS LOGIC ---
  const filteredBusinesses = businesses.filter(b => {
    const matchesSearch = b.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          b.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (exploreFilter === 'all') return matchesSearch;
    return b.type === exploreFilter && matchesSearch;
  });

  const filteredArticles = articles.filter(a => {
    const matchesSearch = a.name.toLowerCase().includes(shopSearchQuery.toLowerCase()) || 
                          a.description.toLowerCase().includes(shopSearchQuery.toLowerCase()) ||
                          a.location.toLowerCase().includes(shopSearchQuery.toLowerCase());
    
    if (shopCategoryFilter === 'all') return matchesSearch;
    return a.category === shopCategoryFilter && matchesSearch;
  });

  const unreadChatsCount = chats.filter(c => c.unread).length;
  const categoriesList = Array.from(new Set(articles.map(a => a.category)));

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100 antialiased flex flex-col selection:bg-amber-500 selection:text-zinc-950">
      
      {/* Dynamic Header & Navbar links */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          // clear unread chats badge if opening chat tab
          if (tab === 'messages' && activeChatId) {
            setChats(prev => prev.map(c => c.id === activeChatId ? { ...c, unread: false } : c));
          }
        }} 
        unreadChatsCount={unreadChatsCount}
        reservationsCount={reservations.length}
      />

      {/* Primary Banner Splash (Explore Tab) */}
      {activeTab === 'explore' && (
        <div className="bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 text-white py-14 px-4 border-b border-zinc-800/80 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-zinc-700/5 rounded-full blur-2xl -ml-20 -mb-20"></div>
          
          <div className="max-w-7xl mx-auto text-center space-y-4 relative z-10">
            <span className="bg-gradient-to-r from-amber-400 to-amber-600 text-zinc-950 text-[10px] px-3.5 py-1 rounded-full font-bold tracking-widest uppercase">
              ✨ PORTAL EXCLUSIVO DE RESERVACIONES
            </span>
            <h1 className="text-3xl md:text-5xl font-serif font-semibold tracking-wide text-zinc-100">
              Hospedajes & Comercios Selectos
            </h1>
            <p className="text-zinc-400 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
              Reserva de manera directa o agenda una visita en los mejores hoteles boutique y establecimientos de la zona. Explora, chatea y califica con total transparencia.
            </p>
          </div>
        </div>
      )}

      {/* Main Container Core */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        
        {/* TAB 1: EXPLORAR LOCALES Y HOTELES */}
        {activeTab === 'explore' && (
          <div className="space-y-6">
            
            {/* Search, Filter controls */}
            <div className="bg-zinc-900/90 p-4 rounded-2xl border border-zinc-800/95 shadow-xl flex flex-col md:flex-row gap-4 items-center justify-between">
              
              {/* Filter Toggles (Requirement 1: Choose Hotels or Locals) */}
              <div className="flex bg-zinc-950 p-1.5 rounded-xl w-full md:w-auto border border-zinc-850">
                <button
                  id="tab-filter-all"
                  onClick={() => setExploreFilter('all')}
                  className={`flex-1 md:flex-none px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    exploreFilter === 'all'
                      ? 'bg-zinc-805 text-amber-400 border border-zinc-800 shadow-sm'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Ver Todos
                </button>
                <button
                  id="tab-filter-hotels"
                  onClick={() => setExploreFilter('hotel')}
                  className={`flex-1 md:flex-none px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    exploreFilter === 'hotel'
                      ? 'bg-amber-500 text-zinc-950 shadow-md'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <Hotel className="w-3.5 h-3.5" />
                  🏨 Hoteles
                </button>
                <button
                  id="tab-filter-locals"
                  onClick={() => setExploreFilter('local')}
                  className={`flex-1 md:flex-none px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    exploreFilter === 'local'
                      ? 'bg-amber-450 text-zinc-950 shadow-md'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <Building className="w-3.5 h-3.5" />
                  🏪 Locales
                </button>
              </div>

              {/* Text Search input */}
              <div className="relative w-full md:max-w-md flex items-center bg-zinc-950 border border-zinc-800 focus-within:border-amber-500/50 rounded-xl px-3 py-1">
                <Search className="w-4 h-4 text-zinc-500 mr-2" />
                <input
                  id="biz-search-input"
                  type="text"
                  placeholder="Buscar por nombre, oferta, ciudad..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-0 focus:ring-0 text-xs text-zinc-250 py-1.5 focus:outline-hidden"
                />
              </div>

            </div>

            {/* Grid of Results */}
            {filteredBusinesses.length === 0 ? (
              <div className="text-center py-12 bg-zinc-900 rounded-2xl border border-zinc-800 p-8 space-y-3">
                <div className="bg-zinc-950 w-12 h-12 rounded-full flex items-center justify-center mx-auto text-zinc-500">
                  <Layers className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-zinc-300 text-md">No se encontraron negocios</h3>
                <p className="text-xs text-zinc-500">
                  Intenta cambiar el término de búsqueda o registra tu propio negocio haciendo clic en "Centro de Control".
                </p>
              </div>
            ) : (
              <motion.div 
                id="businesses-grid" 
                variants={gridContainerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {filteredBusinesses.map((b) => (
                  <motion.div
                     key={b.id}
                     id={`business-card-${b.id}`}
                     onClick={() => setSelectedBusiness(b)}
                     variants={cardItemVariants}
                     className="bg-zinc-900 hover:bg-zinc-900/90 rounded-2xl border border-zinc-800/80 overflow-hidden shadow-md hover:shadow-xl hover:border-amber-500/30 transition-all duration-300 flex flex-col group cursor-pointer"
                  >
                    {/* Card Cover (Requirement 6 & 7) */}
                    <div className="relative aspect-[4/3] w-full bg-zinc-950 overflow-hidden">
                      <img
                        src={b.image}
                        alt={b.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
                      
                      <span className={`absolute top-3 left-3 px-2 py-0.5 rounded text-[9px] font-extrabold tracking-wider uppercase shadow-md ${
                        b.type === 'hotel' ? 'bg-zinc-900 text-amber-400 border border-amber-500/30' : 'bg-amber-500 text-zinc-950'
                      }`}>
                        {b.type === 'hotel' ? '🏨 Hotel' : '🏪 Local'}
                      </span>

                      {/* Display Rating overlay */}
                      <span className="absolute bottom-3 left-3 bg-zinc-950/90 backdrop-blur-md text-zinc-200 text-[10px] font-bold px-2 py-1 rounded border border-zinc-800 flex items-center gap-1 font-mono">
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        {b.rating.toFixed(1)} ({b.reviews.length})
                      </span>
                    </div>

                    {/* Card Content */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div className="space-y-1.5">
                        <h3 className="font-serif font-semibold text-zinc-100 text-sm group-hover:text-amber-400 transition-colors line-clamp-1">
                          {b.name}
                        </h3>
                        <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                          {b.description}
                        </p>
                      </div>

                      <div className="pt-3.5 border-t border-zinc-800/60 mt-4 flex items-center justify-between text-[11px]">
                        <span className="text-zinc-500 flex items-center gap-1 font-medium truncate max-w-[130px]">
                          <MapPin className="w-3.5 h-3.5 text-zinc-600 flex-shrink-0" />
                          {b.location}
                        </span>
                        
                        <span className="text-amber-400 font-bold flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                          Ver y Reservar <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

          </div>
        )}

        {/* TAB 2: TIENDA VIRTUAL (MARKETPLACE) */}
        {activeTab === 'shop' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            
            {/* Store introduction bar */}
            <div className="bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 p-6 md:p-8 rounded-2xl border border-zinc-850 text-white relative overflow-hidden flex flex-col md:flex-row gap-6 items-center justify-between shadow-2xl">
              <div className="absolute top-0 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl -ml-20 -mt-20"></div>
              <div className="relative z-10 space-y-2">
                <span className="bg-amber-500 text-zinc-950 text-[9px] font-extrabold px-2.5 py-0.5 rounded uppercase tracking-widest">
                  🛒 COMPRA Y VENTA SEGURA
                </span>
                <h1 className="text-2xl md:text-3xl font-serif font-semibold tracking-wide text-zinc-100 leading-tight">
                  Tianguis Virtual Premium
                </h1>
                <p className="text-zinc-400 text-xs max-w-xl">
                  Encuentra los precios más competitivos y exclusivos publicados por miembros de la red. Interactúa con las imágenes para recomendarte ofertas de similar valor.
                </p>
              </div>

              {/* Trigger list product button */}
              <button
                id="shop-tab-trigger-create"
                onClick={() => setActiveTab('create')}
                className="relative z-10 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer uppercase shadow-lg shadow-amber-500/10 selection:bg-zinc-950"
              >
                <PlusCircle className="w-4 h-4" />
                Vender mi Artículo
              </button>
            </div>

            {/* Filter categories & Search bars */}
            <div className="bg-zinc-900/90 p-4 rounded-2xl border border-zinc-800 shadow-xl flex flex-col md:flex-row gap-4 items-center justify-between">
              
              {/* Category selector pill view */}
              <div className="flex gap-2.5 overflow-x-auto pb-1 max-w-full w-full md:w-auto scrollbar-none">
                <button
                  id="category-pill-all"
                  onClick={() => setShopCategoryFilter('all')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
                    shopCategoryFilter === 'all'
                      ? 'bg-amber-500 text-zinc-950'
                      : 'bg-zinc-955 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'
                  }`}
                >
                  Todas las categorías
                </button>
                {categoriesList.map((cat) => (
                  <button
                    key={cat}
                    id={`category-pill-${cat}`}
                    onClick={() => setShopCategoryFilter(cat)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
                      shopCategoryFilter === cat
                        ? 'bg-amber-400 text-zinc-950'
                        : 'bg-zinc-955 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Text Search Bar for Shop items */}
              <div className="relative w-full md:max-w-xs flex items-center bg-zinc-950 border border-zinc-800 focus-within:border-amber-500/50 rounded-xl px-3 py-1">
                <Search className="w-4 h-4 text-zinc-500 mr-2" />
                <input
                  id="shop-search-input"
                  type="text"
                  placeholder="Buscar ofertas..."
                  value={shopSearchQuery}
                  onChange={(e) => setShopSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-0 focus:ring-0 text-xs text-zinc-250 py-1.5 focus:outline-hidden"
                />
              </div>

            </div>

            {/* Catalog Grid results */}
            {filteredArticles.length === 0 ? (
              <div className="text-center py-12 bg-zinc-900 rounded-2xl border border-zinc-800 p-8 space-y-3">
                <div className="bg-zinc-950 w-12 h-12 rounded-full flex items-center justify-center mx-auto text-zinc-500">
                  <ShoppingBag className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-zinc-300 text-md">Catálogo vacío</h3>
                <p className="text-xs text-zinc-500">
                  Ningún artículo corresponde a los filtros aplicados. ¿Por qué no publicas el tuyo ahora mismo?
                </p>
              </div>
            ) : (
              <motion.div 
                id="articles-catalog-grid" 
                variants={gridContainerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
              >
                {filteredArticles.map((art) => (
                  <motion.div
                    key={art.id}
                    id={`article-card-${art.id}`}
                    onClick={() => setSelectedArticle(art)}
                    variants={cardItemVariants}
                    className="bg-zinc-900 rounded-2xl border border-zinc-800/80 overflow-hidden shadow-md hover:shadow-xl hover:border-amber-500/35 transition-all duration-300 flex flex-col group cursor-pointer"
                  >
                    {/* Photo area (Requirement 6 & 8) */}
                    <div className="relative aspect-square w-full bg-zinc-950 overflow-hidden">
                      <img 
                        src={art.image} 
                        alt={art.name} 
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute bottom-3 right-3 bg-zinc-950/90 text-amber-400 font-mono font-extrabold text-xs px-2.5 py-1 rounded border border-zinc-800">
                        ${art.price.toLocaleString()} MXN
                      </span>
                      <span className="absolute top-3 left-3 bg-zinc-900/90 backdrop-blur-md text-zinc-200 text-[10px] font-bold px-2.5 py-0.5 rounded border border-zinc-800">
                        {art.category}
                      </span>
                    </div>

                    {/* Meta area */}
                    <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-1">
                        <h3 className="font-semibold text-zinc-100 text-sm group-hover:text-amber-400 line-clamp-1 transition-colors">
                          {art.name}
                        </h3>
                        <p className="text-xs text-zinc-400 line-clamp-2">
                          {art.description}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-zinc-800/40 flex justify-between items-center text-[10px] font-medium text-zinc-500">
                        <span className="truncate max-w-[120px]">{art.location}</span>
                        <span className="text-amber-400 font-bold uppercase tracking-wider flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                          Similares <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

          </div>
        )}

        {/* TAB 3: REGISTRO DE NEGOCIOS Y ARTÍCULOS (CREATION HUB) */}
        {activeTab === 'create' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: Register forms */}
              <div className="lg:col-span-8 space-y-8">
                
                {/* Form choice section */}
                <CreateBusinessForm onCreate={handleCreateBusiness} />
                <CreateArticleForm onCreate={handleCreateArticle} />

              </div>

              {/* Right Column: Manage self published listings (Requirement 2 & 5) */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Self registered businesses feedback panel */}
                <div className="bg-zinc-900 text-white rounded-2xl p-5 border border-zinc-805 shadow-xl space-y-4">
                  <h3 className="font-serif font-bold text-sm tracking-wide uppercase flex items-center gap-1.5 border-b border-zinc-800 pb-2 text-amber-400">
                    <Building className="w-4.5 h-4.5" />
                    Mis Negocios Registrados
                  </h3>
                  
                  {businesses.filter(b => b.ownerId === 'currentUser').length === 0 ? (
                    <p className="text-xs text-zinc-450 italic py-2">
                      Aún no has registrado ningún local u hotel en esta sesión. Introduce datos en el formulario de la izquierda.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {businesses.filter(b => b.ownerId === 'currentUser').map((myBiz) => (
                        <div key={myBiz.id} className="flex gap-3 bg-zinc-950 p-2.5 rounded-xl items-center border border-zinc-800 justify-between">
                          <div className="flex gap-2 items-center min-w-0">
                            <img src={myBiz.image} alt={myBiz.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" referrerPolicy="no-referrer" />
                            <div className="min-w-0">
                              <h4 className="text-xs font-bold truncate text-zinc-200">{myBiz.name}</h4>
                              <p className="text-[10px] text-zinc-500 capitalize">{myBiz.location}</p>
                            </div>
                          </div>
                          <button
                            onClick={() => handleRemoveBusiness(myBiz.id)}
                            className="text-red-400 hover:text-red-300 hover:bg-white/5 p-1.5 rounded-lg transition-colors cursor-pointer"
                            title="Eliminar registro"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Self registered articles for sale panel */}
                <div className="bg-zinc-900 rounded-2xl p-5 border border-zinc-805 shadow-xl space-y-4">
                  <h3 className="font-serif font-bold text-sm tracking-wide uppercase flex items-center gap-1.5 border-b border-zinc-800 pb-2 text-amber-400">
                    <ShoppingCart className="w-4.5 h-4.5" />
                    Mis Artículos en Venta
                  </h3>
                  
                  {articles.filter(a => a.ownerId === 'currentUser').length === 0 ? (
                    <p className="text-xs text-zinc-450 italic py-2">
                      No has puesto artículos a la venta todavía. Rellena el formulario en la izquierda.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {articles.filter(a => a.ownerId === 'currentUser').map((myArt) => (
                        <div key={myArt.id} className="flex gap-3 bg-zinc-950 p-2.5 rounded-xl items-center border border-zinc-800 justify-between">
                          <div className="flex gap-2 items-center min-w-0">
                            <img src={myArt.image} alt={myArt.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" referrerPolicy="no-referrer" />
                            <div className="min-w-0">
                              <h4 className="text-xs font-bold truncate text-zinc-200">{myArt.name}</h4>
                              <p className="text-[10px] text-amber-400 font-mono font-bold">${myArt.price} MXN</p>
                            </div>
                          </div>
                          <button
                            onClick={() => handleRemoveArticle(myArt.id)}
                            className="text-red-400 hover:text-red-300 hover:bg-white/5 p-1.5 rounded-lg transition-colors cursor-pointer"
                            title="Remover listado"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>

            </div>

          </div>
        )}

        {/* TAB 4: MENSAJES PRIVADOS (CHATS HUB) */}
        {activeTab === 'messages' && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <ChatsList 
              chats={chats}
              activeChatId={activeChatId}
              onSelectChat={(id) => {
                setActiveChatId(id);
                // mark as read when clicked
                setChats(prev => prev.map(c => c.id === id ? { ...c, unread: false } : c));
              }}
              onSendMessage={handleSendMessage}
            />
          </div>
        )}

        {/* TAB 5: MIS RESERVACIONES REALIZADAS */}
        {activeTab === 'reservations' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            
            <div className="bg-zinc-900 p-6 md:p-8 rounded-2xl border border-zinc-800 space-y-2">
              <h1 className="text-xl md:text-2xl font-serif font-semibold text-zinc-100 flex items-center gap-2">
                <Briefcase className="w-6 h-6 text-amber-400" />
                Mis Reservas Activas ({reservations.length})
              </h1>
              <p className="text-xs text-zinc-450">
                Lleva un registro de los hoteles boutique o establecimientos que has agendado para tus próximas visitas.
              </p>
            </div>

            {reservations.length === 0 ? (
              <div className="text-center py-12 bg-zinc-900 rounded-2xl border border-zinc-800 p-8 space-y-4">
                <div className="bg-zinc-950 w-14 h-14 rounded-full flex items-center justify-center mx-auto text-zinc-600">
                  <Clock className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-semibold text-zinc-300 text-sm">No tienes reservaciones agendadas</h3>
                  <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                    Ve a la pestaña "Locales y Hoteles", selecciona cualquier establecimiento y agenda una visita inmediatamente.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('explore')}
                  className="bg-amber-500 text-zinc-950 font-bold py-2.5 px-5 rounded-xl text-xs hover:bg-amber-450 transition cursor-pointer"
                >
                  Explorar Establecimientos
                </button>
              </div>
            ) : (
              <div id="reservations-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {reservations.map((res) => (
                  <div key={res.id} id={`reservation-card-${res.id}`} className="bg-zinc-900 rounded-2xl border border-zinc-800 shadow-lg overflow-hidden flex flex-col justify-between">
                    
                    <div className="p-5 space-y-4">
                      {/* Reservation Header */}
                      <div className="flex gap-3 items-center">
                        <img src={res.targetImage} alt={res.targetName} className="w-12 h-12 rounded-xl object-cover border border-zinc-800" referrerPolicy="no-referrer" />
                        <div className="min-w-0">
                          <h3 className="font-bold text-sm text-zinc-105 truncate">{res.targetName}</h3>
                          <span className={`inline-block px-2 py-0.5 rounded text-[8px] font-bold uppercase mt-1 ${
                            res.type === 'hotel' ? 'bg-zinc-950 text-amber-400 border border-amber-500/20' : 'bg-amber-500 text-zinc-950'
                          }`}>
                            {res.type === 'hotel' ? '🏨 Hospedaje' : '🏪 Local comercial'}
                          </span>
                        </div>
                      </div>

                      {/* Info lines */}
                      <div className="space-y-2.5 pt-2 border-t border-zinc-800/50 text-xs text-zinc-400">
                        <div className="flex justify-between items-center">
                          <span className="text-zinc-500">Fecha programada:</span>
                          <span className="font-bold text-zinc-250 font-mono">
                            {new Date(res.date).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-zinc-500">Invitados o personas:</span>
                          <span className="font-bold text-zinc-250">{res.guestsCount} personas</span>
                        </div>
                        {res.notes && (
                          <div className="p-2.5 bg-zinc-950 rounded-lg text-[11px] italic text-zinc-450 border border-zinc-850">
                            Peticiones: "{res.notes}"
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="p-4 bg-zinc-950/80 border-t border-zinc-800/60 flex justify-between items-center">
                      <span className="text-[9px] bg-amber-500/15 text-amber-450 border border-amber-500/20 font-bold px-2 py-1 rounded">
                        ✓ Reservado
                      </span>
                      <button
                        onClick={() => handleCancelReservation(res.id)}
                        className="text-red-450 hover:text-red-400 font-bold text-xs flex items-center gap-1.5 hover:bg-red-500/5 py-1.5 px-3 rounded-lg transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Cancelar Reserva
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            )}

          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-zinc-950 text-zinc-400 border-t border-zinc-850 py-8 mt-12 flex-shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <div className="text-center md:text-left space-y-1">
            <p className="font-serif font-bold text-sm text-zinc-100 tracking-wider">NEXUS ECOPARK</p>
            <p className="text-zinc-500">Portal exclusivo para fomento hotelero, comercial y artesanal de alta categoría.</p>
          </div>
          <p className="text-zinc-600 font-mono text-[9px]">
            © {new Date().getFullYear()} NexusEcopark. Creado para AI Studio. Todos los derechos reservados.
          </p>
        </div>
      </footer>

      {/* ================= MODALS REGISTRATION ================= */}
      {selectedBusiness && (
        <BusinessDetailsModal 
          business={selectedBusiness}
          onClose={() => setSelectedBusiness(null)}
          onAddReview={handleAddReview}
          onMakeReservation={handleMakeReservation}
          onStartChat={handleStartChatWithBusiness}
        />
      )}

      {selectedArticle && (
        <ArticleDetailsModal 
          article={selectedArticle}
          allArticles={articles}
          onClose={() => setSelectedArticle(null)}
          onBuyArticle={handleBuyArticle}
          onStartChatWithSeller={handleStartChatWithSeller}
          onSelectArticle={(similar) => setSelectedArticle(similar)}
        />
      )}

    </div>
  );
}
