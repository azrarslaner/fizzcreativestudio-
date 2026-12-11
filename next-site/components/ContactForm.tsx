"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PATHS, href, type Lang } from "@/lib/i18n";
import { EMAIL, contactPage } from "@/lib/content";

// Copy of every enquiry also goes to the internal panel (Firestore, create-only rule). Public web key by design.
const PANEL_URL =
  "https://firestore.googleapis.com/v1/projects/fizz-takip/databases/(default)/documents/talepler?key=AIzaSyDKrTa4UE51XYf_KEB5TolGhnpueygXXtE";
function sendToPanel(p: { name: string; email: string; phone: string; brand: string; message: string; interests: string[]; lang: string; website: string }) {
  if (p.website) return;
  const str = (v: string, n: number) => ({ stringValue: v.slice(0, n) });
  const message = [p.message, p.brand ? `Marka: ${p.brand}` : "", `Dil: ${p.lang}`].filter(Boolean).join("\n\n");
  fetch(PANEL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    keepalive: true,
    body: JSON.stringify({
      fields: {
        name: str(p.name, 100),
        email: str(p.email, 200),
        phone: str(p.phone, 60),
        service: str(p.interests.join(", "), 200),
        message: str(message, 2800),
        source: { stringValue: "site" },
        status: { stringValue: "yeni" },
        created: { integerValue: String(Date.now()) },
      },
    }),
  }).catch(() => {});
}

type Errors = Partial<Record<"name" | "email" | "message" | "consent", string>>;
type Status = "idle" | "sending" | "ok" | "notConfigured" | "failed";

export default function ContactForm({ lang }: { lang: Lang }) {
  const f = contactPage.form;
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [picked, setPicked] = useState<string[]>([]);
  const started = useRef(0);
  const statusRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    started.current = Date.now();
    const s = new URLSearchParams(window.location.search).get("service");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the ?service= preset once after hydration
    if (s && f.interests.some((i) => i.v === s)) setPicked([s]);
  }, [f.interests]);

  const toggle = (v: string) => setPicked((p) => (p.includes(v) ? p.filter((x) => x !== v) : [...p, v]));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const val = (k: string) => String(fd.get(k) ?? "").trim();
    const next: Errors = {};
    if (!val("name")) next.name = f.required[lang];
    if (!val("email")) next.email = f.required[lang];
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val("email"))) next.email = f.invalidEmail[lang];
    if (val("message").length < 10) next.message = f.tooShort[lang];
    if (!fd.get("consent")) next.consent = f.consentRequired[lang];
    setErrors(next);
    if (Object.keys(next).length) {
      const first = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      first?.focus();
      return;
    }
    setStatus("sending");
    try {
      // Static hosting (GitHub Pages) has no server, so the exported site posts to a form-to-email service.
      const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
      const payload = {
        name: val("name"),
        email: val("email"),
        brand: val("brand"),
        phone: val("phone"),
        message: val("message"),
        interests: picked,
        consent: true,
        lang,
        website: val("website"),
        elapsed: Date.now() - started.current,
      };
      const res = endpoint
        ? await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              _subject: `Fizz. web sitesi: ${payload.name}`,
              _template: "table",
              _captcha: "false",
              _honey: payload.website,
              _replyto: payload.email,
              Ad: payload.name,
              "E-posta": payload.email,
              Marka: payload.brand,
              Telefon: payload.phone,
              Hizmetler: picked.join(", "),
              Mesaj: payload.message,
              Dil: lang,
            }),
          })
        : await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
      if (res.ok) {
        sendToPanel({ ...payload, interests: picked });
        setStatus("ok");
        formRef.current?.reset();
        setPicked([]);
      } else if (res.status === 503) setStatus("notConfigured");
      else if (res.status === 422) {
        const j = (await res.json().catch(() => ({}))) as { errors?: Errors };
        setErrors(j.errors ?? {});
        setStatus("idle");
      } else setStatus("failed");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => statusRef.current?.focus(), 50);
  }

  const err = (k: keyof Errors) => (errors[k] ? <p className="err" id={`e-${k}`}>{errors[k]}</p> : null);
  const inv = (k: keyof Errors) => ({ "aria-invalid": errors[k] ? (true as const) : undefined, "aria-describedby": errors[k] ? `e-${k}` : undefined });

  return (
    <form className="form" ref={formRef} onSubmit={onSubmit} noValidate aria-describedby="form-status">
      {Object.keys(errors).length > 0 && (
        <p className="status bad" role="alert">{f.fixErrors[lang]}</p>
      )}
      <div className="field">
        <label htmlFor="c-name">{f.name[lang]}</label>
        <input id="c-name" name="name" type="text" autoComplete="name" required {...inv("name")} />
        {err("name")}
      </div>
      <div className="row2">
        <div className="field">
          <label htmlFor="c-email">{f.email[lang]}</label>
          <input id="c-email" name="email" type="email" autoComplete="email" required {...inv("email")} />
          {err("email")}
        </div>
        <div className="field">
          <label htmlFor="c-brand">{f.brand[lang]}</label>
          <input id="c-brand" name="brand" type="text" autoComplete="organization" />
        </div>
      </div>
      <fieldset className="field">
        <legend>{f.services[lang]}</legend>
        <div className="opts">
          {f.interests.map((i) => (
            <label className="opt" key={i.v}>
              <input type="checkbox" checked={picked.includes(i.v)} onChange={() => toggle(i.v)} />
              <span>{i.l[lang]}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="field">
        <label htmlFor="c-msg">{f.message[lang]}</label>
        <textarea id="c-msg" name="message" required {...inv("message")} />
        {err("message")}
      </div>
      <div className="field">
        <label htmlFor="c-phone">{f.phone[lang]}</label>
        <input id="c-phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="field">
        <label className="consent">
          <input type="checkbox" name="consent" {...inv("consent")} />
          <span>
            {f.consent[lang]}{" "}
            <Link href={href(lang, PATHS.privacy)} target="_blank">
              {contactPage.eyebrow[lang] && (lang === "tr" ? "Gizlilik" : lang === "en" ? "Privacy" : "Privatësia")}
            </Link>
          </span>
        </label>
        {err("consent")}
      </div>
      <button className="btn" type="submit" disabled={status === "sending"} style={{ justifyContent: "center", width: "100%" }}>
        {status === "sending" ? f.sending[lang] : f.send[lang]}
      </button>
      <div id="form-status" ref={statusRef} tabIndex={-1} aria-live="polite">
        {status === "ok" && <p className="status ok">{f.success[lang]}</p>}
        {status === "notConfigured" && (
          <p className="status bad">
            {f.notConfigured[lang]} <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        )}
        {status === "failed" && (
          <p className="status bad">
            {f.failed[lang]} <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        )}
      </div>
    </form>
  );
}
