/**
 * El portafolio real de Chyrris Technologies LLC.
 *
 * Regla absoluta de este archivo: no existe el estado "próximamente" ni el
 * candado. Cada producto listado aquí está en operación y se describe con
 * precisión. Un producto sin enlace de tienda conocido se publica igualmente,
 * con su descripción y sus enlaces reales — nunca como si no existiera.
 *
 * Los enlaces de tienda se resuelven desde `storeLinks` para que agregarlos sea
 * editar una sola línea (o definir una variable de entorno en el build) sin
 * tocar la interfaz.
 *
 * El portafolio real: 11 productos/negocios — el ecosistema (LeadPrime,
 * LicensePrime, Learning Tree, LeadSign, Owl Funding, Chyrris Pay), 3 apps
 * publicadas (Tzotzil Bible, Caymus Tank Calculator, Pócima Salvaje) y 2
 * negocios en operación (Owl Fenc, GroundPilot).
 *
 * Excepción única, por orden del dueño (17-dic-2026): Chyrris Pay se lista
 * marcado «en construcción» — sin fechas y sin prometer nada — porque forma
 * parte del posicionamiento del ecosistema. Todo lo demás está en operación.
 */

export type Locale = "en" | "es";

export type ProductLinkKind = "web" | "ios" | "android" | "page";

export interface ProductLink {
  kind: ProductLinkKind;
  /** Destino. Si está vacío, el enlace simplemente no se renderiza. */
  href: string;
  label: Record<Locale, string>;
  external: boolean;
}

export interface Product {
  key: string;
  name: string;
  /** Producto principal de la compañía: se renderiza destacado, no como una tarjeta más. */
  featured?: boolean;
  category: Record<Locale, string>;
  summary: Record<Locale, string>;
  /** Descripción larga, usada en la ficha del producto. */
  detail: Record<Locale, string>;
  /** Plataformas donde el producto está efectivamente publicado y en operación. */
  platforms: ReadonlyArray<"web" | "ios" | "android">;
  links: ProductLink[];
  /** Ruta interna del sitio con la ficha del producto, si existe. */
  page?: string;
  /** Estado propio cuando no hay enlaces (p. ej. «En construcción»); si falta, se usa el texto genérico de operación. */
  statusNote?: Record<Locale, string>;
  /** Icono servido desde /public (para productos sin derivados en AppImage). */
  iconPath?: string;
  /** Capturas reales servidas desde /public, para la galería de la ficha. */
  shots?: string[];
  /** Las capturas son horizontales (fotos/sitios) y se muestran a ancho completo. */
  wideShots?: boolean;
}

/**
 * Enlaces a las tiendas. Se pueden inyectar en build time con variables de
 * entorno (VITE_STORE_<KEY>_IOS / _ANDROID) para no versionar cambios de URL.
 * Los valores escritos abajo son los verificados en las fichas públicas de
 * cada tienda; una variable de entorno, si existe, tiene prioridad.
 *
 * Un slot vacío hace que el botón de esa tienda NO se renderice: el producto
 * sigue publicado y descrito, pero sin un enlace inventado que llevaría a un
 * 404. Para activarlo basta con pegar la URL abajo, o definir la variable de
 * entorno correspondiente en el build.
 */
const env = (key: string): string => {
  const bag =
    (typeof import.meta !== "undefined" && (import.meta as any).env) ||
    (typeof process !== "undefined" && process.env) ||
    {};
  const value = bag[key];
  return typeof value === "string" ? value.trim() : "";
};

export const storeLinks: Record<string, { ios: string; android: string }> = {
  leadprime: {
    ios: env("VITE_STORE_LEADPRIME_IOS") || "https://apps.apple.com/us/app/leadprime/id6758175502",
    android:
      env("VITE_STORE_LEADPRIME_ANDROID") ||
      "https://play.google.com/store/apps/details?id=com.leadprime.app",
  },
  "tzotzil-bible": {
    ios: env("VITE_STORE_TZOTZIL_IOS") || "https://apps.apple.com/us/app/tzotzil-bible/id6740210615",
    android:
      env("VITE_STORE_TZOTZIL_ANDROID") ||
      "https://play.google.com/store/apps/details?id=com.chyrris.tzotzilbible",
  },
  "caymus-tanks": {
    ios:
      env("VITE_STORE_CAYMUS_IOS") ||
      "https://apps.apple.com/us/app/caymus-tank-calculator/id6757967555",
    android: env("VITE_STORE_CAYMUS_ANDROID"),
  },
  "learning-tree": {
    ios:
      env("VITE_STORE_LEARNING_TREE_IOS") ||
      "https://apps.apple.com/us/app/learning-tree-family/id6827246848",
    android: env("VITE_STORE_LEARNING_TREE_ANDROID"),
  },
  "pocima-salvaje": {
    ios: env("VITE_STORE_POCIMA_IOS") || "https://apps.apple.com/us/app/pocima-salvaje/id6758255586",
    android: env("VITE_STORE_POCIMA_ANDROID"),
  },
};

const appStoreLabel: Record<Locale, string> = { en: "App Store", es: "App Store" };
const googlePlayLabel: Record<Locale, string> = { en: "Google Play", es: "Google Play" };

function storeEntries(key: string): ProductLink[] {
  const entry = storeLinks[key];
  if (!entry) return [];
  const out: ProductLink[] = [];
  if (entry.ios) out.push({ kind: "ios", href: entry.ios, label: appStoreLabel, external: true });
  if (entry.android) out.push({ kind: "android", href: entry.android, label: googlePlayLabel, external: true });
  return out;
}

const openLabel: Record<Locale, string> = { en: "Open app", es: "Abrir aplicación" };
const openWebAppLabel: Record<Locale, string> = { en: "Open web app", es: "Abrir app web" };
const visitLabel: Record<Locale, string> = { en: "Visit site", es: "Visitar sitio" };
const detailsLabel: Record<Locale, string> = { en: "Details", es: "Ficha" };
const docsLabel: Record<Locale, string> = { en: "Documentation", es: "Documentación" };
const familyWebAppLabel: Record<Locale, string> = { en: "Family web app", es: "App web de familias" };

export const products: Product[] = [
  {
    key: "leadprime",
    name: "LeadPrime",
    featured: true,
    category: { en: "Principal product · ARM for contractors", es: "Producto principal · ARM para contratistas" },
    summary: {
      en: "The first ARM — Agent Relationship Management — built for contractors: its agents work the relationship (leads, estimates, contracts, payments, follow-up); the owner only closes. In English and Spanish.",
      es: "El primer ARM — Agent Relationship Management — hecho para contratistas: sus agentes trabajan la relación (prospectos, estimados, contratos, pagos, seguimiento); el dueño solo cierra. En inglés y español.",
    },
    detail: {
      en: "LeadPrime is not a CRM: a CRM stores contacts and waits for the owner to work them. LeadPrime's AI agents work the relationship — answering in under a minute, booking estimates, collecting payments, sending documents for signature and following up — in one system, in English and Spanish. Sold and supported at leadprimecrm.chyrris.com.",
      es: "LeadPrime no es un CRM: un CRM guarda contactos y espera a que el dueño los trabaje. Los agentes de IA de LeadPrime trabajan la relación — responden en menos de un minuto, agendan estimados, cobran, envían documentos a firma y dan seguimiento — en un solo sistema, en inglés y español. Se vende y se atiende en leadprimecrm.chyrris.com.",
    },
    platforms: ["web", "ios", "android"],
    page: "/leadprime",
    iconPath: "/products/leadprime/icon-appstore-1024.jpg",
    shots: [
      "/products/leadprime/screenshot-appstore-1.jpg",
      "/products/leadprime/screenshot-appstore-2.jpg",
      "/products/leadprime/screenshot-appstore-3.jpg",
    ],
    links: [
      { kind: "web", href: "https://leadprimecrm.chyrris.com", label: openLabel, external: true },
      ...storeEntries("leadprime"),
      { kind: "page", href: "/leadprime", label: detailsLabel, external: false },
    ],
  },
  {
    key: "tzotzil-bible",
    name: "Tzotzil Bible",
    category: { en: "Language preservation", es: "Preservación lingüística" },
    summary: {
      en: "The Bible in Tzotzil, published on the web, iOS and Android. The complete Tzotzil text — 66 books, 31,105 verses — and it works fully offline.",
      es: "La Biblia en tzotzil, publicada en web, iOS y Android. El texto tzotzil completo — 66 libros, 31,105 versículos — y funciona totalmente sin conexión.",
    },
    detail: {
      en: "A bilingual Spanish/Tzotzil Bible that puts the text in the hands of Tzotzil-speaking communities on whichever device they already have.",
      es: "Una Biblia bilingüe español/tzotzil que pone el texto al alcance de las comunidades tzotziles en el dispositivo que ya tienen.",
    },
    platforms: ["web", "ios", "android"],
    page: "/tzotzil-bible",
    shots: [
      "/products/tzotzil-bible/screenshot-appstore-1.jpg",
      "/products/tzotzil-bible/screenshot-appstore-2.jpg",
      "/products/tzotzil-bible/screenshot-appstore-3.jpg",
    ],
    links: [
      { kind: "web", href: "https://bible.chyrris.com", label: openLabel, external: true },
      ...storeEntries("tzotzil-bible"),
      { kind: "page", href: "/tzotzil-bible", label: detailsLabel, external: false },
    ],
  },
  {
    key: "learning-tree",
    name: "Learning Tree",
    category: { en: "Family app · Powered by LeadPrime", es: "App de familias · Powered by LeadPrime" },
    summary: {
      en: "The family app of Learning Tree Family Childcare in Turlock, CA: check-in, daily summaries, the photo of the day and enrollment — no paper, no missed notes.",
      es: "La app de familias de Learning Tree Family Childcare en Turlock, CA: registro de entrada, resúmenes diarios, la foto del día e inscripción — sin papel, sin notas perdidas.",
    },
    detail: {
      en: "Parents get one-tap check-in and check-out, a daily summary (meals, nap, activities, teacher's note), the photo of the day, school notices and their enrollment packet in order. The childcare's own panel lives inside LeadPrime; the family app is its parent-facing face.",
      es: "Los padres tienen registro de entrada y salida con un toque, un resumen diario (comidas, siesta, actividades, nota de la maestra), la foto del día, avisos de la escuela y su paquete de inscripción en orden. El panel del childcare vive dentro de LeadPrime; la app de familias es su cara hacia los padres.",
    },
    platforms: ["web", "ios"],
    page: "/learning-tree",
    iconPath: "/products/learning-tree/icon-appstore-1024.jpg",
    shots: [
      "/products/learning-tree/screenshot-appstore-1.jpg",
      "/products/learning-tree/screenshot-appstore-2.jpg",
      "/products/learning-tree/screenshot-appstore-3.jpg",
    ],
    links: [
      { kind: "web", href: "https://edulearningtree.com", label: visitLabel, external: true },
      {
        kind: "web",
        href: "https://leadprime.chyrris.com/learning-tree-familia",
        label: familyWebAppLabel,
        external: true,
      },
      ...storeEntries("learning-tree"),
      { kind: "page", href: "/learning-tree", label: detailsLabel, external: false },
    ],
  },
  {
    key: "licenseprime",
    name: "LicensePrime",
    category: { en: "Contractor licensing exam prep · Web app", es: "Preparación para el examen de licencia · App web" },
    summary: {
      en: "LicensePrime takes a working contractor from “I sent my CSLB application” to “I hold my license”: 12-minute lessons, spaced-repetition practice, timed simulacros and a coach, in Spanish.",
      es: "LicensePrime lleva al contratista en activo de «ya envié mi solicitud al CSLB» a «ya tengo mi licencia»: lecciones de 12 minutos, práctica con repetición espaciada, simulacros cronometrados y un coach, en español.",
    },
    detail: {
      en: "A web app that prepares contractors for their CSLB licensing exam, starting with C-13 Fencing plus Law & Business. The app is in Spanish; the trade questions are in English, as on the real exam, with the Spanish next to them. At graduation it hands the contractor to LeadPrime.",
      es: "Una app web que prepara a los contratistas para su examen de licencia del CSLB, empezando con C-13 Fencing más Ley y Negocios. La app está en español; las preguntas del oficio están en inglés, como en el examen real, con el español al lado. Al graduarse, entrega al contratista a LeadPrime.",
    },
    platforms: ["web"],
    page: "/licenseprime",
    iconPath: "/products/licenseprime/icon-1024.png",
    shots: [
      "/products/licenseprime/screenshot-e2e-01-welcome.png",
      "/products/licenseprime/screenshot-e2e-10-lesson.png",
      "/products/licenseprime/screenshot-e2e-16-simulacro.png",
    ],
    links: [
      {
        kind: "web",
        href: "https://licence.chyrris.com",
        label: openWebAppLabel,
        external: true,
      },
      { kind: "page", href: "/licenseprime", label: detailsLabel, external: false },
    ],
  },
  {
    key: "leadsign",
    name: "LeadSign",
    category: { en: "Documents · E-signature", es: "Documentos · Firma electrónica" },
    summary: {
      en: "Documents and electronic signature inside the ecosystem: contracts and legal documents sent, signed and sealed, with the signed copy and its record kept on file.",
      es: "Documentos y firma electrónica dentro del ecosistema: contratos y documentos legales que se envían, se firman y quedan sellados, con la copia firmada y su registro en el expediente.",
    },
    detail: {
      en: "LeadSign is the signature layer of LeadPrime: the Legal Suite's documents flow into electronic signature, and every signed document is archived with its evidence. It is the same engine behind the ACH closing authorizations of the Sistema de Cierre.",
      es: "LeadSign es la capa de firma de LeadPrime: los documentos de la Legal Suite fluyen a la firma electrónica, y cada documento firmado se archiva con su evidencia. Es el mismo motor detrás de las autorizaciones ACH del Sistema de Cierre.",
    },
    platforms: ["web"],
    links: [
      { kind: "web", href: "https://leadprime.chyrris.com", label: openLabel, external: true },
    ],
  },
  {
    key: "owl-funding",
    name: "Owl Funding",
    category: { en: "Capital · Real-estate funding", es: "Capital · Fondeo de real estate" },
    summary: {
      en: "The capital arm of the ecosystem: funding for real-estate deals, operated by Owl Funding LLC with RCN Capital as its permanent lending partner.",
      es: "El brazo de capital del ecosistema: fondeo para deals de real estate, operado por Owl Funding LLC con RCN Capital como su socio permanente de fondeo.",
    },
    detail: {
      en: "Owl Funding LLC works the capital side of the ecosystem: it structures and funds real-estate deals for investors, with RCN Capital as permanent lending partner and its broker portal operated end to end by Chyrris.",
      es: "Owl Funding LLC trabaja el lado del capital del ecosistema: estructura y fondea deals de real estate para inversionistas, con RCN Capital como socio permanente de fondeo y su portal de broker operado de punta a punta por Chyrris.",
    },
    platforms: ["web"],
    links: [
      { kind: "web", href: "https://funding.chyrris.com", label: visitLabel, external: true },
    ],
  },
  {
    key: "chyrris-pay",
    name: "Chyrris Pay",
    category: { en: "Payments · In construction", es: "Pagos · En construcción" },
    summary: {
      en: "Our own payment platform, now in construction: payment processing designed for the local business and the contractors who serve it — our own code in front, a sponsoring bank behind.",
      es: "Nuestra propia plataforma de pagos, hoy en construcción: procesamiento pensado para el negocio local y los contratistas que lo atienden — código propio al frente, un banco patrocinador detrás.",
    },
    detail: {
      en: "Chyrris Pay is being built in stages, each one documented: our own platform in front of a sponsoring bank, so the local business processes payments without depending on a third party's contract. It is in construction; no launch date is promised.",
      es: "Chyrris Pay se construye por etapas, cada una documentada: plataforma propia al frente de un banco patrocinador, para que el negocio local procese pagos sin depender del contrato de un tercero. Está en construcción; no se promete fecha de lanzamiento.",
    },
    platforms: [],
    links: [],
    statusNote: { en: "In construction", es: "En construcción" },
  },
  {
    key: "caymus-tanks",
    name: "Caymus Tank Calculator",
    category: { en: "Wine industry", es: "Industria vinícola" },
    summary: {
      en: "Tank volume and conversion calculator for winemakers, running on an active subscription.",
      es: "Calculadora de volúmenes y conversiones de tanques para enólogos, con suscripción activa.",
    },
    detail: {
      en: "Built for cellar work: tank geometry, volume, and unit conversion during production, with a paid subscription and active customers.",
      es: "Hecha para el trabajo de bodega: geometría de tanques, volumen y conversión de unidades durante la producción, con suscripción de pago y clientes activos.",
    },
    platforms: ["ios"],
    page: "/caymus-tanks",
    shots: [
      "/products/caymus-tanks/screenshot-1.jpg",
      "/products/caymus-tanks/screenshot-2.jpg",
      "/products/caymus-tanks/screenshot-3.jpg",
    ],
    links: [
      ...storeEntries("caymus-tanks"),
      { kind: "page", href: "/caymus-tanks", label: detailsLabel, external: false },
    ],
  },
  {
    key: "pocima-salvaje",
    name: "Pócima Salvaje",
    category: { en: "Natural medicine", es: "Medicina natural" },
    summary: {
      en: "A Spanish-language reference of medicinal plants and traditional remedies — 693 plants and 482 conditions, free on iOS.",
      es: "Una referencia en español de plantas medicinales y remedios tradicionales — 693 plantas y 482 padecimientos, gratis en iOS.",
    },
    detail: {
      en: "A reference on medicinal plants and traditional remedies with an assistant that answers questions about preparation and properties.",
      es: "Una referencia sobre plantas medicinales y remedios tradicionales, con un asistente que responde preguntas sobre preparación y propiedades.",
    },
    platforms: ["ios"],
    page: "/pocima-salvaje",
    shots: [
      "/products/pocima-salvaje/screenshot-1.jpg",
      "/products/pocima-salvaje/screenshot-2.jpg",
      "/products/pocima-salvaje/screenshot-3.jpg",
    ],
    links: [
      ...storeEntries("pocima-salvaje"),
      { kind: "page", href: "/pocima-salvaje", label: detailsLabel, external: false },
    ],
  },
  {
    key: "owl-fenc",
    name: "Owl Fenc",
    category: { en: "Fencing contractor · Operating business", es: "Negocio de cercas · Negocio en operación" },
    summary: {
      en: "Fencing business operating at owlfenc.com: wood and ornamental metal fence installation in Fairfield, Vacaville and Napa.",
      es: "Negocio de cercas en operación en owlfenc.com: instalación de cercas de madera y de metal ornamental en Fairfield, Vacaville y Napa.",
    },
    detail: {
      en: "Owl Fenc installs and replaces wood fences and ornamental metal fences — also chain-link, vinyl and decking — for homeowners across Fairfield, Vacaville, Napa and nearby Solano and Contra Costa communities. Every estimate is in person, free, and itemized in writing.",
      es: "Owl Fenc instala y reemplaza cercas de madera y de metal ornamental — también chain-link, vinil y decking — para propietarios en Fairfield, Vacaville, Napa y comunidades cercanas de Solano y Contra Costa. Todo estimado es presencial, gratuito y detallado por escrito.",
    },
    platforms: ["web"],
    page: "/owl-fenc",
    iconPath: "/products/owl-fenc/favicon.png",
    shots: [
      "/products/owl-fenc/hero_family_wood_privacy_fence.webp",
      "/products/owl-fenc/cedar_horizontal_privacy_fence.webp",
      "/products/owl-fenc/modern_horizontal_privacy_fence.webp",
    ],
    wideShots: true,
    links: [
      { kind: "web", href: "https://owlfenc.com", label: visitLabel, external: true },
      { kind: "page", href: "/owl-fenc", label: detailsLabel, external: false },
    ],
  },
  {
    key: "groundpilot",
    name: "GroundPilot",
    category: { en: "Ground work · Operating business", es: "Trabajo de suelo · Negocio en operación" },
    summary: {
      en: "Concrete breaking & post hole drilling in Fairfield, CA — skid-steer work for contractors and homeowners, powered by LeadPrime.",
      es: "Demolición de concreto y perforación de hoyos para postes en Fairfield, CA — trabajo con skid steer para contratistas y propietarios, powered by LeadPrime.",
    },
    detail: {
      en: "GroundPilot does two things with a skid steer, hydraulic breaker and auger: concrete breaking and post hole drilling, across Fairfield, Suisun City, Vacaville and the surrounding area. Its leads land in LeadPrime, where its agent Kate answers and books.",
      es: "GroundPilot hace dos cosas con un skid steer, martillo hidráulico y barrena: demolición de concreto y perforación de hoyos para postes, en Fairfield, Suisun City, Vacaville y la zona. Sus prospectos llegan a LeadPrime, donde su agente Kate responde y agenda.",
    },
    platforms: ["web"],
    page: "/groundpilot",
    iconPath: "/products/groundpilot/icon-512.png",
    shots: [
      "/products/groundpilot/hero-concrete-breaking-1200.webp",
      "/products/groundpilot/post-hole-drilling-1200.webp",
    ],
    wideShots: true,
    links: [
      { kind: "web", href: "https://groundpilott.com", label: visitLabel, external: true },
      { kind: "page", href: "/groundpilot", label: detailsLabel, external: false },
    ],
  },
];

export const featuredProduct = products.find((p) => p.featured)!;
export const otherProducts = products.filter((p) => !p.featured);

export const platformLabels: Record<"web" | "ios" | "android", Record<Locale, string>> = {
  web: { en: "Web", es: "Web" },
  ios: { en: "iOS", es: "iOS" },
  android: { en: "Android", es: "Android" },
};
