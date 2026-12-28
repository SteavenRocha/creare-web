export type Img = {
  src: string;
  alt: string;
  /** Punto de interés elegido en Sanity, de 0 a 1. */
  focus?: { x: number; y: number } | null;
};

export type Settings = {
  whatsapp: string;
  address: string;
  mapsUrl: string;
  hours?: string;
  facebook?: string;
  instagram?: string;
  tiktok?: string;
  youtube?: string;
  podcastUrl?: string;
  podcastEpisode?: string;
};

export type HomeSituation = TextItem & {
  image?: Img | null;
  /** Ruta interna, por ejemplo "/servicios/fertilidad#tratamientos". */
  href: string;
};

export type Home = {
  heroTitle: string;
  heroText: string;
  heroImage: Img;
  situations: HomeSituation[];
  specialistsPhoto: Img;
  trustText: string;
  /** Las cifras solo salen en producción si CREARE las confirmó. */
  statsConfirmed: boolean;
  years?: number;
  patients?: number;
};

export type Milestone = { label: string; title: string; text: string; image: Img };
export type TextItem = { title: string; text: string };

export type About = {
  heroTitle: string;
  heroText: string;
  gallery: Img[];
  historyTitle: string;
  historyText: string;
  milestones: Milestone[];
  mission: string;
  vision: string;
  values: (TextItem & { icon: string })[];
  quote: string;
  quoteAuthor: string;
  quoteRole: string;
  quoteImage: Img;
  places: { label: string; image: Img }[];
  procedures: TextItem[];
};

export type Situation = {
  icon: string;
  title: string;
  text: string;
  cta: string;
  /** id de la sección de la misma página, por ejemplo "primera-consulta". */
  target: string;
};

export type Service = { name: string; text: string; image: Img };
export type ServiceGroup = { id: string; title: string; services: Service[] };
export type Faq = { question: string; answer?: string };

export type AreaSlug = "fertilidad" | "ginecologia" | "obstetricia";

export type Area = {
  slug: AreaSlug;
  name: string;
  summary: string;
  menuText: string;
  highlights: string[];
  cardImage: Img;
  heroTitle: string;
  heroText: string;
  heroImage: Img;
  heroCta: string;
  aboutTitle: string;
  /** `tint`: color que aclara la foto detrás del texto. */
  about: { title: string; text: string; image: Img; tint?: string }[];
  situationsText: string;
  situations: Situation[];
  servicesTitle: string;
  servicesText: string;
  groups: ServiceGroup[];
  studiesTitle: string;
  studiesText: string;
  studies: string[];
  chatQuestion: string;
  trustText: string;
  trainingText: string;
  costsText: string;
  costs: TextItem[];
  faqs: Faq[];
};

export type Specialist = {
  id: string;
  name: string;
  specialty: string;
  /** "Cofundador" o "Cofundadora", si corresponde. */
  founder?: string;
  /** Dónde aparece en la foto grupal del Inicio. */
  spot?: "left" | "center" | "right";
  areas: AreaSlug[];
  photo?: Img | null;
  cmp?: string;
  rne?: string;
  education?: { title: string; place: string }[];
  bio?: string;
  confirmed: boolean;
};

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  detail: string;
  photo?: Img | null;
  authorized: boolean;
};

export type Partner = {
  id: string;
  name: string;
  kind: "convenio" | "respaldo";
  logo?: Img | null;
  url?: string;
};
