// Cloudflare Pages Function: first-party conversion events.
// No cookies, no identifiers, no cross-site tracking.

const allowedEvents = new Set([
  "cta_click",
  "case_study_open",
  "case_to_contact",
  "pricing_to_contact",
  "email_click",
  "outbound_link",
  "career_enquiry",
  "resume_view",
  "resume_download",
  "enquiry_submitted",
]);

function clean(value, max = 160) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F]/g, "").trim().slice(0, max);
}

export async function onRequestPost({ request, env }) {
  const url = new URL(request.url);
  const origin = request.headers.get("Origin");
  if (origin && origin !== url.origin) {
    return new Response(null, { status: 403 });
  }

  let body;
  try {
    body = await request.json();
  } catch (_) {
    return new Response(null, { status: 204 });
  }

  const event = clean(body && body.event, 60);
  if (!allowedEvents.has(event)) {
    return new Response(null, { status: 204 });
  }

  const path = clean(body.path, 200);
  const label = clean(body.label, 160);
  const location = clean(body.location, 80);
  const type = clean(body.type, 40);
  const budget = clean(body.budget, 40);

  try {
    if (env && env.ANALYTICS && typeof env.ANALYTICS.writeDataPoint === "function") {
      env.ANALYTICS.writeDataPoint({
        blobs: [event, path, label, location],
        doubles: [1],
      });
    }
  } catch (_) {
    // Measurement must never affect the page.
  }

  // Workers Logs is the fallback destination when Analytics Engine is not bound.
  console.log(JSON.stringify({ event, path, label, location, type, budget, at: new Date().toISOString() }));

  return new Response(null, {
    status: 204,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function onRequestGet() {
  return new Response("Method not allowed", { status: 405 });
}
