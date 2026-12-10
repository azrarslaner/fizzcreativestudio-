import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PATHS, isLang } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { GOOGLE_REVIEW_URL, PHONE, PHONE_TEL, EMAIL, INSTAGRAM, INSTAGRAM_URL, contactPage, aboutPage, seo } from "@/lib/content";
import ContactForm from "@/components/ContactForm";
import Deco from "@/components/Deco";
import { Gouache, HandArrow, Sparks } from "@/components/Art";
import Icon from "@/components/Icons";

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
    <section className="page-head m-head">
      <div className="wrap contact-grid">
        <div>
          <p className="eyebrow">{lang === "tr" ? "Bizimle iletişime geçin" : lang === "en" ? "Get in touch" : "Lidhuni me ne"}</p>
          <h1 className="m-title long it-title contact-title">
            {c.titleA[lang]} <span className="it">{c.titleB[lang]}</span>
          </h1>
          <p className="lead">{c.text[lang]}</p>
          <ul className="contact-list">
            <li>
              <Icon name="mail" size={26} />
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
            <li>
              <Icon name="phone" size={26} />
              <a href={`tel:${PHONE_TEL}`}>{PHONE}</a>
            </li>
            <li>
              <Icon name="insta" size={26} />
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">@{INSTAGRAM}</a>
            </li>
            <li>
              <Icon name="star" size={26} />
              <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer">{c.review[lang]}</a>
            </li>
            <li>
              <Icon name="pin" size={26} />
              <span style={{ fontSize: 19 }}>{aboutPage.cities[lang]}</span>
            </li>
          </ul>
          <div className="contact-deco" aria-hidden="true">
            <Gouache color="sea" variant={1} className="cd-paper" px={0.06}><Icon name="mail" size={64} /></Gouache>
            <Deco name="notebook" className="cd-notebook" px={0.05} sizes="(max-width: 700px) 120px, 260px" />
            <HandArrow variant={0} color="ink" className="cd-arrow" />
            <Sparks color="butter" className="cd-sparks" />
          </div>
        </div>
        <ContactForm lang={lang} />
      </div>
    </section>
  );
}
