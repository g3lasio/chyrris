import { Layout, PageHeader } from "@/components/layout/Layout";
import { Reveal } from "@/components/Reveal";
import { ProductCard } from "@/components/ProductCard";
import { useLocale } from "@/i18n/locale";
import { featuredProduct, otherProducts, platformLabels } from "@shared/site/portfolio";

export default function Portfolio() {
  const { t, locale } = useLocale();

  const featuredLinks = featuredProduct.links.filter((l) => l.href.trim() !== "");

  return (
    <Layout path="/portfolio">
      <PageHeader eyebrow={t.portfolio.eyebrow} title={t.portfolio.heading} lede={t.portfolio.lede} />

      <div className="container-site py-14 md:py-20">
        {/* Producto principal */}
        <section className="card overflow-hidden" data-testid="portfolio-featured">
          <div className="grid md:grid-cols-12">
            <div className="p-7 md:col-span-7 md:p-10">
              <div className="flex items-center gap-4">
                <img
                  src={featuredProduct.iconPath}
                  alt=""
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-2xl object-cover shadow-raised ring-1 ring-line-strong/60"
                />
                <p className="eyebrow">{t.featured.eyebrow}</p>
              </div>
              <h2 className="mt-6 text-3xl font-bold tracking-tight text-text md:text-4xl">
                {featuredProduct.name}
              </h2>
              <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-text-muted">
                {featuredProduct.detail[locale]}
              </p>
              <p className="mt-5 text-xs text-text-faint">
                {t.portfolio.platformsLabel}{" "}
                <span className="font-medium text-text-muted">
                  {featuredProduct.platforms.map((p) => platformLabels[p][locale]).join(" · ")}
                </span>
              </p>
              <div className="mt-7 flex flex-wrap gap-2.5">
                {featuredLinks.map((l, i) =>
                  l.external ? (
                    <a
                      key={l.href}
                      href={l.href}
                      className={i === 0 ? "btn-primary px-5 py-2.5" : "btn-chip px-4 py-2 text-sm"}
                    >
                      {l.label[locale]}
                    </a>
                  ) : (
                    <a key={l.href} href={l.href} className="btn-chip px-4 py-2 text-sm">
                      {l.label[locale]}
                    </a>
                  ),
                )}
              </div>
            </div>
            <div
              className="relative hidden items-end justify-center overflow-hidden md:col-span-5 md:flex"
              style={{
                background:
                  "radial-gradient(20rem 16rem at 50% 0%, hsl(var(--accent) / 0.18), transparent 70%), linear-gradient(180deg, hsl(var(--surface-raised) / 0.5), transparent)",
              }}
            >
              <img
                src="/products/leadprime/screenshot-appstore-1.jpg"
                alt=""
                loading="lazy"
                decoding="async"
                className="mt-10 aspect-[9/16] w-52 rounded-t-[1.6rem] object-cover object-top shadow-frame ring-1 ring-line-strong/60"
              />
            </div>
          </div>
        </section>

        {/* Resto del portafolio */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {otherProducts.map((product, i) => (
            <Reveal key={product.key} delay={i * 45} className="h-full min-w-0">
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-sm text-text-faint">{t.portfolio.operatedBy}</p>
      </div>
    </Layout>
  );
}
