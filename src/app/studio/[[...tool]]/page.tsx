import { connection } from "next/server";
import { hasSanity, sanityEnv } from "@/lib/env";
import { Studio } from "@/sanity/studio";

export default async function StudioPage() {
  await connection();
  if (!hasSanity) {
    return (
      <main style={{ fontFamily: "system-ui", maxWidth: 560, margin: "15vh auto", padding: 24, lineHeight: 1.6 }}>
        <h1>El panel aún no está conectado</h1>
        <p>
          Falta la variable <code>SANITY_PROJECT_ID</code>. Los pasos están en el README, en la sección “Sanity”.
        </p>
      </main>
    );
  }
  return <Studio projectId={sanityEnv.projectId} dataset={sanityEnv.dataset} />;
}
