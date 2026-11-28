import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PATHS, isLang } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { EMAIL, INSTAGRAM, INSTAGRAM_URL, contactPage, aboutPage, seo } from "@/lib/content";
import ContactForm from "@/components/ContactForm";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return buildMetadata(lang, PATHS.contact, seo.contact.title, seo.contact.desc);
}

export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const c = contactPage;
  return (
    <section className="page-head">
      <div className="wrap contact-grid">
        <div>
          <p className="eyebrow coral">{c.eyebrow[lang]}</p>
          <h1 className="display-h">
            {c.titleA[lang]} <span className="it">{c.titleB[lang]}</span>
          </h1>
          <p className="lead">{c.text[lang]}</p>
          <ul className="contact-list">
            <li>
              <span className="k">{c.form.email[lang]}</span>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
            <li>
              <span className="k">Instagram</span>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">@{INSTAGRAM}</a>
            </li>
            <li>
              <span className="k">{lang === "tr" ? "Şehir" : lang === "en" ? "Cities" : "Qytetet"}</span>
              <span style={{ fontSize: 19 }}>{aboutPage.cities[lang]}</span>
            </li>
          </ul>
        </div>
        <ContactForm lang={lang} />
      </div>
    </section>
  );
}
