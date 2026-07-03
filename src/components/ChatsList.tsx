/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, Phone, Mail, User, Info, MessageCircle, Clock } from 'lucide-react';
import { Chat, Message } from '../types';

interface ChatsListProps {
  chats: Chat[];
  activeChatId: string | null;
  onSelectChat: (chatId: string) => void;
  onSendMessage: (chatId: string, text: string, sender: 'buyer' | 'seller') => void;
}

export default function ChatsList({ chats, activeChatId, onSelectChat, onSendMessage }: ChatsListProps) {
  const [typedMessage, setTypedMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeChat = chats.find((c) => c.id === activeChatId);

  // Auto scroll to bottom when message log changes
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeChat?.messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim() || !activeChatId) return;

    const userText = typedMessage.trim();
    onSendMessage(activeChatId, userText, 'buyer');
    setTypedMessage('');

    // Requirement 4 & 7: Simulate real-time response from store manager or article seller
    setTimeout(() => {
      let automatedText = '¡Hola! He recibido tu mensaje. Con gusto revisaré tu petición a la brevedad posible para concretar detalles. ¿Te puedo ayudar en algo más?';
      
      const textLower = userText.toLowerCase();
      if (textLower.includes('precio') || textLower.includes('costo') || textLower.includes('cuanto')) {
        automatedText = '¡Hola! Claro que sí, el precio oficial publicado es fijo y justo, pero si estás muy interesado podemos negociar un pequeño descuento o envío rápido.';
      } else if (textLower.includes('disponible') || textLower.includes('tienen') || textLower.includes('vendes')) {
        automatedText = '¡Hola! Sí, por supuesto que sigue disponible y listo para entrega inmediata. ¿Te gustaría coordinar la entrega en un punto intermedio?';
      } else if (textLower.includes('fecha') || textLower.includes('reserva') || textLower.includes('habitacion')) {
        automatedText = '¡Excelente! Confirmo que tenemos disponibilidad de reserva. He recibido los datos y se encuentra agendado en nuestro sistema. ¡Te esperamos!';
      } else if (textLower.includes('descuento') || textLower.includes('promocion')) {
        automatedText = '¡Hola! Claro, manejamos las promociones especiales marcadas en nuestra cabecera. ¿Deseas que te configure una cotización con descuento?';
      }

      onSendMessage(activeChatId, automatedText, 'seller');
    }, 1500);
  };

  return (
    <div className="bg-zinc-900 rounded-2xl border border-zinc-800/80 shadow-2xl overflow-hidden h-[600px] flex">
      
      {/* LEFT CHATS SELECTOR LIST */}
      <div className="w-full md:w-80 border-r border-zinc-800 flex flex-col flex-shrink-0 h-full">
        <div className="p-4 border-b border-zinc-800 bg-zinc-950/30 flex-shrink-0">
          <h3 className="font-serif font-bold text-zinc-100 text-sm tracking-wide uppercase flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4 text-amber-400" />
            Canales de Mensajería ({chats.length})
          </h3>
          <p className="text-[10px] text-zinc-400 mt-1 leading-relaxed">
            Comunícate en privado con dueños de locales y vendedores del tianguis.
          </p>
        </div>

        {/* Chats scroll list */}
        <div id="chats-list-sidebar" className="overflow-y-auto flex-1 divide-y divide-zinc-950">
          {chats.length === 0 ? (
            <div className="p-8 text-center space-y-2">
              <MessageCircle className="w-10 h-10 text-zinc-800 mx-auto" />
              <p className="text-xs text-zinc-500 italic">No tienes chats de mensajería abiertos todavía.</p>
              <p className="text-[10px] text-zinc-500">Pregunta o chatea con algún local u oferta de artículo para iniciar un canal.</p>
            </div>
          ) : (
            chats.map((chat) => {
              const lastMsg = chat.messages[chat.messages.length - 1];
              return (
                <div
                  key={chat.id}
                  id={`chat-room-tab-${chat.id}`}
                  onClick={() => onSelectChat(chat.id)}
                  className={`p-4 flex gap-3 items-center cursor-pointer transition-all ${
                    activeChatId === chat.id
                      ? 'bg-zinc-850/80 border-l-4 border-amber-450'
                      : 'hover:bg-zinc-850/30 border-l-4 border-transparent'
                  }`}
                >
                  <div className="relative w-11 h-11 rounded-xl overflow-hidden bg-zinc-950 flex-shrink-0 border border-zinc-800">
                    <img 
                      src={chat.image} 
                      alt={chat.targetName}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    {chat.unread && (
                      <span className="absolute top-0 right-0 build-badge w-2.5 h-2.5 bg-amber-400 border border-zinc-900 rounded-full"></span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0 text-left">
                    <div className="flex justify-between items-start">
                      <h4 className="text-xs font-bold text-zinc-200 truncate pr-1">
                        {chat.targetName}
                      </h4>
                      <span className="text-[9px] bg-zinc-950 text-zinc-400 border border-zinc-800 px-1.5 py-0.5 rounded-sm capitalize font-mono">
                        {chat.targetType === 'hotel' ? 'Hotel' : chat.targetType === 'local' ? 'Local' : 'Artículo'}
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-450 truncate mt-0.5">
                      {lastMsg ? lastMsg.text : 'No hay mensajes.'}
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* RIGHT LOG / LIVE CONVERSATION VIEW */}
      <div className="hidden md:flex flex-1 flex-col h-full bg-zinc-950/60">
        {activeChat ? (
          <>
            {/* Active chat header toolbar */}
            <div className="p-4 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between flex-shrink-0 shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-zinc-950 border border-zinc-800 flex-shrink-0">
                  <img 
                    src={activeChat.image} 
                    alt={activeChat.targetName} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-left">
                  <h3 className="font-serif font-extrabold text-zinc-100 text-sm tracking-wide">{activeChat.targetName}</h3>
                  <span className="text-[10px] text-amber-400 font-bold uppercase tracking-widest flex items-center gap-1.5 mt-0.5 font-mono">
                    <span className="w-2 h-2 rounded-full bg-amber-400 inline-block animate-pulse"></span>
                    Asistente Interno Online (AI Real)
                  </span>
                </div>
              </div>

              {/* Extra helper shortcuts */}
              <div className="flex gap-2">
                <div className="text-[10px] bg-zinc-950 text-zinc-400 border border-zinc-800 py-1.5 px-3 rounded-lg flex items-center gap-1.5 font-mono" title="Esta es una simulación de chat interactiva en tiempo real">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Respuesta instantánea activa</span>
                </div>
              </div>
            </div>

            {/* Conversation Log Space */}
            <div id="chats-conversation-log" className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-950/30">
              <div className="text-center py-2">
                <p className="text-[9px] font-mono text-zinc-500 bg-zinc-900 border border-zinc-800 inline-block px-3 py-1 rounded-full uppercase tracking-widest">
                  Inicio del chat privado seguro
                </p>
              </div>

              {activeChat.messages.map((msg) => {
                const isUser = msg.sender === 'buyer';
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'} items-end gap-2`}
                  >
                    {!isUser && (
                      <div className="w-7 h-7 rounded-full overflow-hidden flex-shrink-0 bg-zinc-900 border border-zinc-800">
                        <img src={activeChat.image} alt={activeChat.targetName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                    )}
                    
                    <div className="max-w-[70%] text-left">
                      <div
                        className={`p-3.5 rounded-2xl text-xs sm:text-sm font-medium shadow-sm leading-relaxed ${
                          isUser
                            ? 'bg-gradient-to-r from-amber-400 to-amber-550 text-zinc-950 rounded-br-none font-semibold'
                            : 'bg-zinc-900 text-zinc-200 rounded-bl-none border border-zinc-800'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="text-[9px] text-zinc-550 mt-1 block px-1 text-right font-mono">
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input submit panel */}
            <form id="chat-sender-form" onSubmit={handleSend} className="p-4 bg-zinc-900 border-t border-zinc-800 flex-shrink-0 flex gap-2 items-center">
              <input
                id="type-message-input"
                type="text"
                value={typedMessage}
                onChange={(e) => setTypedMessage(e.target.value)}
                placeholder="Escribe tu mensaje privado aquí... (Ej. ¿Sigue disponible? / Me gustaría hacer reservación)"
                className="w-full bg-zinc-950 border border-zinc-800 focus:bg-zinc-950 focus:outline-hidden focus:border-amber-500/55 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-zinc-100 placeholder-zinc-600"
              />
              <button
                id="send-message-submit"
                type="submit"
                className="bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 p-3 rounded-xl hover:brightness-110 transition-all shadow-md flex items-center justify-center cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-zinc-500 space-y-3">
            <div className="bg-zinc-900 p-4 rounded-full border border-zinc-850">
              <MessageSquare className="w-8 h-8 text-zinc-700" />
            </div>
            <h3 className="font-serif font-bold text-zinc-300">Ningún chat seleccionado</h3>
            <p className="text-xs text-zinc-500 max-w-xs leading-relaxed">
              Selecciona una de tus salas dándole click a los canales de la izquierda para ver los mensajes en privado.
            </p>
          </div>
        )}
      </div>

      {/* Mobile Active Message Overlay (Will show if activeChatId is set and we're on mobile) */}
      {activeChatId && (
        <div id="mobile-chat-overlay" className="fixed inset-0 z-40 bg-zinc-950 flex flex-col md:hidden text-zinc-100">
          {/* Header */}
          <div className="p-4 bg-zinc-900 text-zinc-200 flex items-center justify-between border-b border-zinc-800">
            <div className="flex items-center gap-2">
              <button 
                id="mobile-chat-back"
                onClick={() => onSelectChat('')} 
                className="text-amber-400 hover:text-amber-300 mr-1 text-xs font-bold font-mono tracking-wider"
              >
                ← VOLVER
              </button>
              <div className="w-8 h-8 rounded-full overflow-hidden bg-zinc-950 border border-zinc-800">
                <img src={activeChat?.image} alt={activeChat?.targetName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="truncate max-w-[150px] text-left">
                <h4 className="text-xs font-bold truncate">{activeChat?.targetName}</h4>
                <p className="text-[9px] text-amber-400 font-bold flex items-center gap-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span> ONLINE
                </p>
              </div>
            </div>
            <span className="text-[9px] bg-zinc-950 text-amber-500 border border-amber-500/20 px-2 py-0.5 rounded uppercase tracking-wider font-mono">
              {activeChat?.targetType}
            </span>
          </div>

          {/* Conversation Log */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-900/40 text-left">
            {activeChat?.messages.map((msg) => {
              const isUser = msg.sender === 'buyer';
              return (
                <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'} items-end gap-1.5`}>
                  <div className="max-w-[80%]">
                    <div className={`p-3 rounded-xl text-xs ${isUser ? 'bg-amber-400 text-zinc-950 font-bold' : 'bg-zinc-800 text-zinc-200 border border-zinc-700/60'}`}>
                      {msg.text}
                    </div>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Input field */}
          <form onSubmit={handleSend} className="p-3 bg-zinc-900 border-t border-zinc-800 flex gap-2">
            <input
              id="mobile-type-message"
              type="text"
              value={typedMessage}
              onChange={(e) => setTypedMessage(e.target.value)}
              placeholder="Responder..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-zinc-100 focus:outline-hidden focus:border-amber-500/50 placeholder-zinc-600"
            />
            <button type="submit" className="bg-gradient-to-r from-amber-400 to-amber-500 text-zinc-950 p-2.5 rounded-lg flex-shrink-0 cursor-pointer">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

    </div>
  );
}
