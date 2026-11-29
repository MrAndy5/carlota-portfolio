export type ArtworkCategory =
  | 'illustration'
  | 'prints'
  | 'cyanotypes'
  | 'wip';

export interface ArtworkItem {
  id: string;
  title: string;
  subtitle: string;
  section: string;
  category: ArtworkCategory;
  image: string;
  caption: string;
  aspect?: 'portrait' | 'landscape' | 'square';
}

export interface SkillItem {
  code: string;
  name: string;
  level: 'Advanced' | 'Intermediate';
  accentBg: string;
  accentText: string;
}

export interface NavItem {
  id: string;
  num: string;
  label: string;
  href: string;
}

export const ARTIST_INFO = {
  name: 'Carlota Sánchez de Ágreda',
  shortName: 'C. Sánchez de Ágreda',
  role: 'VISUAL ARTIST',
  years: '2026–2027',
  pdfPath: './PORTFOLIO.pdf',
  pdfDownloadName: 'Carlota_Sanchez_de_Agreda_Portfolio_2026_2027.pdf',
  heroBg: './assets/hero/hero-bg.webp',
  portrait: './assets/about/carlota-portrait.webp',
  bioParagraphs: [
    'Soy Carlota, una estudiante de Bellas Artes, con una profunda pasión por materializar ideas y crear obras con una conceptualización. La multidisciplinariedad de mi área de estudio me ha permitido investigar y trabajar desde artes manuales hasta artes más gráficas.',
    'Considero la creatividad como un pensamiento y una manera de conectar con el mundo. Me interesa la exploración con imágenes como herramienta de comunicación así cómo la construcción de universos visuales a través de referencias.',
  ],
  contact: {
    email: 'Csanworkshop@gmail.com',
    phoneDisplay: '636 347 760',
    phoneHref: 'tel:+34636347760',
    whatsappHref: 'https://wa.me/34636347760',
    instagramHandle: '@cs.artt',
    instagramHref: 'https://instagram.com/cs.artt',
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', num: '01', label: 'About', href: '#about' },
  { id: 'illustration', num: '02', label: 'Illustration', href: '#illustration' },
  { id: 'prints', num: '03', label: 'Prints', href: '#prints' },
  { id: 'cyanotypes', num: '04', label: 'Cyanotypes', href: '#cyanotypes' },
  { id: 'in-progress', num: '05', label: 'In Progress', href: '#in-progress' },
  { id: 'contact', num: '06', label: 'Contact', href: '#contact' },
];

export const SKILLS: SkillItem[] = [
  {
    code: 'Ps',
    name: 'Adobe Photoshop',
    level: 'Advanced',
    accentBg: 'bg-[#001E36] border-[#31A8FF]/40',
    accentText: 'text-[#31A8FF]',
  },
  {
    code: 'Ai',
    name: 'Adobe Illustrator',
    level: 'Intermediate',
    accentBg: 'bg-[#330000] border-[#FF9A00]/40',
    accentText: 'text-[#FF9A00]',
  },
  {
    code: 'Id',
    name: 'Adobe InDesign',
    level: 'Intermediate',
    accentBg: 'bg-[#49021F] border-[#FF3366]/40',
    accentText: 'text-[#FF3366]',
  },
];

export const ILLUSTRATION_SECTION = {
  eyebrow: 'SHAPING VISUAL STORIES THAT SPEAK VOLUMES',
  title: 'LADY OF SHALOTT',
  scriptTitle: 'Poemario',
  description:
    'Elaboración de un imaginario visual y maquetación ficticia de la obra La Dama de Shalott de Alfred Tennyson. Estos autores, inspirados de la corriente artística del prerrafaelismo, llevan a cabo la elaboración de obras directamente inspiradas de la Edad Media, fundando así el ‘Medievalismo’, concepto por el que estas ilustraciones fueron creadas.',
  subGalleryTitle: 'ILUSTRACIONES CON SUS RESPECTIVOS FRAGMENTOS',
  editionItems: [
    {
      id: 'shalott-cover',
      title: 'Cubierta — Lady of Shalott',
      subtitle: 'Cubierta y contraguarda',
      section: '02 / Illustration',
      category: 'illustration',
      image: './assets/projects/illustrations/shalott-cover.webp',
      caption:
        'Cubierta en acabado piel oscura con estampado dorado para la maquetación ficticia del poemario La Dama de Shalott.',
      aspect: 'portrait',
    },
    {
      id: 'shalott-endpaper',
      title: 'Contraguarda ornamental',
      subtitle: 'Cubierta y contraguarda',
      section: '02 / Illustration',
      category: 'illustration',
      image: './assets/projects/illustrations/shalott-endpaper.webp',
      caption:
        'Guarda interior con motivo damasco oscuro inspirada en la estética prerrafaelita y medievalista.',
      aspect: 'portrait',
    },
    {
      id: 'shalott-mockup',
      title: 'Mockup editorial del poemario',
      subtitle: 'Presentación física ficticia',
      section: '02 / Illustration',
      category: 'illustration',
      image: './assets/projects/illustrations/shalott-mockup.webp',
      caption:
        'Maquetación ficticia y volumen encuadernado de Lady of Shalott de Alfred Tennyson.',
      aspect: 'landscape',
    },
  ] satisfies ArtworkItem[],
  plates: [
    {
      id: 'shalott-illus-01',
      title: 'Ilustración I — La barca hacia Camelot',
      subtitle: 'Poemario Ilustrado · Parte I',
      section: '02 / Illustration',
      category: 'illustration',
      image: './assets/projects/illustrations/shalott-illus-01.webp',
      caption:
        'Ilustración original inspirada en el medievalismo y los versos de Alfred Tennyson.',
      aspect: 'portrait',
    },
    {
      id: 'shalott-poem-01',
      title: 'Fragmento I — The Lady of Shalott',
      subtitle: 'Versos originales · Parte I',
      section: '02 / Illustration',
      category: 'illustration',
      image: './assets/projects/illustrations/shalott-poem-01.webp',
      caption:
        'Pliego interior con la primera parte del poema de Alfred Tennyson en inglés acompañada de detalles de estandarte.',
      aspect: 'portrait',
    },
    {
      id: 'shalott-illus-02',
      title: 'Ilustración II — La dama ante el espejo',
      subtitle: 'Poemario Ilustrado · Parte II',
      section: '02 / Illustration',
      category: 'illustration',
      image: './assets/projects/illustrations/shalott-illus-02.webp',
      caption:
        'Composición interior de la Dama en su estancia, evocando el trazo prerrafaelita.',
      aspect: 'portrait',
    },
    {
      id: 'shalott-poem-02',
      title: 'Fragmento II — The Lady of Shalott',
      subtitle: 'Versos originales · Parte II',
      section: '02 / Illustration',
      category: 'illustration',
      image: './assets/projects/illustrations/shalott-poem-02.webp',
      caption:
        'Pliego interior con la segunda parte del poema original en inglés.',
      aspect: 'portrait',
    },
    {
      id: 'shalott-illus-03',
      title: 'Ilustración III — Sir Lancelot',
      subtitle: 'Poemario Ilustrado · Parte III',
      section: '02 / Illustration',
      category: 'illustration',
      image: './assets/projects/illustrations/shalott-illus-03.webp',
      caption:
        'Estudio medievalista del caballero Sir Lancelot a caballo entre los campos de Camelot.',
      aspect: 'portrait',
    },
    {
      id: 'shalott-poem-03',
      title: 'Fragmento III — The Lady of Shalott',
      subtitle: 'Versos originales · Parte III',
      section: '02 / Illustration',
      category: 'illustration',
      image: './assets/projects/illustrations/shalott-poem-03.webp',
      caption:
        'Pliego interior con la tercera parte del poema original en inglés.',
      aspect: 'portrait',
    },
    {
      id: 'shalott-illus-04',
      title: 'Ilustración IV — Arcos góticos',
      subtitle: 'Poemario Ilustrado · Elemento arquitectónico',
      section: '02 / Illustration',
      category: 'illustration',
      image: './assets/projects/illustrations/shalott-illus-04.webp',
      caption:
        'Detalle arquitectónico de arcadas medievales integrado en el imaginario visual del poemario.',
      aspect: 'portrait',
    },
    {
      id: 'shalott-poem-04',
      title: 'Fragmento IV — The Lady of Shalott',
      subtitle: 'Versos originales · Parte IV',
      section: '02 / Illustration',
      category: 'illustration',
      image: './assets/projects/illustrations/shalott-poem-04.webp',
      caption:
        'Pliego interior final con los versos de despedida de La Dama de Shalott.',
      aspect: 'portrait',
    },
    {
      id: 'shalott-illus-05',
      title: 'Ilustración V — La isla y la torre',
      subtitle: 'Poemario Ilustrado · Lámina de paisaje',
      section: '02 / Illustration',
      category: 'illustration',
      image: './assets/projects/illustrations/shalott-illus-05.webp',
      caption:
        'La torre sobre la isla de Shalott rodeada por las aguas que fluyen hacia Camelot.',
      aspect: 'portrait',
    },
    {
      id: 'shalott-illus-06',
      title: 'Ilustración VI — El telar encantado',
      subtitle: 'Poemario Ilustrado · Lámina interior',
      section: '02 / Illustration',
      category: 'illustration',
      image: './assets/projects/illustrations/shalott-illus-06.webp',
      caption:
        'La Dama de Shalott tejiendo en su telar la red mágica de sombras del mundo exterior.',
      aspect: 'portrait',
    },
  ] satisfies ArtworkItem[],
};

export const PRINTS_SECTION = {
  scriptTitle: 'Prints',
  introSubtitle:
    'Selección de proyectos gráficos que exploran la tipografía, composición visual y comunicación.',
  magazineSubtitle:
    'Planteamiento de una revista ficticia que da visibilidad a marcas emergentes.',
  posters: [
    {
      id: 'poster-federico-1936',
      title: 'Para Rafael / Federico 1936',
      subtitle: 'Cartelería experimental',
      section: '03 / Prints',
      category: 'prints',
      image: './assets/projects/prints/poster-federico-1936.webp',
      caption:
        'Cartel experimental que combina fotografía, caligrafía manuscrita y composición tipográfica en contraste bitonal.',
      aspect: 'portrait',
    },
    {
      id: 'poster-the-body',
      title: 'The Body',
      subtitle: 'Cartelería experimental',
      section: '03 / Prints',
      category: 'prints',
      image: './assets/projects/prints/poster-the-body.webp',
      caption:
        'Composición gráfica en rosa y negro con tipografía gótica vertical y collage cinematográfico.',
      aspect: 'portrait',
    },
    {
      id: 'poster-these-boots',
      title: 'These Boots Are Made For Walking!',
      subtitle: 'Cartelería experimental',
      section: '03 / Prints',
      category: 'prints',
      image: './assets/projects/prints/poster-these-boots.webp',
      caption:
        'Cartel editorial estructurado en retícula fotográfica modular sobre papel cálido.',
      aspect: 'portrait',
    },
  ] satisfies ArtworkItem[],
  magazine: [
    {
      id: 'mag-dinosaur-cover',
      title: 'Dinosaur Designs — Portada',
      subtitle: 'Revista ficticia para marcas emergentes',
      section: '03 / Prints',
      category: 'prints',
      image: './assets/projects/prints/mag-dinosaur-cover.webp',
      caption:
        'Portada de la revista ficticia dedicada a dar visibilidad a marcas emergentes de diseño y joyería escultórica.',
      aspect: 'portrait',
    },
    {
      id: 'mag-dinosaur-interior',
      title: 'Dinosaur Designs — Maquetación interior',
      subtitle: 'Editorial de producto y texto',
      section: '03 / Prints',
      category: 'prints',
      image: './assets/projects/prints/mag-dinosaur-interior.webp',
      caption:
        'Página interior con composición limpia de producto escultórico y columnas editoriales.',
      aspect: 'portrait',
    },
    {
      id: 'mag-hands-on',
      title: 'Hands On — Editorial',
      subtitle: 'Revista ficticia · Tipografía y fotografía',
      section: '03 / Prints',
      category: 'prints',
      image: './assets/projects/prints/mag-hands-on.webp',
      caption:
        'Pliego editorial “Hands On” integrando titular condensado de alto impacto, fotografía y caja de texto asimétrica.',
      aspect: 'portrait',
    },
    {
      id: 'mag-dinosaur-spread',
      title: 'Dinosaur Designs — Doble página',
      subtitle: 'Vista de pliego completo',
      section: '03 / Prints',
      category: 'prints',
      image: './assets/projects/prints/mag-dinosaur-spread.webp',
      caption:
        'Visualización en doble página del diálogo entre fotografía de dirección artística y maquetación editorial.',
      aspect: 'landscape',
    },
  ] satisfies ArtworkItem[],
};

export const CYANOTYPES_SECTION = {
  title: 'SACRED VANITY',
  scriptSubtitle: 'experimentación con el tejido y la fotosensibilidad',
  description:
    'Este proyecto explora a través de la elaboración de un archivo, cómo elementos que encuentran su origen en la devoción y en lo sagrado, cambian su significado cuando se incorporan a la indumentaria y a la cultura visual, descontextualizándose así, convertidos en ornamento, símbolo de estatus y provocación.',
  references: [
    {
      id: 'cyano-ref-01',
      title: 'Referente I — Cruz enjoyada',
      subtitle: 'Archivo visual · Devoción y ornamento',
      section: '04 / Cyanotypes',
      category: 'cyanotypes',
      image: './assets/projects/cyanotypes/ref-01.webp',
      caption:
        'Referencia visual de orfebrería sacra incorporada al archivo de Sacred Vanity.',
      aspect: 'square',
    },
    {
      id: 'cyano-ref-02',
      title: 'Referente II — Sagrado Corazón bordado',
      subtitle: 'Archivo visual · Textil devocional',
      section: '04 / Cyanotypes',
      category: 'cyanotypes',
      image: './assets/projects/cyanotypes/ref-02.webp',
      caption:
        'Referencia textil de iconografía devocional bordada con lentejuelas y metal.',
      aspect: 'square',
    },
    {
      id: 'cyano-ref-03',
      title: 'Referente III — Velo y cruz en pasarela',
      subtitle: 'Archivo visual · Indumentaria',
      section: '04 / Cyanotypes',
      category: 'cyanotypes',
      image: './assets/projects/cyanotypes/ref-03.webp',
      caption:
        'Descontextualización del velo y la cruz en la indumentaria contemporánea.',
      aspect: 'square',
    },
    {
      id: 'cyano-ref-04',
      title: 'Referente IV — Mitra ornamental',
      subtitle: 'Archivo visual · Símbolo de estatus',
      section: '04 / Cyanotypes',
      category: 'cyanotypes',
      image: './assets/projects/cyanotypes/ref-04.webp',
      caption:
        'Elementos litúrgicos recontextualizados como ornamento y provocación en moda.',
      aspect: 'portrait',
    },
  ] satisfies ArtworkItem[],
  archive: [
    {
      id: 'cyano-portada',
      title: 'Portada — Sello Sacred Vanity',
      subtitle: 'Portada · Estampación cianotipia',
      section: '04 / Cyanotypes',
      category: 'cyanotypes',
      image: './assets/projects/cyanotypes/cyano-portada.webp',
      caption:
        'Portada del archivo impresa mediante emulsión cianotípica sobre tejido deshilachado.',
      aspect: 'square',
    },
    {
      id: 'cyano-negativos',
      title: 'Negativos fotográficos',
      subtitle: 'Proceso · Acetatos y matrices',
      section: '04 / Cyanotypes',
      category: 'cyanotypes',
      image: './assets/projects/cyanotypes/cyano-negativos.webp',
      caption:
        'Negativos de alto contraste preparados para la insolación solar sobre tejido fotosensible.',
      aspect: 'square',
    },
    {
      id: 'cyano-burlap-edge',
      title: 'Detalle de arpillera deshilachada',
      subtitle: 'Soporte textil · Azul Prusia',
      section: '04 / Cyanotypes',
      category: 'cyanotypes',
      image: './assets/projects/cyanotypes/cyano-burlap-edge.webp',
      caption:
        'Experimentación matérica con las fibras y bordes deshilachados de arpillera impregnados en azul de Prusia.',
      aspect: 'square',
    },
    {
      id: 'cyano-seal-print',
      title: 'Matriz gráfica Sacred Vanity',
      subtitle: 'Estampación sobre soporte claro',
      section: '04 / Cyanotypes',
      category: 'cyanotypes',
      image: './assets/projects/cyanotypes/cyano-seal-print.webp',
      caption:
        'Prueba de sello y tipografía gótica en azul cianotipia.',
      aspect: 'square',
    },
    {
      id: 'cyano-veil-blue',
      title: 'Velo en cianotipia',
      subtitle: 'Prueba fotosensible sobre tela',
      section: '04 / Cyanotypes',
      category: 'cyanotypes',
      image: './assets/projects/cyanotypes/cyano-veil-blue.webp',
      caption:
        'Traslación fotográfica del velo sagrado a cianotipia textil.',
      aspect: 'portrait',
    },
    {
      id: 'cyano-heart-linen',
      title: 'Sagrado Corazón I — Lino crudo',
      subtitle: 'Archivo textil · Cianotipia',
      section: '04 / Cyanotypes',
      category: 'cyanotypes',
      image: './assets/projects/cyanotypes/cyano-heart-linen.webp',
      caption:
        'Estampación azul cianotipia del Sagrado Corazón sobre tejido natural con contraste suave.',
      aspect: 'landscape',
    },
    {
      id: 'cyano-heart-indigo',
      title: 'Sagrado Corazón II — Índigo profundo',
      subtitle: 'Archivo textil · Doble exposición',
      section: '04 / Cyanotypes',
      category: 'cyanotypes',
      image: './assets/projects/cyanotypes/cyano-heart-indigo.webp',
      caption:
        'Saturación intensa en azul de Prusia revelando la trama del tejido bajo el motivo devocional.',
      aspect: 'landscape',
    },
    {
      id: 'cyano-heart-weave',
      title: 'Sagrado Corazón III — Trama abierta',
      subtitle: 'Archivo textil · Detalle de tejido',
      section: '04 / Cyanotypes',
      category: 'cyanotypes',
      image: './assets/projects/cyanotypes/cyano-heart-weave.webp',
      caption:
        'Detalle cercano de la absorción del pigmento fotosensible en arpillera de trama abierta.',
      aspect: 'landscape',
    },
    {
      id: 'cyano-cross-beaded',
      title: 'Cruz ornamentada en cianotipia',
      subtitle: 'Archivo textil · Cianotipia',
      section: '04 / Cyanotypes',
      category: 'cyanotypes',
      image: './assets/projects/cyanotypes/cyano-cross-beaded.webp',
      caption:
        'Insolación del negativo de cruz enjoyada sobre tela tratada.',
      aspect: 'portrait',
    },
    {
      id: 'cyano-cross-raw',
      title: 'Cruz sobre lino natural',
      subtitle: 'Archivo textil · Cianotipia',
      section: '04 / Cyanotypes',
      category: 'cyanotypes',
      image: './assets/projects/cyanotypes/cyano-cross-raw.webp',
      caption:
        'Prueba positiva de cruz en azul cianotipia sobre tejido crudo.',
      aspect: 'portrait',
    },
    {
      id: 'cyano-mitre',
      title: 'Mitra en cianotipia',
      subtitle: 'Archivo textil · Cianotipia',
      section: '04 / Cyanotypes',
      category: 'cyanotypes',
      image: './assets/projects/cyanotypes/cyano-mitre.webp',
      caption:
        'Representación fotosensible de mitra eclesiástica sobre tela azul.',
      aspect: 'square',
    },
  ] satisfies ArtworkItem[],
};

export const WIP_SECTION = {
  title: 'PROYECTOS CREATIVOS',
  subtitle: 'EN DESARROLLO',
  scriptTag: 'Tfg',
  conceptTitle: 'Concepto',
  conceptDescription:
    'Con este trabajo final de grado, busco estudiar la pervivencia y transformación de imaginarios medievales en la cultura visual contemporánea, en este caso en contenido audiovisual y moda. Experimentar con un formato de comunicación contemporáneo, la prensa rosa, y crear una revista ficticia cuestionando los idearios que deben descontextualizarse y transformarse para pervivir en la actualidad.',
  researchTitle: 'Visual Research',
  researchDescription:
    'El proyecto comienza con una búsqueda visual de referentes, piezas culturales en las que se aprecia este fenómeno etc. Tomando como primera referencia la revista de Cher ‘Sanctuary’ de 1995.',
  experimentationTitle: 'Experimentación y dirección de arte',
  figurinCaption:
    'bocetos de un figurín y sus texturas, para su posterior formalización para la sección de moda ‘’dress it up’’, ‘’put it on’’.',
  conceptRefs: [
    {
      id: 'wip-concept-01',
      title: 'Referente medieval I',
      subtitle: 'TFG · Concepto',
      section: '05 / In Progress (TFG)',
      category: 'wip',
      image: './assets/projects/wip/concept-01.webp',
      caption:
        'Imaginario pictórico prerrafaelita y caballeresco como punto de partida conceptual.',
      aspect: 'landscape',
    },
    {
      id: 'wip-concept-02',
      title: 'Referente de indumentaria contemporánea',
      subtitle: 'TFG · Concepto',
      section: '05 / In Progress (TFG)',
      category: 'wip',
      image: './assets/projects/wip/concept-02.webp',
      caption:
        'Traducción de mangas acuchilladas y volúmenes medievales a la moda contemporánea.',
      aspect: 'landscape',
    },
    {
      id: 'wip-concept-03',
      title: 'Referente audiovisual medieval',
      subtitle: 'TFG · Concepto',
      section: '05 / In Progress (TFG)',
      category: 'wip',
      image: './assets/projects/wip/concept-03.webp',
      caption:
        'Pervivencia de tocados cónicos y estética medieval en producciones audiovisuales.',
      aspect: 'landscape',
    },
  ] satisfies ArtworkItem[],
  researchPlates: [
    {
      id: 'wip-research-britney',
      title: 'Prensa pop 90s / 2000s',
      subtitle: 'Visual Research · Formato prensa rosa',
      section: '05 / In Progress (TFG)',
      category: 'wip',
      image: './assets/projects/wip/research-01-britney.webp',
      caption:
        'Referente gráfico de revistas juveniles y prensa pop de finales de los 90 y principios de los 2000.',
      aspect: 'portrait',
    },
    {
      id: 'wip-research-scoop',
      title: 'Maquetación de moda Scoop',
      subtitle: 'Visual Research · Estética editorial',
      section: '05 / In Progress (TFG)',
      category: 'wip',
      image: './assets/projects/wip/research-02-scoop.webp',
      caption:
        'Referencia de composición de página, tipografía y recortes de estilismo (“dress it up”).',
      aspect: 'portrait',
    },
    {
      id: 'wip-research-sanctuary',
      title: 'Revista Sanctuary de Cher (1995)',
      subtitle: 'Visual Research · Referencia principal',
      section: '05 / In Progress (TFG)',
      category: 'wip',
      image: './assets/projects/wip/research-03-sanctuary.webp',
      caption:
        'Primera referencia del proyecto: la revista Sanctuary de Cher (1995), donde lo gótico y medieval dialoga con el catálogo pop.',
      aspect: 'landscape',
    },
  ] satisfies ArtworkItem[],
  moodboard: {
    id: 'wip-moodboard',
    title: 'Moodboard — Visual Research TFG',
    subtitle: 'Imaginario prerrafaelita, cine, pasarela y prensa',
    section: '05 / In Progress (TFG)',
    category: 'wip',
    image: './assets/projects/wip/moodboard-composite.webp',
    caption:
      'Collage de investigación visual reuniendo pintura prerrafaelita, fotogramas cinematográficos, pasarela contemporánea, paleta cromática y catálogos de los 90.',
    aspect: 'landscape',
  } satisfies ArtworkItem,
  experimentation: [
    {
      id: 'wip-exp-fatum',
      title: 'Fatum Fortes Adiuvat',
      subtitle: 'Experimentación gráfica',
      section: '05 / In Progress (TFG)',
      category: 'wip',
      image: './assets/projects/wip/exp-fatum-fortes.webp',
      caption:
        'Grabado y prueba tipográfica “Fatum Fortes Adiuvat” en alto contraste azul oscuro y granate.',
      aspect: 'portrait',
    },
    {
      id: 'wip-exp-helmet',
      title: 'Yelmo y ornamentación',
      subtitle: 'Dirección de arte',
      section: '05 / In Progress (TFG)',
      category: 'wip',
      image: './assets/projects/wip/exp-helmet.webp',
      caption:
        'Composición de dirección de arte fusionando armadura medieval metálica con filigranas orgánicas.',
      aspect: 'landscape',
    },
    {
      id: 'wip-exp-figurin',
      title: 'Bocetos de figurín y texturas',
      subtitle: 'Sección de moda “dress it up”, “put it on”',
      section: '05 / In Progress (TFG)',
      category: 'wip',
      image: './assets/projects/wip/exp-figurin.webp',
      caption:
        'Bocetos de un figurín y sus texturas metálicas y denim, para su posterior formalización para la sección de moda “dress it up”, “put it on”.',
      aspect: 'portrait',
    },
  ] satisfies ArtworkItem[],
  prototype: {
    id: 'wip-proto-polaines',
    title: 'Jugglery Is So Back — The Polaines All Star',
    subtitle: 'Prototipo gráfico · Work In Progress',
    section: '05 / In Progress (TFG)',
    category: 'wip',
    image: './assets/projects/wip/proto-polaines.webp',
    caption:
      'Prototipo gráfico para la revista ficticia del TFG reinterpretando las polainas medievales bajo códigos de cultura sneaker y prensa pop.',
    aspect: 'portrait',
  } satisfies ArtworkItem,
};

export const ALL_ARTWORKS: ArtworkItem[] = [
  ...ILLUSTRATION_SECTION.editionItems,
  ...ILLUSTRATION_SECTION.plates,
  ...PRINTS_SECTION.posters,
  ...PRINTS_SECTION.magazine,
  ...CYANOTYPES_SECTION.references,
  ...CYANOTYPES_SECTION.archive,
  ...WIP_SECTION.conceptRefs,
  ...WIP_SECTION.researchPlates,
  WIP_SECTION.moodboard,
  ...WIP_SECTION.experimentation,
  WIP_SECTION.prototype,
];
