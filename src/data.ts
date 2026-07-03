/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Business, Article, Chat } from './types';

export const INITIAL_BUSINESSES: Business[] = [
  {
    id: 'b1',
    name: 'Hotel Vista Real Luxury Resort',
    type: 'hotel',
    description: 'Resort de súper lujo frente al mar caribe. Con piscina infinita, alta cocina gourmet internacional, club de playa privado y spas con masajes terapeutas inspirados en la cultura maya.',
    location: 'Km 12 Carretera Federal, Cancún, Quintana Roo',
    phone: '+52 998 445 1020',
    email: 'reservaciones@vistarealluxury.com',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    promotions: [
      '3x2 en noches de hospedaje reservando de lunes a jueves',
      'Desayuno buffet premium incluido y botella de vino espumoso de bienvenida',
      '20% de descuento en tratamientos del Spa de Bienestar'
    ],
    reviews: [
      {
        id: 'r1',
        userName: 'Mateo González',
        rating: 5,
        comment: 'La mejor experiencia de mi vida. El servicio es de otro planeta, la comida estuvo increíble y la vista desde la alberca infinity es inigualable.',
        date: '2026-05-15'
      },
      {
        id: 'r2',
        userName: 'Sofía Martínez',
        rating: 4,
        comment: 'Las instalaciones son espectaculares y la habitación comodísima. Le pongo 4 estrellas solo porque el check-in demoró un poco más de lo esperado.',
        date: '2026-06-02'
      }
    ],
    rating: 4.5
  },
  {
    id: 'b2',
    name: 'Eco-Hotel Selina Oasis Tulum',
    type: 'hotel',
    description: 'Espacio eco-sustentable inmerso en la selva caribeña de Tulum. Con espacios inspiradores de co-working, yoga matutino diario y un ambiente alternativo y artístico inmejorable.',
    location: 'Av. Cobá Sur Km 4, Tulum, Quintana Roo',
    phone: '+52 984 888 1122',
    email: 'recepcion.tulum@selinaoasis.com',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
    promotions: [
      'Clases de yoga gratis todas las mañanas durante tu estancia',
      '15% de descuento para nómadas digitales rentando por semana',
      'Pase libre de cobro para nuestro famoso Beach Club'
    ],
    reviews: [
      {
        id: 'r3',
        userName: 'Alejandro Ruiz',
        rating: 5,
        comment: 'Hermoso lugar rodeado de pura naturaleza. Excelente wifi para trabajar a distancia. Los cocteles selváticos son buenísimos.',
        date: '2026-06-12'
      }
    ],
    rating: 5.0
  },
  {
    id: 'b3',
    name: 'La Trattoria Italiana Tradicional',
    type: 'local',
    description: 'Restaurante con auténtica tradición culinaria italiana en el corazón del centro histórico. Pasta fresca hecha en casa diariamente y pizzas al horno de leña.',
    location: 'Calle de la Amargura 24, San Ángel, CDMX',
    phone: '+52 555 987 6543',
    email: 'contacto@latrattoria.mx',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    promotions: [
      'Copa de vino tinto de la casa de regalo en tu cena',
      'Martes de pasta fresca artesanal al 2x1',
      'Postre Tiramisú gratis en el festejo de tu cumpleaños'
    ],
    reviews: [
      {
        id: 'r4',
        userName: 'Valeria López',
        rating: 5,
        comment: 'La mejor Lasaña que he comido fuera de Italia. La terraza tiene un encanto romántico único.',
        date: '2026-04-30'
      },
      {
        id: 'r5',
        userName: 'Diego Ortiz',
        rating: 3,
        comment: 'La comida es muy buena pero el servicio fue excesivamente lento el viernes por la noche.',
        date: '2026-05-20'
      }
    ],
    rating: 4.0
  },
  {
    id: 'b4',
    name: 'Café & Librería De las Artes',
    type: 'local',
    description: 'Un rincón bohemio para amantes de los buenos libros y el café de especialidad tostado localmente. Panadería caliente orgánica horneada cada mañana.',
    location: 'Av. Chapultepec Norte 152, Americana, Guadalajara, Jal.',
    phone: '+52 333 444 5555',
    email: 'librosycafe@artesgdl.com',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
    promotions: [
      'En la compra de cualquier libro físico, llévate un expreso americano gratis',
      '15% de descuento en toda la repostería fina después de las 6:00 PM'
    ],
    reviews: [
      {
        id: 'r6',
        userName: 'Fernanda Ríos',
        rating: 5,
        comment: 'Silencioso, acogedor y el café espresso doble es sencillamente perfecto. Mi lugar favorito para leer en la ciudad.',
        date: '2026-06-18'
      }
    ],
    rating: 5.0
  }
];

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'a1',
    name: 'Cámara Réflex Vintage SLR 35mm',
    description: 'Cámara analógica clásica excelente para entusiastas de la fotografía analógica. Incluye objetivo de 50mm f/2.0 y correa de cuero original. Muy buen estado estético y 100% funcional sin fallas.',
    price: 180,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
    location: 'Colonia Roma Norte, CDMX',
    category: 'Fotografía',
    sellerName: 'Carlos Mendoza',
    sellerEmail: 'carlosm@mail.com',
    sellerPhone: '+52 551 234 5678',
    sellerId: 'user_carlos_mendoza'
  },
  {
    id: 'a2',
    name: 'Lente Profesional Prime 50mm f/1.8',
    description: 'Objetivo fijo de alta luminosidad ideal para retratos con bokeh increíble y fotografía con poca luz. Montura metálica compatible con cámaras réflex digitales modernas.',
    price: 165,
    image: 'https://images.unsplash.com/photo-1617005082133-548c4dd27f35?auto=format&fit=crop&w=800&q=80',
    location: 'Colonia Roma Norte, CDMX',
    category: 'Fotografía',
    sellerName: 'Carlos Mendoza',
    sellerEmail: 'carlosm@mail.com',
    sellerPhone: '+52 551 234 5678',
    sellerId: 'user_carlos_mendoza'
  },
  {
    id: 'a3',
    name: 'Bicicleta de Ruta Clásica Urbana',
    description: 'Bicicleta de ruta vintage restaurada con cuadro de acero cromoly ultra ligero, 14 velocidades y sillín de piel auténtica. Perfecta para traslados diarios o paseos recreativos con gran estilo.',
    price: 450,
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80',
    location: 'Zapopan Centro, Jalisco',
    category: 'Deportes',
    sellerName: 'Ana Sofía Ruiz',
    sellerEmail: 'anasofia@mail.com',
    sellerPhone: '+52 811 029 3847',
    sellerId: 'user_ana_ruiz'
  },
  {
    id: 'a4',
    name: 'Monopatín Eléctrico Premium de largo alcance',
    description: 'Monopatín eléctrico con batería de alta capacidad, velocidad máxima de 30 km/h y autonomía de hasta 40 km. Llantas de 10 pulgadas resistentes a pinchazos y conectividad bluetooth con app.',
    price: 480,
    image: 'https://images.unsplash.com/photo-1558449028-bef14fbdf96e?auto=format&fit=crop&w=800&q=80',
    location: 'Zapopan Centro, Jalisco',
    category: 'Deportes',
    sellerName: 'Ana Sofía Ruiz',
    sellerEmail: 'anasofia@mail.com',
    sellerPhone: '+52 811 029 3847',
    sellerId: 'user_ana_ruiz'
  },
  {
    id: 'a5',
    name: 'Cafetera Italiana de Espresso Portátil',
    description: 'Elegante cafetera para espresso tipo italiana, fabricada de aluminio de grado alimenticio. Prepara hasta 6 tazas de espresso con gran cuerpo e inigualable aroma en sólo 5 minutos.',
    price: 75,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    location: 'Juriquilla, Querétaro',
    category: 'Hogar',
    sellerName: 'Rodrigo Gómez',
    sellerEmail: 'rodrigo.espresso@mail.com',
    sellerPhone: '+52 442 333 4411',
    sellerId: 'user_rodrigo_gomez'
  },
  {
    id: 'a6',
    name: 'Molinillo de Café Manual de Cerámica',
    description: 'Molinillo compacto con muelas de cerámica cónica ajustable para diferentes grosores de molienda (prensa francesa, filtro o espresso). Manivela desmontable para fácil transporte.',
    price: 58,
    image: 'https://images.unsplash.com/photo-1588610196726-28f0907e5108?auto=format&fit=crop&w=800&q=80',
    location: 'Juriquilla, Querétaro',
    category: 'Hogar',
    sellerName: 'Rodrigo Gómez',
    sellerEmail: 'rodrigo.espresso@mail.com',
    sellerPhone: '+52 442 333 4411',
    sellerId: 'user_rodrigo_gomez'
  }
];

export const INITIAL_CHATS: Chat[] = [
  {
    id: 'chat_carlos_mendoza',
    targetId: 'user_carlos_mendoza',
    targetName: 'Carlos Mendoza (Cámara Réflex)',
    targetType: 'article',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
    messages: [
      {
        id: 'm1',
        sender: 'seller',
        text: 'Hola, buenas tardes. Sí, la cámara de 35mm todavía la tengo disponible. ¿Te gustaría venir a verla o prefieres envío gratuito?',
        timestamp: '2026-06-20T10:15:00Z'
      },
      {
        id: 'm2',
        sender: 'buyer',
        text: '¡Hola! Me interesa mucho, ¿tiene algún hongo o detalle estético importante el lente?',
        timestamp: '2026-06-20T10:18:00Z'
      },
      {
        id: 'm3',
        sender: 'seller',
        text: 'Para nada, las muelas del objetivo y el visor están perfectamente limpios. Te puedo mandar más fotos detalladas por este medio.',
        timestamp: '2026-06-20T10:20:00Z'
      }
    ]
  },
  {
    id: 'chat_vista_real',
    targetId: 'b1',
    targetName: 'Reserva - Hotel Vista Real Luxury',
    targetType: 'hotel',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=150&h=150&q=80',
    messages: [
      {
        id: 'ms1',
        sender: 'buyer',
        text: 'Hola, tengo una reserva para el próximo mes y me gustaría saber si la promoción 3x2 aplica llamando directo.',
        timestamp: '2026-06-19T14:30:00Z'
      },
      {
        id: 'ms2',
        sender: 'seller',
        text: '¡Buen día! Claro que sí, con su número de reservación de nuestra web podemos aplicar el descuento de la tercera noche sin problema. ¿Desea que lo configure?',
        timestamp: '2026-06-19T14:32:00Z'
      }
    ]
  }
];
