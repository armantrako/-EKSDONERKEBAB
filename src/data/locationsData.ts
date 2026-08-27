import { LocationItem } from '../types';

export const BASE_MAPS_URL =
  'https://www.google.com/maps/search/zeks+doner/@44.0599593,17.7539063,9z?entry=s&sa=X&ved=1t%3A199789,2z';

export const LOCATIONS_DATA: LocationItem[] = [
  // SARAJEVO
  {
    id: 'sarajevo-titova',
    city: 'Sarajevo',
    name: 'Žeks Doner — Titova / Centar',
    address: 'Pruščakova 2, Sarajevo',
    googleMapsQuery: 'https://www.google.com/maps/search/zeks+doner+pruscakova+2+sarajevo',
    rating: 4.3,
    isActive: true,
    notes: 'U samom srcu grada, u blizini BBI / Aria centra i Titove ulice.',
  },
  {
    id: 'sarajevo-kosevo',
    city: 'Sarajevo',
    name: 'Žeks Doner — Koševo',
    address: 'Koševo 10, Sarajevo',
    googleMapsQuery: 'https://www.google.com/maps/search/zeks+doner+kosevo+10+sarajevo',
    rating: 4.2,
    isActive: true,
    notes: 'Blizina fakulteta i kliničkog centra, brzo i toplo.',
  },
  {
    id: 'sarajevo-drvenija',
    city: 'Sarajevo',
    name: 'Žeks Doner — Drvenija',
    address: 'Hamdije Kreševljakovića, Sarajevo',
    googleMapsQuery: 'https://www.google.com/maps/search/zeks+doner+hamdije+kresevljakovica+sarajevo',
    rating: 4.1,
    isActive: true,
    notes: 'Studentska zona, brza priprema i svježe somun lepinje.',
  },
  {
    id: 'sarajevo-malta',
    city: 'Sarajevo',
    name: 'Žeks Doner — Malta',
    address: 'Envera Šehovića 16b, Sarajevo',
    googleMapsQuery: 'https://www.google.com/maps/search/zeks+doner+envera+sehovic+sarajevo',
    rating: 4.2,
    isActive: true,
    notes: 'Popularna lokacija u Novom Sarajevu.',
  },
  {
    id: 'sarajevo-otoka',
    city: 'Sarajevo',
    name: 'Žeks Doner — Otoka',
    address: 'Otoka (Bulevar Meše Selimovića), Sarajevo',
    googleMapsQuery: 'https://www.google.com/maps/search/zeks+doner+otoka+sarajevo',
    rating: 4.0,
    isActive: true,
    notes: 'Odlična povezanost uz glavnu gradsku saobraćajnicu.',
  },
  {
    id: 'sarajevo-ilidza',
    city: 'Sarajevo',
    name: 'Žeks Doner — Ilidža',
    address: 'Ustanička 1, Ilidža, Sarajevo',
    googleMapsQuery: 'https://www.google.com/maps/search/zeks+doner+ustanicka+1+ilidza',
    korpaUrl: 'https://korpa.ba/partner/zeks-doner-ilidza',
    rating: 3.2,
    isActive: true,
    notes: 'Dostupno za online naručivanje putem Korpa.ba platforme (Ilidža).',
  },

  // MOSTAR
  {
    id: 'mostar-radica',
    city: 'Mostar',
    name: 'Žeks Doner — Mostar Centar',
    address: 'Stjepana Radića bb, Mostar',
    googleMapsQuery: 'https://www.google.com/maps/search/zeks+doner+stjepana+radica+mostar',
    rating: 4.3,
    isActive: true,
    notes: 'Rodni grad brenda Žeks Doner i kompanije Vemato.',
  },

  // ZENICA
  {
    id: 'zenica-tita',
    city: 'Zenica',
    name: 'Žeks Doner — Zenica',
    address: 'Maršala Tita, Zenica',
    googleMapsQuery: 'https://www.google.com/maps/search/zeks+doner+marsala+tita+zenica',
    rating: 4.8,
    isActive: true,
    notes: 'Najbolje ocjenjena poslovnica sa prosječnom ocjenom od čak 4.8.',
  },

  // VITEZ
  {
    id: 'vitez-m5',
    city: 'Vitez',
    name: 'Žeks Doner 2 — Vitez',
    address: 'Magistralni put M5 / Poslovna zona, Vitez',
    googleMapsQuery: 'https://www.google.com/maps/search/zeks+doner+vitez',
    rating: 4.2,
    isActive: true,
    notes: 'Ključna lokacija u Srednjoj Bosni uz tranzitni pravac.',
  },

  // NEUM
  {
    id: 'neum-tomislav',
    city: 'Neum',
    name: 'Žeks Doner — Neum',
    address: 'Kralja Tomislava 54, Neum',
    googleMapsQuery: 'https://www.google.com/maps/search/zeks+doner+kralja+tomislava+54+neum',
    rating: 2.6,
    isActive: true,
    notes: 'Jedina bh. primorska lokacija tokom ljetnje i zimske sezone.',
  },

  // CAZIN
  {
    id: 'cazin-lojicka',
    city: 'Cazin',
    name: 'Žeks Doner — Cazin',
    address: 'Lojička, Cazin',
    googleMapsQuery: 'https://www.google.com/maps/search/zeks+doner+lojicka+cazin',
    rating: 4.2,
    isActive: true,
    notes: 'Vodeća lokacija u Unsko-sanskom kantonu.',
  },

  // HISTORICAL / CLOSED
  {
    id: 'siroki-brijeg',
    city: 'Široki Brijeg',
    name: 'Žeks Doner — Široki Brijeg (Bivša lokacija)',
    address: 'Široki Brijeg',
    googleMapsQuery: BASE_MAPS_URL,
    isActive: false,
    notes: 'Lokacija je trenutno zatvorena / prikazana u istorijskom pregledu.',
  },
];

export const CITIES = ['Sve lokacije', 'Sarajevo', 'Mostar', 'Zenica', 'Vitez', 'Neum', 'Cazin'];
