import { defineArrayMember, defineField, defineType, type FieldDefinition } from "sanity";

const text = (name: string, title: string, description?: string) =>
  defineField({ name, title, description, type: "string", validation: (rule) => rule.required() });
const long = (name: string, title: string, description?: string) =>
  defineField({ name, title, description, type: "text", rows: 3, validation: (rule) => rule.required() });
const link = (name: string, title: string, description?: string) =>
  defineField({ name, title, description, type: "url" });

const photo = (name: string, title: string, required = true) =>
  defineField({
    name,
    title,
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Descripción de la foto",
        description: "Para personas que no ven la imagen. Déjala vacía si la foto solo decora.",
        type: "string",
      }),
    ],
    validation: (rule) => (required ? rule.required() : rule),
  });

const list = (name: string, title: string, fields: FieldDefinition[], preview: string, description?: string) =>
  defineField({
    name,
    title,
    description,
    type: "array",
    of: [defineArrayMember({ type: "object", fields, preview: { select: { title: preview } } })],
  });

const tags = (name: string, title: string) =>
  defineField({ name, title, type: "array", of: [defineArrayMember({ type: "string" })] });

/** Campos técnicos que el código usa para enlazar secciones: se ven, pero no se editan. */
const technical = (name: string, title: string) =>
  defineField({ name, title, type: "string", readOnly: true, hidden: true });

const iconOptions = [
  ["users", "Personas"],
  ["user-heart", "Persona"],
  ["heart-handshake", "Corazón y manos"],
  ["snowflake", "Copo de nieve"],
  ["microscope", "Microscopio"],
  ["compass", "Brújula"],
  ["shield-check", "Escudo"],
  ["shield-lock", "Candado"],
  ["calendar-heart", "Calendario con corazón"],
  ["calendar-check", "Calendario"],
  ["droplet", "Gota"],
  ["pill", "Pastilla"],
  ["flame", "Llama"],
  ["test-pipe", "Tubo de ensayo"],
  ["heartbeat", "Latido"],
  ["monitor", "Ecografía"],
  ["home-heart", "Casa con corazón"],
  ["baby-carriage", "Bebé"],
].map(([value, title]) => ({ value, title }));
const icon = defineField({ name: "icon", title: "Icono", type: "string", options: { list: iconOptions } });

const settings = defineType({
  name: "siteSettings",
  title: "Datos de contacto y redes",
  type: "document",
  fields: [
    defineField({
      name: "whatsapp",
      title: "WhatsApp",
      description: "Con el código del país y sin espacios. Ejemplo: 51999999999",
      type: "string",
      validation: (rule) => rule.required().regex(/^\d{10,15}$/, { name: "número con código de país" }),
    }),
    text("address", "Dirección"),
    defineField({ ...link("mapsUrl", "Enlace de Google Maps"), validation: (rule) => rule.required() }),
    defineField({ name: "hours", title: "Horario de atención", type: "text", rows: 2 }),
    link("facebook", "Facebook"),
    link("instagram", "Instagram"),
    link("tiktok", "TikTok"),
    link("youtube", "YouTube"),
    link("podcastUrl", "Enlace del podcast en Spotify"),
    defineField({ name: "podcastEpisode", title: "Texto del último episodio", type: "text", rows: 2 }),
  ],
  preview: { prepare: () => ({ title: "Datos de contacto y redes" }) },
});

const home = defineType({
  name: "homePage",
  title: "Inicio",
  type: "document",
  fields: [
    text("heroTitle", "Título principal"),
    long("heroText", "Texto principal"),
    photo("heroImage", "Foto principal"),
    list(
      "situations",
      "¿Cuál es tu situación?",
      [text("title", "Título"), long("text", "Texto"), photo("image", "Foto"), technical("href", "Destino")],
      "title",
      "La página está diseñada para cinco tarjetas.",
    ),
    photo("specialistsPhoto", "Foto del equipo"),
    long("trustText", "¿Por qué confiar? Texto"),
    defineField({
      name: "statsConfirmed",
      title: "Las cifras están confirmadas",
      description: "Si está apagado, la web publicada no muestra los años ni la cantidad de pacientes.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({ name: "years", title: "Años de experiencia", type: "number" }),
    defineField({ name: "patients", title: "Pacientes atendidos", type: "number" }),
  ],
  preview: { prepare: () => ({ title: "Inicio" }) },
});

const about = defineType({
  name: "aboutPage",
  title: "Nosotros",
  type: "document",
  fields: [
    text("heroTitle", "Título principal"),
    long("heroText", "Texto principal"),
    defineField({
      name: "gallery",
      title: "Fotos de la portada",
      description: "La portada usa seis fotos. Si hay menos, se repiten las primeras.",
      type: "array",
      // Debe llamarse "image": es el tipo con el que se guardan las fotos.
      of: [defineArrayMember({ ...photo("image", "Foto"), name: "image" })],
      validation: (rule) => rule.min(3).max(6),
    }),
    text("historyTitle", "Historia: título"),
    long("historyText", "Historia: texto"),
    list(
      "milestones",
      "Historia: hitos",
      [text("label", "Año o momento"), text("title", "Título"), long("text", "Texto"), photo("image", "Foto")],
      "label",
    ),
    long("mission", "Misión"),
    long("vision", "Visión"),
    list("values", "Valores", [icon, text("title", "Nombre"), long("text", "Texto")], "title"),
    long("quote", "Cita"),
    text("quoteAuthor", "Cita: nombre"),
    text("quoteRole", "Cita: cargo"),
    photo("quoteImage", "Cita: foto sin fondo"),
    list("places", "Espacios", [text("label", "Nombre"), photo("image", "Foto")], "label"),
    list(
      "procedures",
      "¿Dónde se realizan los procedimientos?",
      [text("title", "Lugar"), long("text", "Texto")],
      "title",
    ),
  ],
  preview: { prepare: () => ({ title: "Nosotros" }) },
});

const area = defineType({
  name: "area",
  title: "Área de atención",
  type: "document",
  groups: [
    { name: "main", title: "Presentación", default: true },
    { name: "services", title: "Servicios" },
    { name: "help", title: "Costos y preguntas" },
  ],
  fields: [
    ...[
      technical("slug", "Dirección de la página"),
      text("name", "Nombre"),
      long("summary", "Resumen en Inicio"),
      long("menuText", "Texto en el menú"),
      tags("highlights", "Servicios destacados en Inicio"),
      photo("cardImage", "Foto en Inicio y en el menú"),
      text("heroTitle", "Título principal"),
      long("heroText", "Texto principal"),
      photo("heroImage", "Foto principal"),
      text("heroCta", "Texto del segundo botón"),
      text("aboutTitle", "Explicación: título"),
      list(
        "about",
        "Explicación: tarjetas",
        [text("title", "Título"), long("text", "Texto"), photo("image", "Foto"), technical("tint", "Color detrás del texto")],
        "title",
      ),
      long("situationsText", "¿Cuál es tu situación? Texto"),
      list(
        "situations",
        "¿Cuál es tu situación? Tarjetas",
        [icon, text("title", "Título"), long("text", "Texto"), text("cta", "Texto del enlace"), technical("target", "Destino")],
        "title",
      ),
    ].map((field) => ({ ...field, group: "main" })),
    ...[
      text("servicesTitle", "Título"),
      long("servicesText", "Texto"),
      list(
        "groups",
        "Grupos de servicios",
        [
          technical("id", "Identificador"),
          text("title", "Nombre del grupo"),
          list("services", "Servicios", [text("name", "Nombre"), long("text", "Texto"), photo("image", "Foto")], "name"),
        ],
        "title",
      ),
      text("studiesTitle", "Estudios: título"),
      long("studiesText", "Estudios: texto"),
      tags("studies", "Estudios"),
    ].map((field) => ({ ...field, group: "services" })),
    ...[
      text("chatQuestion", "Primera consulta: mensaje de ejemplo"),
      long("trustText", "¿Por qué confiar? Texto"),
      long("trainingText", "Formación especializada: texto"),
      long("costsText", "Costos: texto"),
      list("costs", "Costos: filas", [text("title", "Título"), long("text", "Texto")], "title"),
      list(
        "faqs",
        "Preguntas frecuentes",
        [
          text("question", "Pregunta"),
          defineField({
            name: "answer",
            title: "Respuesta",
            description: "Aprobada por el equipo médico. Sin respuesta, la pregunta no aparece en la web publicada.",
            type: "text",
            rows: 4,
          }),
        ],
        "question",
      ),
    ].map((field) => ({ ...field, group: "help" })),
  ],
  preview: { select: { title: "name", media: "cardImage" } },
});

const order = defineField({
  name: "order",
  title: "Orden",
  description: "Los números menores aparecen primero.",
  type: "number",
  initialValue: 10,
});
const byOrder = { name: "order", title: "Orden", by: [{ field: "order", direction: "asc" as const }] };

const specialist = defineType({
  name: "specialist",
  title: "Especialista",
  type: "document",
  orderings: [byOrder],
  fields: [
    text("name", "Nombre", "Con el título. Ejemplo: Dra. Ana Pérez"),
    defineField({
      name: "confirmed",
      title: "Los datos están confirmados",
      description: "Si está apagado, no aparece en la web publicada.",
      type: "boolean",
      initialValue: false,
    }),
    text("specialty", "Especialidad"),
    defineField({ name: "founder", title: "Fundación", type: "string", options: { list: ["Cofundador", "Cofundadora"] } }),
    defineField({
      name: "areas",
      title: "Áreas donde atiende",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: {
        list: [
          { value: "fertilidad", title: "Fertilidad" },
          { value: "ginecologia", title: "Ginecología" },
          { value: "obstetricia", title: "Obstetricia" },
        ],
      },
    }),
    photo("photo", "Foto sin fondo", false),
    defineField({ name: "cmp", title: "CMP", type: "string" }),
    defineField({ name: "rne", title: "RNE", type: "string" }),
    list("education", "Formación", [text("title", "Título o especialidad"), text("place", "Institución, ciudad y país")], "title"),
    defineField({ name: "bio", title: "Experiencia", type: "text", rows: 4 }),
    defineField({
      name: "spot",
      title: "Lugar en la foto grupal de Inicio",
      type: "string",
      options: {
        list: [
          { value: "left", title: "Izquierda" },
          { value: "center", title: "Centro" },
          { value: "right", title: "Derecha" },
        ],
      },
    }),
    order,
  ],
  preview: { select: { title: "name", subtitle: "specialty", media: "photo" } },
});

const testimonial = defineType({
  name: "testimonial",
  title: "Testimonio",
  type: "document",
  orderings: [byOrder],
  fields: [
    long("quote", "Testimonio"),
    text("author", "Nombre", "Puede ser «Paciente anónimo»."),
    text("detail", "Detalle", "Ejemplo: Paciente de fertilidad"),
    photo("photo", "Foto", false),
    defineField({
      name: "authorized",
      title: "Tiene autorización por escrito",
      description: "Obligatorio para que aparezca en la web publicada.",
      type: "boolean",
      initialValue: false,
    }),
    order,
  ],
  preview: { select: { title: "author", subtitle: "quote", media: "photo" } },
});

const partner = defineType({
  name: "partner",
  title: "Convenio o respaldo",
  type: "document",
  orderings: [byOrder],
  fields: [
    text("name", "Nombre"),
    defineField({
      name: "kind",
      title: "Tipo",
      type: "string",
      options: {
        list: [
          { value: "convenio", title: "Convenio" },
          { value: "respaldo", title: "Acreditación o sociedad médica" },
        ],
        layout: "radio",
      },
      initialValue: "convenio",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "logo",
      title: "Logotipo",
      description: "Sin logotipo no aparece en la web publicada.",
      type: "image",
    }),
    link("url", "Página web"),
    order,
  ],
  preview: { select: { title: "name", subtitle: "kind", media: "logo" } },
});

export const schemaTypes = [settings, home, about, area, specialist, testimonial, partner];
