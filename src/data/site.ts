// Gemeinsame Daten, die auf mehreren Seiten wiederverwendet werden
export const mapsUrl =
  'https://www.google.com/maps/search/?api=1&query=Goldankauf+%26+Juwelier+Fein+Basilikastra%C3%9Fe+30+55411+Bingen+am+Rhein';

export const defaultServices = [
  {
    icon: '/assets/img/1.svg',
    title: 'Einfach kontaktieren',
    text: 'Schreiben Sie uns jederzeit. Wir sind Montag bis Freitag vor Ort erreichbar. Einfach anrufen unter der: 06721 3087840',
  },
  {
    icon: '/assets/img/2.svg',
    title: 'Hochwertige Produkte',
    text: 'Unsere Produkte verfügen alle über eine tolle Qualität. Jedes Schmuckstück wird einer umfassender Qualitätskontrolle unterzogen.',
  },
  {
    icon: '/assets/img/3.svg',
    title: 'Schnelle Abwicklung',
    text: 'Sobald Sie telefonisch oder vor Ort bestellen, legen wir sofort mit der Abwicklung los. Sie erhalten sofort eine Bestellbestätigung mit allen weiteren Informationen.',
  },
];

// Weihnachts-Styling: aktiv zwischen diesen Daten (Monat 1–12, Tag), danach automatisch aus.
// Komplett abschalten: enabled auf false setzen.
export const christmas = {
  enabled: true,
  from: { month: 12, day: 1 },
  until: { month: 1, day: 6 },
};

// Google Analytics 4 – wird NUR nach Einwilligung im Cookie-Banner geladen.
// Mess-ID aus GA4 (Verwaltung → Datenstreams), Format G-XXXXXXXXXX. Leer = kein Banner, kein GA.
export const analytics = {
  gaId: 'G-W4L41JH1P2',
};
