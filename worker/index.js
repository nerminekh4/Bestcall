// Worker BestCall : sert le site statique (dossier dist) et envoie les formulaires par e-mail via Resend.
//
// - POST /api/devis        → e-mail à Marta
// - POST /api/candidature  → e-mail à contacto@ (CV et lettre en pièces jointes)
//
// L'e-mail part de contacto@bestcall.pt (domaine vérifié chez Resend), avec le nom du client
// comme nom d'expéditeur et son adresse en « Répondre à » : un clic sur Répondre écrit au client.
//
// Secret à créer dans Cloudflare (Workers & Pages → bestcall → Settings → Variables and Secrets) :
//   RESEND_API_KEY = la clé API Resend

const FROM_ADDRESS = "contacto@bestcall.pt";
const TO = {
  devis: ["marta.alves@bestcall.pt"],
  candidature: ["contacto@bestcall.pt"],
};
const MAX_FILE = 8 * 1024 * 1024; // 8 Mo par fichier
const LABELS = {
  nom: "Nom",
  email: "E-mail",
  telephone: "Téléphone",
  societe: "Société",
  projet: "Projet",
  poste: "Poste recherché",
  message: "Message",
  langue: "Langue du site",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const kind = url.pathname.replace(/\/+$/, "") === "/api/devis" ? "devis"
      : url.pathname.replace(/\/+$/, "") === "/api/candidature" ? "candidature" : null;

    if (!kind) return env.ASSETS.fetch(request);
    if (request.method !== "POST") return new Response("Method Not Allowed", { status: 405 });

    const back = backUrl(request, url);
    try {
      const form = await request.formData();
      // Champ piège anti-robots : rempli = robot, on fait comme si tout allait bien.
      if (clean(form.get("website"))) return redirect(back, `envoye=${kind}`);

      const data = {};
      for (const key of Object.keys(LABELS)) data[key] = clean(form.get(key));
      if (!data.nom || !isEmail(data.email)) return redirect(back, `erreur=${kind}`);
      if (kind === "devis" && !data.projet) return redirect(back, `erreur=${kind}`);
      if (kind === "candidature" && (!data.poste || !data.telephone)) return redirect(back, `erreur=${kind}`);

      const attachments = [];
      if (kind === "candidature") {
        for (const field of ["cv", "lettre"]) {
          const file = form.get(field);
          if (!file || typeof file === "string" || file.size === 0) continue;
          if (file.size > MAX_FILE) return redirect(back, `erreur=${kind}`);
          attachments.push({ filename: safeName(file.name, field), content: toBase64(await file.arrayBuffer()) });
        }
        if (!attachments.length) return redirect(back, `erreur=${kind}`);
      }

      const lang = (data.langue || "fr").toUpperCase();
      const who = data.societe ? `${data.nom}, ${data.societe}` : data.nom;
      const subject = kind === "devis"
        ? `Demande de devis (${lang}) — ${who}`
        : `Candidature (${lang}) — ${data.nom}${data.poste ? ", " + data.poste : ""}`;

      if (!env.RESEND_API_KEY) throw new Error("RESEND_API_KEY manquante");
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: `${displayName(data.nom)} (via bestcall.pt) <${FROM_ADDRESS}>`,
          to: TO[kind],
          reply_to: data.email,
          subject: oneLine(subject),
          html: html(kind, data),
          text: text(kind, data),
          ...(attachments.length ? { attachments } : {}),
        }),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
      return redirect(back, `envoye=${kind}`);
    } catch (err) {
      console.error(`Formulaire ${kind} : ${err && err.message ? err.message : String(err)}`);
      return redirect(back, `erreur=${kind}`);
    }
  },
};

// Revient sur la page du formulaire (même site uniquement).
function backUrl(request, url) {
  const ref = request.headers.get("Referer");
  try {
    const r = new URL(ref);
    if (r.host === url.host) return `${url.origin}${r.pathname}`;
  } catch {}
  return `${url.origin}/demander-un-devis/`;
}
function redirect(base, query) {
  return Response.redirect(`${base}?${query}#formulaire`, 303);
}
function clean(v) {
  return typeof v === "string" ? v.trim().slice(0, 5000) : "";
}
function oneLine(s) {
  return s.replace(/[\r\n]+/g, " ").slice(0, 200);
}
function displayName(s) {
  return oneLine(s).replace(/[<>"@,;:\\]/g, "").slice(0, 80) || "Visiteur";
}
function isEmail(s) {
  return /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(s) && s.length <= 254;
}
function safeName(name, fallback) {
  const n = String(name || "").replace(/[^\w.\- ]+/g, "_").slice(-100);
  return n || `${fallback}.pdf`;
}
function toBase64(buf) {
  const bytes = new Uint8Array(buf);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}
function esc(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
function rows(data) {
  return Object.entries(LABELS).filter(([k]) => data[k]);
}
function html(kind, data) {
  const title = kind === "devis" ? "Nouvelle demande de devis" : "Nouvelle candidature";
  const trs = rows(data)
    .map(([k, label]) => `<tr><td style="padding:8px 12px;color:#55607a;vertical-align:top;white-space:nowrap">${label}</td><td style="padding:8px 12px;color:#1b2c54">${esc(data[k]).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");
  return `<div style="font-family:Arial,sans-serif;max-width:640px">
<h2 style="color:#1b2c54;margin:0 0 12px">${title} — bestcall.pt</h2>
<table style="border-collapse:collapse;background:#faf7f1;border:1px solid #e6e0d4;border-radius:8px;width:100%">${trs}</table>
<p style="color:#55607a;font-size:13px;margin-top:16px">Pour répondre, cliquez simplement sur « Répondre » : le message ira à ${esc(data.email)}.</p>
</div>`;
}
function text(kind, data) {
  const title = kind === "devis" ? "Nouvelle demande de devis" : "Nouvelle candidature";
  return `${title} — bestcall.pt\n\n` + rows(data).map(([k, label]) => `${label} : ${data[k]}`).join("\n");
}
