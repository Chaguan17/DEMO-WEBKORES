import type { Locale } from "@/lib/i18n";

export type RoomKey = "salon" | "cocina" | "dormitorio" | "bano" | "exterior";
export type StyleKey = "contemporaneo" | "mediterraneo" | "minimalista" | "clasico";

export interface ProjectImage {
  src: string;
  alt: Record<Locale, string>;
}

export interface Project {
  slug: string;
  index: string;
  title: Record<Locale, string>;
  location: Record<Locale, string>;
  year: number;
  area: number;
  room: RoomKey;
  style: StyleKey;
  scope: Record<Locale, string>;
  summary: Record<Locale, string>;
  description: Record<Locale, string[]>;
  cover: string;
  coverAlt: Record<Locale, string>;
  gallery: ProjectImage[];
  beforeAfter?: {
    before: string;
    after: string;
    caption: Record<Locale, string>;
  };
  featured?: boolean;
}

export const roomKeys: RoomKey[] = ["salon", "cocina", "dormitorio", "bano", "exterior"];
export const styleKeys: StyleKey[] = ["contemporaneo", "mediterraneo", "minimalista", "clasico"];

export const projects: Project[] = [
  {
    slug: "casa-miraflores",
    index: "01",
    title: { es: "Casa Miraflores", en: "Miraflores House" },
    location: { es: "La Moraleja, Madrid", en: "La Moraleja, Madrid" },
    year: 2024,
    area: 240,
    room: "salon",
    style: "contemporaneo",
    scope: { es: "Reforma integral e interiorismo", en: "Full renovation and interiors" },
    summary: {
      es: "Una casa de los ochenta que vuelve a mirar al jardín.",
      en: "An eighties house that looks back to the garden.",
    },
    description: {
      es: [
        "La vivienda original cerraba el jardín con una crujía de estancias pequeñas. El proyecto libera esa banda y convierte el salón, la cocina y el comedor en una sola estancia de doce metros de fachada.",
        "La madera de roble, la cal y un suelo continuo de piedra ordenan el espacio. La iluminación se resuelve con líneas ocultas y dos piezas de pie que acompañan la zona de lectura.",
      ],
      en: [
        "The original house closed off the garden with a strip of small rooms. The project clears that band and turns the living room, kitchen and dining room into a single twelve-metre space along the façade.",
        "Oak, lime and a continuous stone floor order the space. Lighting is resolved with concealed lines and two floor pieces that follow the reading corner.",
      ],
    },
    cover: "/img/proj-01.jpg",
    coverAlt: {
      es: "Salón de Casa Miraflores con sofá gris, madera y ventanales al jardín",
      en: "Miraflores House living room with grey sofa, timber and garden windows",
    },
    gallery: [
      {
        src: "/img/gal-01.jpg",
        alt: {
          es: "Zona de estar con lámparas de rattan y alfombra de tonos cálidos",
          en: "Lounge area with rattan pendants and a warm-toned rug",
        },
      },
      {
        src: "/img/gal-02.jpg",
        alt: {
          es: "Cocina blanca con encimera de mármol y armarios hasta el techo",
          en: "White kitchen with marble worktop and full-height cabinets",
        },
      },
    ],
    featured: true,
  },
  {
    slug: "atico-chamberi",
    index: "02",
    title: { es: "Ático Chamberí", en: "Chamberí Penthouse" },
    location: { es: "Chamberí, Madrid", en: "Chamberí, Madrid" },
    year: 2023,
    area: 145,
    room: "salon",
    style: "minimalista",
    scope: { es: "Reforma integral y mobiliario a medida", en: "Full renovation and bespoke furniture" },
    summary: {
      es: "Un ático de tejado inclinado, reducido a lo esencial.",
      en: "A pitched-roof penthouse, reduced to the essentials.",
    },
    description: {
      es: [
        "El encargo era una segunda residencia en el centro, luminosa y sin mantenimiento. Eliminamos los tabiques de la zona de día y dejamos una única caja de madera que resuelve almacenaje, cabecero y escritorio.",
        "La terraza se incorpora al salón con una carpintería corredera de tres hojas. El mobiliario se reduce a seis piezas y la paleta a tres materiales.",
      ],
      en: [
        "The brief was a low-maintenance, light-filled second home in the city centre. We removed the partitions in the day area and left a single timber volume that handles storage, headboard and desk.",
        "The terrace joins the living room through a three-leaf sliding frame. Furniture is reduced to six pieces and the palette to three materials.",
      ],
    },
    cover: "/img/proj-02.jpg",
    coverAlt: {
      es: "Salón del ático con sofá claro, madera y cocina abierta al fondo",
      en: "Penthouse living room with pale sofa, timber and open kitchen beyond",
    },
    gallery: [
      {
        src: "/img/gal-08.jpg",
        alt: {
          es: "Cocina con isla de mármol y taburetes de madera",
          en: "Kitchen with marble island and timber stools",
        },
      },
      {
        src: "/img/gal-05.jpg",
        alt: {
          es: "Estancia vacía con sofá negro y cómoda antigua",
          en: "Empty room with black sofa and antique chest",
        },
      },
    ],
    featured: true,
  },
  {
    slug: "piso-justicia",
    index: "03",
    title: { es: "Piso Justicia", en: "Justicia Apartment" },
    location: { es: "Justicia, Madrid", en: "Justicia, Madrid" },
    year: 2022,
    area: 118,
    room: "salon",
    style: "clasico",
    scope: { es: "Reforma integral y restauración", en: "Full renovation and restoration" },
    summary: {
      es: "De un salón compartimentado a una estancia abierta y luminosa.",
      en: "From a compartmentalised living room to one open, light-filled space.",
    },
    description: {
      es: [
        "El piso conservaba la distribución original de 1958: pasillo largo, salón interior y cocina independiente. Recuperamos la crujía a fachada y devolvimos la luz natural al centro de la vivienda.",
        "Las molduras y los suelos originales se restauran; el resto se resuelve con una paleta neutra y piezas de anticuario que conviven con el mobiliario nuevo.",
      ],
      en: [
        "The apartment kept its original 1958 layout: a long corridor, an interior living room and a separate kitchen. We recovered the façade band and brought natural light back to the centre of the home.",
        "Original mouldings and floors are restored; the rest is resolved with a neutral palette and antique pieces that sit alongside new furniture.",
      ],
    },
    cover: "/img/proj-03.jpg",
    coverAlt: {
      es: "Salón restaurado con pared de fotografías enmarcadas y sofá de cuero",
      en: "Restored living room with framed photo wall and leather sofa",
    },
    gallery: [
      {
        src: "/img/gal-01.jpg",
        alt: {
          es: "Rincón de salón con sofá gris y lámparas de fibra natural",
          en: "Living corner with grey sofa and natural fibre pendants",
        },
      },
      {
        src: "/img/gal-02.jpg",
        alt: {
          es: "Cocina abierta al salón con azulejo hexagonal",
          en: "Kitchen open to the living room with hexagonal tiles",
        },
      },
    ],
    beforeAfter: {
      before: "/img/gal-03.jpg",
      after: "/img/proj-03.jpg",
      caption: {
        es: "Salón principal · misma estancia, nueva distribución y luz.",
        en: "Main living room · same room, new layout and light.",
      },
    },
    featured: true,
  },
  {
    slug: "loft-salamanca",
    index: "04",
    title: { es: "Loft Salamanca", en: "Salamanca Loft" },
    location: { es: "Salamanca, Madrid", en: "Salamanca, Madrid" },
    year: 2021,
    area: 96,
    room: "salon",
    style: "mediterraneo",
    scope: { es: "Cambio de uso e interiorismo", en: "Change of use and interiors" },
    summary: {
      es: "Un antiguo taller convertido en vivienda de una sola altura.",
      en: "A former workshop turned single-storey home.",
    },
    description: {
      es: [
        "El local conservaba la estructura metálica y un patio interior de dieciocho metros. Mantuvimos la cercha vista y organizamos la vivienda alrededor del patio, que ahora es el centro de la casa.",
        "La carpintería de acero y la pérgola de madera filtran la luz. Los materiales son deliberadamente cálidos: cal, rattan y lino.",
      ],
      en: [
        "The space kept its steel structure and an eighteen-metre inner courtyard. We kept the truss exposed and organised the home around the courtyard, now the centre of the house.",
        "Steel frames and a timber pergola filter the light. Materials are deliberately warm: lime, rattan and linen.",
      ],
    },
    cover: "/img/proj-04.jpg",
    coverAlt: {
      es: "Salón del loft con sofá beige, galería de marcos y luz natural",
      en: "Loft living room with beige sofa, frame gallery and natural light",
    },
    gallery: [
      {
        src: "/img/gal-01.jpg",
        alt: {
          es: "Sofá gris con cojines de fibras naturales y alfombra estampada",
          en: "Grey sofa with natural fibre cushions and patterned rug",
        },
      },
      {
        src: "/img/gal-05.jpg",
        alt: {
          es: "Rincón de lectura con butaca negra y lámpara de pie",
          en: "Reading corner with black armchair and floor lamp",
        },
      },
    ],
  },
  {
    slug: "casa-del-olivar",
    index: "05",
    title: { es: "Casa del Olivar", en: "Olivar House" },
    location: { es: "Alcobendas, Madrid", en: "Alcobendas, Madrid" },
    year: 2024,
    area: 210,
    room: "exterior",
    style: "contemporaneo",
    scope: { es: "Obra nueva y paisajismo", en: "New build and landscaping" },
    summary: {
      es: "Una vivienda entre dos olivos centenarios.",
      en: "A home between two centenary olive trees.",
    },
    description: {
      es: [
        "La parcela tenía dos olivos que había que conservar. La casa se organiza en dos volúmenes y deja entre ellos un patio que los atraviesa y ventila todas las estancias.",
        "Fachada de madera tratada, cubierta plana y grandes huecos al jardín. La piscina se alinea con el olivo mayor para no competir con él.",
      ],
      en: [
        "The plot had two olive trees that had to be preserved. The house is organised in two volumes with a courtyard between them that crosses the plan and ventilates every room.",
        "Treated timber façade, flat roof and large openings to the garden. The pool aligns with the largest olive tree so as not to compete with it.",
      ],
    },
    cover: "/img/gal-04.jpg",
    coverAlt: {
      es: "Exterior de Casa del Olivar con fachada de madera y gran árbol",
      en: "Olivar House exterior with timber façade and large tree",
    },
    gallery: [
      {
        src: "/img/proj-05.jpg",
        alt: {
          es: "Salón de doble altura con escalera de madera y ventanales",
          en: "Double-height living room with timber stair and glazing",
        },
      },
      {
        src: "/img/gal-06.jpg",
        alt: {
          es: "Arquitecto dibujando los planos del proyecto sobre la mesa",
          en: "Architect drawing the project plans on the table",
        },
      },
    ],
    featured: true,
  },
  {
    slug: "villa-sotogrande",
    index: "06",
    title: { es: "Villa Sotogrande", en: "Sotogrande Villa" },
    location: { es: "Sotogrande, Cádiz", en: "Sotogrande, Cádiz" },
    year: 2023,
    area: 320,
    room: "exterior",
    style: "mediterraneo",
    scope: { es: "Obra nueva y exteriorismo", en: "New build and outdoor design" },
    summary: {
      es: "Una villa de verano abierta al sur.",
      en: "A summer villa open to the south.",
    },
    description: {
      es: [
        "La casa se cierra a la calle y se abre por completo al jardín y a la piscina. Un porche de nueve metros hace de salón exterior durante seis meses al año.",
        "Piedra caliza, cal blanca y carpintería de aluminio en negro. El agua y la sombra son los materiales principales.",
      ],
      en: [
        "The house closes to the street and opens completely to the garden and pool. A nine-metre porch becomes an outdoor living room for six months of the year.",
        "Limestone, white lime and black aluminium frames. Water and shade are the main materials.",
      ],
    },
    cover: "/img/gal-07.jpg",
    coverAlt: {
      es: "Villa blanca con piscina y terraza bajo cielo azul",
      en: "White villa with pool and terrace under a blue sky",
    },
    gallery: [
      {
        src: "/img/gal-04.jpg",
        alt: {
          es: "Fachada posterior de la villa con porche y jardín",
          en: "Rear façade of the villa with porch and garden",
        },
      },
      {
        src: "/img/proj-02.jpg",
        alt: {
          es: "Salón abierto con cocina y salida al porche",
          en: "Open living room with kitchen and access to the porch",
        },
      },
    ],
  },
  {
    slug: "cocina-la-moraleja",
    index: "07",
    title: { es: "Cocina La Moraleja", en: "La Moraleja Kitchen" },
    location: { es: "La Moraleja, Madrid", en: "La Moraleja, Madrid" },
    year: 2022,
    area: 32,
    room: "cocina",
    style: "contemporaneo",
    scope: { es: "Reforma de cocina", en: "Kitchen renovation" },
    summary: {
      es: "Una cocina de trabajo para una familia de cinco.",
      en: "A working kitchen for a family of five.",
    },
    description: {
      es: [
        "La isla central de tres metros y medio concentra el fuego, la pila y la zona de desayuno. Los armarios se elevan hasta el techo para ganar almacenaje sin ocupar más planta.",
        "Roble natural, encimera de cuarzo y una campana integrada que desaparece en el techo. Todo lo que se usa a diario está a un paso.",
      ],
      en: [
        "The three-and-a-half-metre island holds the hob, sink and breakfast area. Cabinets run to the ceiling to add storage without taking more floor.",
        "Natural oak, quartz worktop and an integrated extractor that disappears into the ceiling. Everything used daily is one step away.",
      ],
    },
    cover: "/img/gal-08.jpg",
    coverAlt: {
      es: "Cocina con isla de mármol, taburetes de roble y lámparas negras",
      en: "Kitchen with marble island, oak stools and black pendants",
    },
    gallery: [
      {
        src: "/img/gal-02.jpg",
        alt: {
          es: "Detalle de la cocina con azulejo hexagonal y electrodomésticos",
          en: "Kitchen detail with hexagonal tiles and appliances",
        },
      },
      {
        src: "/img/gal-06.jpg",
        alt: {
          es: "Planos y regla sobre la mesa de trabajo del estudio",
          en: "Plans and ruler on the studio worktable",
        },
      },
    ],
  },
  {
    slug: "suite-recoleta",
    index: "08",
    title: { es: "Suite Recoleta", en: "Recoleta Suite" },
    location: { es: "Recoleta, Madrid", en: "Recoleta, Madrid" },
    year: 2023,
    area: 28,
    room: "dormitorio",
    style: "minimalista",
    scope: { es: "Reforma de dormitorio y baño", en: "Bedroom and bathroom renovation" },
    summary: {
      es: "Un dormitorio oscuro convertido en suite.",
      en: "A dark bedroom turned into a suite.",
    },
    description: {
      es: [
        "La habitación principal tenía una ventana pequeña y un armario que comía la mitad del espacio. Ganamos un baño y abrimos el hueco hasta el suelo para multiplicar la luz.",
        "Paredes en gris profundo, lino y una iluminación en tres capas: general, lectura y ambiente. El armario se integra en el muro.",
      ],
      en: [
        "The main bedroom had a small window and a wardrobe that ate half the space. We gained a bathroom and opened the opening down to the floor to multiply the light.",
        "Deep grey walls, linen and three layers of light: general, reading and ambient. The wardrobe is integrated into the wall.",
      ],
    },
    cover: "/img/bedroom.jpg",
    coverAlt: {
      es: "Suite con cama blanca, pared gris y ventanal a la ciudad",
      en: "Suite with white bed, grey wall and city window",
    },
    gallery: [
      {
        src: "/img/proj-06.jpg",
        alt: {
          es: "Butaca amarilla junto a lámpara de latón y obra enmarcada",
          en: "Yellow armchair beside brass lamp and framed artwork",
        },
      },
      {
        src: "/img/gal-05.jpg",
        alt: {
          es: "Rincón de la suite con sofá negro y cómoda restaurada",
          en: "Suite corner with black sofa and restored chest",
        },
      },
    ],
  },
  {
    slug: "bano-serrano",
    index: "09",
    title: { es: "Baño Serrano", en: "Serrano Bathroom" },
    location: { es: "Serrano, Madrid", en: "Serrano, Madrid" },
    year: 2021,
    area: 14,
    room: "bano",
    style: "clasico",
    scope: { es: "Reforma de baño principal", en: "Main bathroom renovation" },
    summary: {
      es: "Un baño de catorce metros con bañera exenta.",
      en: "A fourteen-square-metre bathroom with a freestanding tub.",
    },
    description: {
      es: [
        "El baño original se dividió en dos: aseo de cortesía y baño principal. La bañera se coloca bajo la ventana y la ducha queda oculta tras un tabique de piedra.",
        "Mármol, latón y un suelo de microcemento continuo. La luz natural entra por una ventana estrecha que se mantiene intacta.",
      ],
      en: [
        "The original bathroom was split in two: a guest WC and a main bathroom. The tub sits under the window and the shower hides behind a stone partition.",
        "Marble, brass and a continuous microcement floor. Natural light enters through a narrow window that is kept intact.",
      ],
    },
    cover: "/img/bathroom.jpg",
    coverAlt: {
      es: "Baño con bañera exenta, lavabo sobre encimera y ventana al exterior",
      en: "Bathroom with freestanding tub, countertop basin and exterior window",
    },
    gallery: [
      {
        src: "/img/gal-05.jpg",
        alt: {
          es: "Vista del baño desde el dormitorio contiguo",
          en: "View of the bathroom from the adjoining bedroom",
        },
      },
      {
        src: "/img/proj-06.jpg",
        alt: {
          es: "Detalle de la butaca y la lámpara del vestidor",
          en: "Detail of the armchair and lamp in the dressing area",
        },
      },
    ],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
