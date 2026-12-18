import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { Reveal } from "@/components/Reveal";
import { ProductCard } from "@/components/ProductCard";
import { useLocale } from "@/i18n/locale";
import { company, locationLabel, registrationLabel } from "@shared/site/company";
import { featuredProduct, otherProducts, products } from "@shared/site/portfolio";

const ARROW = (
  <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
    <path d="M10.3 3.3a1 1 0 011.4 0l6 6a1 1 0 010 1.4l-6 6a1 1 0 01-1.4-1.4L14.6 11H3a1 1 0 110-2h11.6l-4.3-4.3a1 1 0 010-1.4z" />
  </svg>
);

export default function Home() {
  const { t, locale } = useLocale();
  const businesses = products.filter((p) => p.key === "owl-fenc" || p.key === "groundpilot");
  const businessImages: Record<string, string> = {
    "owl-fenc": "/products/owl-fenc/hero_family_wood_privacy_fence.webp",
    groundpilot: "/products/groundpilot/hero-concrete-breaking-1200.webp",
  };

  return (
    <Layout path="/">
      {/* ── Hero a todo ancho ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-line">
        <img
          src="/images/hero-construction.jpg"
          alt=""
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Degradados azul-tinta: el texto vive sobre el cielo oscuro de la foto. */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, hsl(var(--ink-deep) / 0.94) 0%, hsl(var(--ink-deep) / 0.82) 42%, hsl(var(--ink-deep) / 0.25) 78%, hsl(var(--ink-deep) / 0.35) 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(0deg, hsl(var(--ink)) 0%, transparent 32%), linear-gradient(180deg, hsl(var(--ink-deep) / 0.45) 0%, transparent 30%)",
          }}
        />
        <div className="container-site relative py-24 md:py-36">
          <p className="eyebrow" data-testid="hero-eyebrow">
            {t.hero.eyebrow}
          </p>
          <h1 className="display-hero mt-6 max-w-3xl text-text">{t.hero.title}</h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-text-muted md:text-xl">
            {t.hero.lede}
          </p>
          <div className="mt-10 flex flex-wrap gap-3.5">
            <a
              href="https://leadprimecrm.chyrris.com"
              className="btn-primary px-7 py-3.5 text-[15px]"
              data-testid="hero-cta-leadprime"
            >
              {t.hero.primaryCta}
              {ARROW}
            </a>
            <Link href="/company" className="btn-ghost px-7 py-3.5 text-[15px]" data-testid="hero-cta-company">
              {t.hero.secondaryCta}
            </Link>
          </div>
        </div>
      </section>

      {/* ── LeadPrime, producto principal ─────────────────────────────── */}
      <section className="section relative overflow-hidden border-b border-line" id="leadprime">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-0 h-[480px] w-[480px] rounded-full opacity-70 blur-3xl"
          style={{ background: "radial-gradient(circle, hsl(var(--accent) / 0.14), transparent 65%)" }}
        />
        <div className="container-site relative">
          <Reveal>
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-4">
                  <img
                    src={featuredProduct.iconPath}
                    alt=""
                    width={64}
                    height={64}
                    className="h-16 w-16 rounded-2xl object-cover shadow-raised ring-1 ring-line-strong/60"
                  />
                  <p className="eyebrow">{t.featured.eyebrow}</p>
                </div>
                <h2 className="mt-6 text-4xl font-bold tracking-tight text-text md:text-5xl">
                  {t.featured.heading}
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-muted">
                  {t.featured.body}
                </p>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-text-muted">
                  {t.featured.agentNote}
                </p>
                <a
                  href="https://leadprimecrm.chyrris.com"
                  className="btn-primary mt-9"
                  data-testid="featured-cta"
                >
                  {t.featured.cta}
                  {ARROW}
                </a>

                <dl className="mt-12 grid max-w-xl grid-cols-2 gap-x-8 gap-y-5 border-t border-line pt-8 text-sm">
                  {[
                    [locale === "es" ? "Producto" : "Product", featuredProduct.name],
                    [
                      locale === "es" ? "Para" : "For",
                      locale === "es"
                        ? "Contratistas · Administración de propiedades · Inversionistas · Childcare"
                        : "Contractors · Property mgmt · Investors · Childcare",
                    ],
                    [locale === "es" ? "Agente de IA" : "AI agent", "KEEN"],
                    [locale === "es" ? "Dónde" : "Where", "leadprimecrm.chyrris.com"],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-text-faint">
                        {k}
                      </dt>
                      <dd className="mt-1.5 font-medium text-text">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-[340px]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-0 translate-y-8 scale-95 rounded-[2.5rem] shadow-glow"
                  />
                  <div className="frame relative rounded-[2rem] p-2">
                    <img
                      src="/products/leadprime/screenshot-appstore-1.jpg"
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="aspect-[9/17] w-full rounded-[1.6rem] object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Portafolio ────────────────────────────────────────────────── */}
      <section className="section border-b border-line bg-surface/60" id="portfolio">
        <div className="container-site">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="eyebrow">{t.portfolio.eyebrow}</p>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-text md:text-[2.6rem] md:leading-[1.1]">
                  {t.portfolio.heading}
                </h2>
                <p className="mt-4 text-[17px] leading-relaxed text-text-muted">
                  {t.portfolio.lede}
                </p>
              </div>
              <Link href="/portfolio" className="btn-ghost shrink-0">
                {t.nav.portfolio}
                {ARROW}
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Owl Fenc y GroundPilot NO van en esta parrilla: tienen su
                propia sección («Negocios en operación») más abajo. Antes
                salían en las dos y la home mostraba 12 tarjetas para 10
                productos, con un hueco oscuro entre las repetidas
                (caminata de escritorio, 18-dic-2026). */}
            {otherProducts
              .filter((p) => p.key !== "owl-fenc" && p.key !== "groundpilot")
              .map((product, i) => (
                <Reveal key={product.key} delay={i * 45} className="h-full min-w-0">
                  <ProductCard product={product} />
                </Reveal>
              ))}
          </div>
        </div>
      </section>

      {/* ── Negocios en operación ─────────────────────────────────────── */}
      <section className="section border-b border-line">
        <div className="container-site">
          <div className="grid gap-6 lg:grid-cols-2">
            {businesses.map((b, i) => (
              <Reveal key={b.key} delay={i * 60} className="h-full min-w-0">
                <article className="card group flex h-full flex-col overflow-hidden">
                  <div className="relative overflow-hidden">
                    <img
                      src={businessImages[b.key]}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(0deg, hsl(var(--surface) / 0.55), transparent 45%)",
                      }}
                    />
                    <img
                      src={b.iconPath}
                      alt=""
                      width={56}
                      height={56}
                      loading="lazy"
                      className="absolute bottom-4 left-5 h-14 w-14 rounded-xl bg-white object-cover shadow-raised ring-1 ring-white/25"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                      {b.category[locale]}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-text">{b.name}</h3>
                    <p className="mt-3 flex-1 text-[15px] leading-relaxed text-text-muted">
                      {b.summary[locale]}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {b.links
                        .filter((l) => l.href.trim() !== "")
                        .map((link) =>
                          link.external ? (
                            <a key={`${link.kind}-${link.href}`} href={link.href} className="btn-chip">
                              {link.label[locale]}
                            </a>
                          ) : (
                            <Link key={`${link.kind}-${link.href}`} href={link.href} className="btn-chip">
                              {link.label[locale]}
                            </Link>
                          ),
                        )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Banda cinematográfica — planeación en obra */}
      <div className="relative h-56 overflow-hidden md:h-72" aria-hidden="true">
        <img
          src="/images/home-planning.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, hsl(var(--ink)) 0%, transparent 30%, transparent 70%, hsl(var(--ink)) 100%)",
          }}
        />
      </div>

      {/* ── La compañía ───────────────────────────────────────────────── */}
      <section className="section" id="company">
        <div className="container-site">
          <Reveal>
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="eyebrow">{t.companySection.eyebrow}</p>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-text md:text-[2.6rem] md:leading-[1.1]">
                  {t.companySection.heading}
                </h2>
                <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-text-muted">
                  {t.companySection.lede}
                </p>
                <dl className="mt-9">
                  {[
                    [t.companySection.facts.legalNameLabel, company.legalName],
                    [t.companySection.facts.registrationLabel, registrationLabel],
                    [t.companySection.facts.locationLabel, locationLabel],
                    [t.companySection.facts.contactLabel, company.email.general],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="grid grid-cols-[minmax(7rem,auto)_1fr] gap-4 border-b border-line py-3.5 text-sm first:pt-0 last:border-0"
                    >
                      <dt className="text-text-faint">{k}</dt>
                      <dd className="font-medium text-text">{v}</dd>
                    </div>
                  ))}
                </dl>
                <Link href="/company" className="btn-ghost mt-9" data-testid="company-cta">
                  {t.companySection.cta}
                  {ARROW}
                </Link>
              </div>
              <div className="lg:col-span-6">
                <div className="frame">
                  <img
                    src="/images/company-structure.jpg"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CTA de contacto ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-t border-line">
        <img
          src="/images/home-earthwork.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, hsl(var(--ink-deep) / 0.92) 0%, hsl(var(--ink-deep) / 0.78) 55%, hsl(var(--ink-deep) / 0.55) 100%)",
          }}
        />
        <div className="container-site relative py-20 md:py-24">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-text md:text-4xl">
              {t.contact.heading}
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed text-text-muted">{t.contact.lede}</p>
            <Link href="/contact" className="btn-primary mt-8">
              {t.nav.contact}
              {ARROW}
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
