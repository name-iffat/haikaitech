import React, { useId, useState } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { track } from './track';
import { bmHome } from '../src/data/locales/bm-home';
import { localizeHref, type SiteLocale } from '../src/utils/i18n';

interface Props {
  newsletterSource?: 'footer' | 'blog' | 'toolkit';
  locale?: SiteLocale;
}

const DRAWER_ITEMS = [
  'Setup Guide',
  'Website',
  'Pages',
  'WhatsApp CTA',
  'SEO & Schema',
  'Invoice Tool',
  'n8n Workflows',
  'Analytics',
];

export default function HomeFooter({ newsletterSource = 'footer', locale = 'en' }: Props) {
  const bm = locale === 'bm';
  const copy = bm ? bmHome.footer : null;
  const fieldId = useId();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return;
    setStatus('sending');

    try {
      const res = await fetch('https://invoice.haikaitech.my/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed, source: newsletterSource }),
      });
      if (res.ok) {
        track('newsletter_subscribe', newsletterSource);
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const whatsappHref =
    'https://wa.me/60147533499?text=Hi%20HaikaiTech!%20I%20came%20from%20homepage%20footer%20and%20would%20like%20to%20discuss%20a%20project.';

  const statusText =
    status === 'success'
      ? bm
        ? 'Langganan berjaya. Terima kasih!'
        : 'Subscribed. Thank you!'
      : status === 'error'
        ? bm
          ? 'Tidak dapat melanggan. Sila cuba lagi; alamat e-mel anda masih di sini.'
          : 'Could not subscribe. Please try again; your email is still here.'
        : '';

  return (
    <footer className="ht-footer" aria-label="HaikaiTech footer">
      <section className="ht-footer__capture" aria-labelledby="ht-footer-newsletter-title">
        {/* Fine hairline retro-futuristic Ligne Claire sky trajectory & horizon */}
        <img
          className="ht-footer__orbits"
          src="/design/footer/orbits.svg"
          width={1440}
          height={520}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
        />

        <div className="tines-container ht-footer__capture-inner">
          <div className="ht-footer__eyebrow">
            <span className="ht-footer__eyebrow-chip">
              <span className="ht-footer__eyebrow-dot" aria-hidden="true" />
              {bm ? 'Nota Percuma' : 'Free Field Notes'}
            </span>
            <span className="ht-footer__eyebrow-text">
              {bm
                ? 'Harga laman web, strategi pelanggan & alat percuma.'
                : 'Website pricing, lead-gen tactics & free SME tools.'}
            </span>
          </div>

          <h2 id="ht-footer-newsletter-title" className="ht-footer__headline">
            {copy ? `${copy.title[0]} ${copy.title[1]}` : 'Practical notes for Malaysian SMEs'}
          </h2>

          <p className="ht-footer__lead">
            {copy
              ? `${copy.description} ${copy.muted}`
              : 'Clear breakdowns of website pricing, WhatsApp lead-gen workflows, and free browser tools we build in Penang. No spam, unsubscribe anytime.'}
          </p>

          <form
            className="ht-footer__form"
            onSubmit={handleSubmit}
            aria-busy={status === 'sending'}
          >
            <label htmlFor={fieldId} className="sr-only">
              {bm ? 'Alamat e-mel (wajib)' : 'Email address (required)'}
            </label>
            <input
              id={fieldId}
              name="email"
              type="email"
              autoComplete="email"
              spellCheck={false}
              placeholder="you@company.my"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-describedby={
                status === 'success' || status === 'error' ? `${fieldId}-status` : undefined
              }
            />
            <button type="submit" disabled={status === 'sending'}>
              {status === 'sending'
                ? bm
                  ? 'Menghantar...'
                  : 'Sending...'
                : bm
                  ? 'Langgan'
                  : 'Subscribe'}
            </button>
          </form>

          {statusText && (
            <p
              id={`${fieldId}-status`}
              role="status"
              className={`ht-footer__status ht-footer__status--${status}`}
            >
              {statusText}
            </p>
          )}

          <p className="ht-footer__privacy">
            {copy?.privacy ?? "We'll only send updates you asked for. See our"}{' '}
            <a href="/privacy-policy/">{copy?.privacyLink ?? 'privacy policy'}</a>.
          </p>

          {/* Composed 3-Panel Editorial Ligne Claire Triptych */}
          <div className="ht-footer__fan" aria-hidden="true">
            {/* Panel 1: Sage & Cream Penang Studio Desk Illustration */}
            <div className="ht-footer__plate-left">
              <div className="ht-footer__win-bar">
                <div className="ht-footer__win-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="ht-footer__win-label">STARTER / RM799</span>
              </div>
              <div className="ht-footer__left-body">
                <p className="ht-footer__left-kicker">PENANG STUDIO SPEC</p>
                <p className="ht-footer__left-title">
                  Sites built
                  <br />
                  for real work
                </p>
                <span className="ht-footer__left-pill">WhatsApp ↗</span>
              </div>
              <img
                className="ht-footer__left-art"
                src="/design/footer/left-art.svg"
                width={280}
                height={156}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>

            {/* Panel 2: Editorial Ivory Invoice & Ledger Sheet */}
            <div className="ht-footer__plate-mid">
              <div className="ht-footer__win-bar ht-footer__win-bar--ivory">
                <div className="ht-footer__win-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="ht-footer__win-url">invoice.haikaitech.my</span>
              </div>
              <div className="ht-footer__mid-body">
                <div className="ht-footer__mid-head">
                  <div>
                    <span className="ht-footer__mid-id">QUOTATION / INV-2026</span>
                    <p className="ht-footer__mid-issuer">HaikaiTech Workshop &middot; Penang</p>
                  </div>
                  <span className="ht-footer__mid-paid">PAID</span>
                </div>
                <div className="ht-footer__mid-card">
                  <div className="ht-footer__mid-rows">
                    <div>
                      <span>Starter Landing Build</span>
                      <strong>RM 799</strong>
                    </div>
                    <div>
                      <span>Business Website</span>
                      <strong>RM 2,400</strong>
                    </div>
                    <div>
                      <span>Free Invoice Tool</span>
                      <strong>RM 0</strong>
                    </div>
                  </div>
                  <div className="ht-footer__mid-total">
                    <span>Total due</span>
                    <strong>RM 3,199</strong>
                  </div>
                </div>
                {/* Editorial Ligne Claire illustrated summary strip */}
                <div className="ht-footer__mid-foot">
                  <img
                    className="ht-footer__mid-art"
                    src="/design/footer/mid-art.svg"
                    width={216}
                    height={68}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>

            {/* Subtle orbital seal badge perched on top seam */}
            <div className="ht-footer__float-badge ht-footer__float-badge--top">
              <svg viewBox="0 0 36 36" fill="none">
                <circle cx="18" cy="18" r="9.5" fill="#EEF4FD" stroke="#3B5B96" strokeWidth="1" />
                <ellipse
                  cx="18"
                  cy="18"
                  rx="14"
                  ry="5"
                  transform="rotate(-26 18 18)"
                  stroke="#1368E6"
                  strokeWidth="1"
                />
                <circle cx="18" cy="18" r="2.6" fill="#F4C5A3" stroke="#3B5B96" strokeWidth="0.9" />
              </svg>
            </div>

            {/* Panel 3: Full-Bleed Editorial Ligne Claire Coastal Skyline & Guide Poster */}
            <div className="ht-footer__plate-right">
              {/* Full-bleed retro-futuristic Ligne Claire illustration canvas */}
              <img
                className="ht-footer__right-scene"
                src="/design/footer/right-scene.svg"
                width={520}
                height={330}
                alt=""
                loading="lazy"
                decoding="async"
              />

              <div className="ht-footer__right-bar">
                <span className="ht-footer__right-brand">HAIKAITECH / 2026 GUIDE</span>
                <span className="ht-footer__right-badge">FREE PDF</span>
              </div>

              <div className="ht-footer__right-overlay">
                <p className="ht-footer__right-title">
                  A website that
                  <br />
                  brings leads
                </p>
                <p className="ht-footer__right-sub">
                  Pricing, structure & WhatsApp conversion notes.
                </p>
                <span className="ht-footer__right-cta">Read the guide</span>
              </div>
            </div>

            {/* Refined vertical checklist drawer on far-right edge */}
            <div className="ht-footer__float-drawer">
              <div className="ht-footer__drawer-head">
                <span />
                <span>PROJECT MAP</span>
              </div>
              <ul className="ht-footer__drawer-list">
                {DRAWER_ITEMS.map((label, idx) => (
                  <li key={label} className={idx === 1 ? 'is-active' : undefined}>
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="ht-footer__base">
        <div className="tines-container">
          <div className="ht-footer__top-row">
            <div className="ht-footer__cta-col">
              <h2 className="ht-footer__cta-title">
                {bm ? (
                  <>
                    Ada <span>projek dalam</span>
                    <br />
                    fikiran?
                  </>
                ) : (
                  <>
                    Got a <span>project in</span>
                    <br />
                    mind?
                  </>
                )}
              </h2>
              <a
                className="ht-footer__cta-pill"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('contact_clicked', 'whatsapp')}
              >
                <span>{bm ? 'Bincang di WhatsApp' : 'Talk on WhatsApp'}</span>
                <ArrowUpRight aria-hidden="true" size={16} strokeWidth={2} />
              </a>
            </div>

            <div className="ht-footer__cols">
              <nav aria-label="Footer explore" className="ht-footer__col">
                <h3>{copy?.explore ?? 'Explore'}</h3>
                <a href={localizeHref('/#projects', locale)}>{copy?.work ?? 'Work'}</a>
                <a href={localizeHref('/services/', locale)}>{copy?.services ?? 'Services'}</a>
                <a href={localizeHref('/ai-agent/', locale)}>{bm ? 'Setup AI Agent' : 'AI Agent Setup'}</a>
                <a href={localizeHref('/#about', locale)}>{copy?.about ?? 'About'}</a>
                <a href="/blog/">{copy?.insights ?? 'Insights'}</a>
                {!bm && (
                  <>
                    <a href="/web-design-penang/">Web Design Penang</a>
                    <a href="/web-design-bayan-lepas-penang/">Web Design Bayan Lepas</a>
                    <a href="/web-design-george-town-penang/">Web Design George Town</a>
                    <a href="/web-design-selangor/">Web Design Selangor</a>
                  </>
                )}
              </nav>

              <nav aria-label="Footer resources" className="ht-footer__col">
                <h3>{copy?.resources ?? 'Resources'}</h3>
                <a href="/toolkit/">{copy?.toolkit ?? 'Business Toolkit'}</a>
                <a href="https://invoice.haikaitech.my/">Free Invoice Generator</a>
                <a href="/guide/">{copy?.guide ?? '2026 Lead Generation Guide'}</a>
                {!bm && <a href="/hermes-guide/">Hermes Desktop Guide</a>}
                <a href="/privacy-policy/">{bm ? 'Dasar privasi (EN)' : 'Privacy Policy'}</a>
                <a href="/terms-of-service/">{bm ? 'Terma perkhidmatan (EN)' : 'Terms of Service'}</a>
                <a href="/refund-cancellation-policy/">
                  {bm ? 'Polisi bayaran balik (EN)' : 'Refund Policy'}
                </a>
              </nav>
            </div>
          </div>

          <div className="ht-footer__meta-row">
            <div className="ht-footer__meta-legal">
              <span>
                &copy; {new Date().getFullYear()} {copy?.company ?? 'HaikaiTech Solutions'}
              </span>
              <span className="ht-footer__meta-sep" aria-hidden="true">
                &middot;
              </span>
              <span>{copy?.city ?? 'Penang, Malaysia'}</span>
              <span className="ht-footer__meta-sep" aria-hidden="true">
                &middot;
              </span>
              <a href="https://www.ssm-einfo.my/" target="_blank" rel="noopener noreferrer">
                SSM 202603149868 (CA0422517-K)
              </a>
              <span className="ht-footer__meta-sep" aria-hidden="true">
                &middot;
              </span>
              <a href="https://stripe.com" target="_blank" rel="noopener noreferrer">
                {copy?.stripe ?? 'Secure payments powered by Stripe'}
              </a>
              <span className="ht-footer__meta-sep" aria-hidden="true">
                &middot;
              </span>
              <span>{copy?.worldwide ?? 'Serving clients worldwide'}</span>
            </div>

            <nav aria-label="Footer social and contact" className="ht-footer__socials">
              <a
                href="https://github.com/name-iffat"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github aria-hidden="true" size={17} strokeWidth={1.75} />
              </a>
              <a
                href="https://www.linkedin.com/in/iffathaikal/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin aria-hidden="true" size={17} strokeWidth={1.75} />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                onClick={() => track('contact_clicked', 'whatsapp')}
              >
                <MessageCircle aria-hidden="true" size={17} strokeWidth={1.75} />
              </a>
              <a
                href="mailto:hq@haikaitech.my"
                aria-label="Email hq@haikaitech.my"
                onClick={() => track('contact_clicked', 'email')}
              >
                <Mail aria-hidden="true" size={17} strokeWidth={1.75} />
              </a>
            </nav>
          </div>

          <div className="ht-footer__brand-plate">
            <span className="ht-footer__cross ht-footer__cross--tl" aria-hidden="true" />
            <span className="ht-footer__cross ht-footer__cross--tr" aria-hidden="true" />
            <span className="ht-footer__cross ht-footer__cross--bl" aria-hidden="true" />
            <span className="ht-footer__cross ht-footer__cross--br" aria-hidden="true" />
            <a
              href={localizeHref('/#home', locale)}
              className="ht-footer__wordmark"
              aria-label={copy?.home ?? 'HaikaiTech home'}
            >
              <span className="ht-footer__emblem" aria-hidden="true">
                <img src="/haikaitech-mark.png" width="88" height="88" alt="" aria-hidden="true" />
              </span>
              <span className="ht-footer__wordmark-text">HAIKAITECH_</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
