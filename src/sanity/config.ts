import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schema";

/** Documentos únicos: se editan, pero no se crean ni se borran. */
const singletons = [
  { id: "siteSettings", type: "siteSettings", title: "Datos de contacto y redes" },
  { id: "homePage", type: "homePage", title: "Inicio" },
  { id: "aboutPage", type: "aboutPage", title: "Nosotros" },
  { id: "area-fertilidad", type: "area", title: "Fertilidad" },
  { id: "area-ginecologia", type: "area", title: "Ginecología" },
  { id: "area-obstetricia", type: "area", title: "Obstetricia" },
];
const fixedTypes = new Set(singletons.map((item) => item.type));

export const studioConfig = (projectId: string, dataset: string) =>
  defineConfig({
    name: "creare",
    title: "CREARE",
    basePath: "/studio",
    projectId,
    dataset,
    schema: { types: schemaTypes },
    plugins: [
      structureTool({
        title: "Contenido",
        structure: (S) =>
          S.list()
            .title("Contenido")
            .items([
              ...singletons.map((item) =>
                S.listItem()
                  .id(item.id)
                  .title(item.title)
                  .child(S.document().schemaType(item.type).documentId(item.id).title(item.title)),
              ),
              S.divider(),
              S.documentTypeListItem("specialist").title("Especialistas"),
              S.documentTypeListItem("testimonial").title("Testimonios"),
              S.documentTypeListItem("partner").title("Convenios y respaldo"),
            ]),
      }),
    ],
    document: {
      newDocumentOptions: (items) => items.filter((item) => !fixedTypes.has(item.templateId)),
      actions: (actions, { schemaType }) =>
        fixedTypes.has(schemaType)
          ? actions.filter(({ action }) => action && ["publish", "discardChanges", "restore"].includes(action))
          : actions,
    },
  });
