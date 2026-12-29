/**
 * Datos de la página en un solo lugar.
 * Los campos en null no se muestran: complétalos solo con datos confirmados por Mariana.
 */
export const site = {
  nombre: 'Mariana Henao',
  /** Dirección pública actual. Al recuperar odmarianahenao.com, cámbiala aquí y en astro.config.mjs. */
  url: 'https://od-mariana-henao-web.vercel.app',
  telefono: '573102608676',
  telefonoVisible: '310 260 86 76',
  instagram: 'https://www.instagram.com/od.mariana.henao',
  instagramVisible: '@od.mariana.henao',
  direccion: {
    calle: 'Calle 64A No. 21-10',
    detalle: 'Edificio Portal del Cable, Local 14',
    ciudad: 'Manizales',
    departamento: 'Caldas',
  },
  universidad: 'Universidad Autónoma de Manizales',

  /** Ej.: 'Lunes a viernes, 8:00 a.m. a 6:00 p.m.' */
  horario: null as string | null,
  /** Ej.: '$00.000'. Si queda en null, la página dice que el valor se confirma por WhatsApp. */
  valorValoracion: null as string | null,
  /** Enlace al perfil de Google con reseñas reales. */
  resenasGoogle: null as string | null,
};

export const whatsapp = (mensaje: string) =>
  `https://wa.me/${site.telefono}?text=${encodeURIComponent(mensaje)}`;

export const mensajeGeneral = 'Hola, Mariana. Vi tu página y quiero agendar una valoración.';

const consultaMapa = encodeURIComponent(
  `${site.direccion.calle}, ${site.direccion.ciudad}, ${site.direccion.departamento}, Colombia`,
);
export const mapaEnlace = `https://www.google.com/maps/search/?api=1&query=${consultaMapa}`;
export const mapaEmbebido = `https://maps.google.com/maps?q=${consultaMapa}&hl=es&z=17&output=embed`;
