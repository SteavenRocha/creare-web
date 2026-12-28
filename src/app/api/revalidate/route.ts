import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { CONTENT_TAG } from "@/sanity/site-query";

/** Sanity llama aquí al publicar, para que el cambio se vea en la siguiente visita. */
export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_WEBHOOK_SECRET;
  if (!secret) return Response.json({ error: "Falta SANITY_WEBHOOK_SECRET" }, { status: 503 });

  const { isValidSignature } = await parseBody(request, secret);
  if (!isValidSignature) return Response.json({ error: "Firma no válida" }, { status: 401 });

  revalidateTag(CONTENT_TAG, { expire: 0 });
  return Response.json({ revalidated: true });
}
