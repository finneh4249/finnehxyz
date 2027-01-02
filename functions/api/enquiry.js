// Cloudflare Pages Function: enquiry intake.
//
// Reports success only after the message is accepted by the configured mail
// provider. When delivery is not configured it returns a clear failure and the
// site keeps the direct email address visible.

const MAX = {
  name: 120,
  email: 254,
  message: 5000,
  source: 200,
  context: 200,
};

const allowedTypes = new Set(["project", "axion", "career"]);
const allowedBudgets = new Set(["", "under-3k", "3k-10k", "10k-30k", "30k-plus"]);

function clean(value, max) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, max);
}

function wantsHtml(request) {
  const accept = request.headers.get("Accept") || "";
  return accept.includes("text/html") && !accept.includes("application/json");
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function fail(request, status, message, code) {
  if (wantsHtml(request)) {
    const target = code === "delivery_unconfigured" ? "unconfigured" : "error";
    return Response.redirect(new URL(`/contact/?status=${target}`, request.url).toString(), 303);
  }
  return json({ ok: false, error: message, code }, status);
}

function analyticsPoint(env, blobs, doubles = [1]) {
  try {
    if (env && env.ANALYTICS && typeof env.ANALYTICS.writeDataPoint === "function") {
      env.ANALYTICS.writeDataPoint({ blobs, doubles });
    }
  } catch (_) {
    // Analytics must not affect delivery.
  }
}

export async function onRequestPost({ request, env }) {
  const url = new URL(request.url);
  const origin = request.headers.get("Origin");
  if (origin && origin !== url.origin) {
    return fail(request, 403, "This request did not come from this site.", "bad_origin");
  }

  let data;
  try {
    const contentType = request.headers.get("Content-Type") || "";
    if (contentType.includes("application/json")) {
      data = await request.json();
    } else {
      const form = await request.formData();
      data = Object.fromEntries(form.entries());
    }
  } catch (_) {
    return fail(request, 400, "The form could not be read.", "bad_payload");
  }

  if (!data || typeof data !== "object") {
    return fail(request, 400, "The form could not be read.", "bad_payload");
  }

  // Honeypot. A real user never sees this field.
  if (clean(data.company, 200)) {
    return fail(request, 400, "The form could not be submitted.", "spam");
  }

  // Time trap. The browser sets this on page load. Missing is allowed so a
  // no-JavaScript submission still works.
  const startedAt = Number.parseInt(String(data.startedAt || "0"), 10);
  if (Number.isFinite(startedAt) && startedAt > 0) {
    const elapsed = Date.now() - startedAt;
    if (elapsed < 1000 || elapsed > 7 * 24 * 60 * 60 * 1000) {
      return fail(request, 400, "The form could not be submitted.", "spam");
    }
  }

  const name = clean(data.name, MAX.name);
  const email = clean(data.email, MAX.email);
  const message = clean(data.message, MAX.message);
  const type = clean(data.type, 20) || "project";
  const budget = clean(data.budget, 40);
  const source = clean(data.source, MAX.source);
  const context = clean(data.context, MAX.context);

  if (name.length < 1) {
    return fail(request, 400, "Enter your name.", "invalid_name");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return fail(request, 400, "Enter a valid email address.", "invalid_email");
  }
  if (message.length < 20) {
    return fail(request, 400, "Add a little more detail to the brief.", "invalid_message");
  }
  if (!allowedTypes.has(type)) {
    return fail(request, 400, "Choose a project or a role enquiry.", "invalid_type");
  }
  if (!allowedBudgets.has(budget)) {
    return fail(request, 400, "Choose a valid budget range.", "invalid_budget");
  }

  // Turnstile is optional. If the secret is configured, the token is required.
  if (env.TURNSTILE_SECRET_KEY) {
    const token = clean(data["cf-turnstile-response"], 2048);
    if (!token) {
      return fail(request, 400, "Complete the verification and try again.", "turnstile_missing");
    }
    const verifyBody = new URLSearchParams({
      secret: env.TURNSTILE_SECRET_KEY,
      response: token,
      remoteip: request.headers.get("CF-Connecting-IP") || "",
    });
    const verification = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: verifyBody,
    });
    const result = await verification.json().catch(() => ({ success: false }));
    if (!result.success) {
      return fail(request, 400, "Verification failed. Try again.", "turnstile_failed");
    }
  }

  const resendKey = env.RESEND_API_KEY;
  const to = env.ENQUIRY_TO;
  const from = env.ENQUIRY_FROM;

  if (!resendKey || !to || !from) {
    console.error(
      JSON.stringify({
        event: "enquiry_failed",
        reason: "delivery_unconfigured",
        at: new Date().toISOString(),
      })
    );
    return fail(
      request,
      503,
      "The form is not connected to email delivery yet. Email ethan@finneh.xyz directly.",
      "delivery_unconfigured"
    );
  }

  const subjectType = type === "career" ? "Role" : type === "axion" ? "Axion" : "Project";
  const subject = `[${subjectType}] Enquiry from ${name}`;
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Type: ${type}`,
    `Budget: ${budget || "not specified"}`,
    `Source: ${source || "not specified"}`,
    `Context: ${context || "not specified"}`,
    "",
    message,
  ].join("\n");

  let delivery;
  try {
    delivery = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject,
        text,
      }),
    });
  } catch (_) {
    console.error(JSON.stringify({ event: "enquiry_failed", reason: "network", at: new Date().toISOString() }));
    return fail(request, 502, "The message could not be delivered. Email ethan@finneh.xyz directly.", "delivery_failed");
  }

  if (!delivery.ok) {
    console.error(
      JSON.stringify({
        event: "enquiry_failed",
        reason: `provider_${delivery.status}`,
        at: new Date().toISOString(),
      })
    );
    return fail(request, 502, "The message could not be delivered. Email ethan@finneh.xyz directly.", "delivery_failed");
  }

  console.log(
    JSON.stringify({
      event: "enquiry_submitted",
      type,
      budget: budget || null,
      source: source || null,
      context: context || null,
      at: new Date().toISOString(),
    })
  );
  analyticsPoint(env, ["enquiry_submitted", type, budget || "", context || ""]);

  if (wantsHtml(request)) {
    return Response.redirect(new URL("/thanks/", request.url).toString(), 303);
  }
  return json({ ok: true });
}

export async function onRequestGet() {
  return json({ ok: false, error: "Method not allowed." }, 405);
}
