import type { About, Home, Partner, Settings, Specialist, Testimonial } from "./types";

// Contenido inicial tomado del diseño. Se usa mientras no haya un proyecto de
// Sanity conectado y para la primera carga con `pnpm seed`.

export const settings: Settings = {
  whatsapp: "51958785898",
  address: "Av. Los Rubíes N.º 810, Trujillo, La Libertad",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Av.%20Los%20Rub%C3%ADes%20810%2C%20Trujillo%2C%20La%20Libertad",
};

export const home: Home = {
  heroTitle: "Medicina reproductiva con un enfoque humano, en Trujillo.",
  heroText:
    "Somos CREARE, centro de reproducción asistida. Te orientamos en fertilidad, ginecología y obstetricia para que decidas con información clara.",
  heroImage: { src: "/images/inicio/portada.webp", alt: "" },
  situations: [
    {
      title: "Buscamos un embarazo",
      text: "Conoce los primeros pasos y qué estudios pueden orientarte.",
      image: { src: "/images/inicio/situacion-embarazo.webp", alt: "" },
      href: "/servicios/fertilidad#diagnostico",
    },
    {
      title: "Quiero ser madre sin pareja",
      text: "Te orientamos sobre las opciones disponibles para ti.",
      image: { src: "/images/inicio/situacion-madre.webp", alt: "" },
      href: "/servicios/fertilidad#tratamientos",
    },
    {
      title: "Somos una pareja de mujeres",
      text: "Conversemos sobre las opciones para formar su familia.",
      image: { src: "/images/inicio/situacion-pareja.webp", alt: "" },
      href: "/servicios/fertilidad#tratamientos",
    },
    {
      title: "Quiero preservar mi fertilidad",
      text: "Infórmate con calma antes de decidir.",
      image: { src: "/images/inicio/situacion-preservar.webp", alt: "" },
      href: "/servicios/fertilidad#preservacion",
    },
    {
      title: "Quiero evaluar mi fertilidad masculina",
      text: "Conoce los estudios que ayudan a evaluarla.",
      image: { src: "/images/inicio/situacion-masculina.webp", alt: "" },
      href: "/servicios/fertilidad#diagnostico",
    },
  ],
  specialistsPhoto: {
    src: "/images/inicio/especialistas.webp",
    alt: "Tres integrantes del equipo de CREARE en la recepción",
  },
  trustText: "Cada historia es única. Por eso unimos ciencia, experiencia médica y calidad humana.",
  statsConfirmed: false,
  years: 10,
  patients: 250,
};

export const about: About = {
  heroTitle: "La ciencia nos guía. Las personas nos inspiran.",
  heroText:
    "CREARE es un centro de reproducción asistida en Trujillo. Atendemos fertilidad, ginecología y obstetricia con un equipo que te explica cada paso.",
  gallery: [
    { src: "/images/nosotros/mascota.webp", alt: "Mascota de CREARE saludando" },
    { src: "/images/nosotros/equipo-recepcion.webp", alt: "Tres integrantes de CREARE en la recepción" },
    { src: "/images/nosotros/ecografo.webp", alt: "Ecógrafo en uso" },
    { src: "/images/nosotros/equipo-asistencial.webp", alt: "Equipo asistencial de CREARE" },
  ],
  historyTitle: "Conoce cómo hemos ido construyendo nuestro camino.",
  historyText:
    "CREARE nace de la experiencia de sus fundadores y de un propósito compartido: acercar una medicina reproductiva especializada a Trujillo.",
  milestones: [
    {
      label: "Antes",
      title: "La experiencia de sus fundadores.",
      text: "Hito por confirmar con CREARE.",
      image: { src: "/images/nosotros/manos.webp", alt: "" },
    },
    {
      label: "2026",
      title: "Abre CREARE.",
      text: "El centro inicia su atención en Trujillo.",
      image: { src: "/images/inicio/especialistas.webp", alt: "Tres integrantes de CREARE en la recepción" },
    },
    {
      label: "Hoy",
      title: "Atención en tres áreas.",
      text: "Fertilidad, ginecología y obstetricia en un mismo lugar.",
      image: { src: "/images/nosotros/equipo-asistencial.webp", alt: "Equipo asistencial de CREARE" },
    },
  ],
  mission:
    "Brindar atención especializada en salud reproductiva, con información clara y respeto por las decisiones de cada persona.",
  vision: "Ser un centro referente en reproducción asistida en el norte del Perú.",
  values: [
    {
      icon: "heart-handshake",
      title: "Empatía y cercanía",
      text: "Escuchamos y comprendemos tus necesidades, respetando tus emociones, decisiones y tiempos.",
    },
    {
      icon: "microscope",
      title: "Compromiso científico",
      text: "Guiamos nuestra atención mediante el conocimiento médico, la evidencia científica y el aprendizaje continuo.",
    },
    {
      icon: "shield-check",
      title: "Transparencia",
      text: "Te explicamos tus opciones, sus límites y sus costos antes de que decidas.",
    },
    {
      icon: "shield-lock",
      title: "Confidencialidad",
      text: "Cuidamos tu información y respetamos tu privacidad.",
    },
  ],
  quote:
    "Creemos que la medicina reproductiva va más allá de los tratamientos. Significa escuchar, comprender y poner nuestra experiencia al servicio de las personas que confían en nosotros.",
  quoteAuthor: "Dr. Juan Rojas",
  quoteRole: "Cofundador de CREARE",
  quoteImage: { src: "/images/nosotros/juan-rojas-cita.webp", alt: "Dr. Juan Rojas" },
  places: [
    { label: "Recepción", image: { src: "/images/inicio/recepcion.webp", alt: "Recepción de CREARE" } },
    { label: "Consultorio (muestra)", image: { src: "/images/inicio/portada.webp", alt: "Imagen de muestra de un consultorio" } },
    { label: "Laboratorio (muestra)", image: { src: "/images/inicio/laboratorio.webp", alt: "Imagen de muestra de un laboratorio" } },
  ],
  procedures: [
    { title: "En CREARE", text: "Consultas y controles. Lista de procedimientos por confirmar." },
    { title: "En centros externos", text: "Procedimientos y nombre del centro por confirmar." },
    { title: "Siempre lo sabrás antes", text: "Te informamos el lugar antes de programar tu procedimiento." },
  ],
};

export const specialists: Specialist[] = [
  {
    id: "juan-rojas",
    name: "Dr. Juan Rojas",
    specialty: "Especialidad por confirmar",
    founder: "Cofundador",
    spot: "right",
    areas: ["fertilidad", "ginecologia", "obstetricia"],
    photo: { src: "/images/especialistas/juan-rojas.webp", alt: "Dr. Juan Rojas" },
    confirmed: false,
  },
  {
    id: "xanadu-salazar",
    name: "Dra. Xanadu Salazar",
    specialty: "Especialidad por confirmar",
    founder: "Cofundadora",
    spot: "left",
    areas: ["fertilidad", "ginecologia", "obstetricia"],
    photo: { src: "/images/especialistas/xanadu-salazar.webp", alt: "Dra. Xanadu Salazar" },
    confirmed: false,
  },
  {
    id: "por-confirmar",
    name: "Nombre por confirmar",
    specialty: "Cargo y especialidad por confirmar",
    spot: "center",
    areas: ["fertilidad", "ginecologia", "obstetricia"],
    photo: null,
    confirmed: false,
  },
];

export const testimonials: Testimonial[] = [1, 2, 3].map((n) => ({
  id: `muestra-${n}`,
  quote:
    n === 2
      ? "Texto de muestra. Un testimonio breve también puede ser anónimo."
      : "Texto de muestra. Aquí irá la experiencia real de una persona atendida en CREARE, publicada solo con su autorización por escrito.",
  author: n === 2 ? "Paciente anónimo" : "Nombre de la persona",
  detail: "Paciente de fertilidad",
  photo: null,
  authorized: false,
}));

export const partners: Partner[] = [
  ...[1, 2, 3, 4].map((n) => ({ id: `convenio-${n}`, name: "Logo por confirmar", kind: "convenio" as const, logo: null })),
  { id: "respaldo-1", name: "Acreditación por confirmar", kind: "respaldo", logo: null },
  { id: "respaldo-2", name: "Sociedad médica por confirmar", kind: "respaldo", logo: null },
];
