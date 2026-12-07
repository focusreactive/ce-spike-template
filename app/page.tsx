import { put, get } from "@vercel/blob";
export const dynamic = "force-dynamic";
// Throwaway check: did the Deploy button create a Blob store and connect it to this project?
export default async function Page() {
  let blob = "no Blob store connected";
  if (process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID) {
    try {
      const at = new Date().toISOString();
      await put("check/last.json", JSON.stringify({ at }), { access: "private", allowOverwrite: true, contentType: "application/json" });
      const r = await get("check/last.json", { access: "private", useCache: false });
      const back = JSON.parse(await new Response(r!.stream).text());
      blob = back.at === at ? "Blob store works (write + read) via " + (process.env.BLOB_READ_WRITE_TOKEN ? "token" : "OIDC") : "Blob read returned something else";
    } catch (e) { blob = "Blob error: " + (e as Error).message; }
  }
  return (<main>
    <h1>content-engineer deploy check</h1>
    <p>Storage: <b>{blob}</b></p>
    <p>Owner password set: <b>{process.env.OWNER_PASSWORD ? "yes" : "no"}</b></p>
  </main>);
}
