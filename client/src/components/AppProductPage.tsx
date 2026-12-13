import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { AppImage, productImages } from "@/components/AppImage";
import { useLocale } from "@/i18n/locale";
import { platformLabels, products } from "@shared/site/portfolio";
import type { AppOverview } from "@/content/appDocs";

/**
 * Ficha de producto. Una sola presentación para las nueve fichas: antes Tzotzil
 * iba en dorado con emoji por iconos, Caymus en otro azul, y Pócima con dos
 * pies de página apilados.
 *
 * Presentación: hero con degradado azul-tinta, icono grande en marco y la
 * imagen principal real del producto; banda de cifras; cuerpo con panel de
 * puntos clave; galería en retícula uniforme; «para quién / qué significa» y
 * la historia como línea de tiempo sobria. Un producto sin capturas (Mervin
 * AI) muestra un panel de marca con su icono — nunca una galería vacía.
 */
export function AppProductPage({
  path,
  productKey,
  overview,
  subpages = [],
}: {
  path: string;
  productKey: string;
  overview: AppOverview;
  subpages?: Array<{ href: string; label: string }>;
}) {
  const { locale } = useLocale();
  const product = products.find((p) => p.key === productKey);
  if (!product) throw new Error(`Producto desconocido: ${productKey}`);

  const links = product.links.filter((l) => l.href.trim() !== "" && l.kind !== "page");
  const shots = product.shots ?? [];
  const heroShot = shots[0];
  const gallery = shots.length > 1 ? shots.slice(1) : shots;

  const icon = productImages[productKey] ? (
    <AppImage
      productKey={productKey}
      alt=""
      displaySize={120}
      priority
      className="h-[120px] w-[120px] rounded-[1.75rem] bg-white object-cover shadow-frame ring-1 ring-white/20"
    />
  ) : product.iconPath ? (
    <img
      src={product.iconPath}
      alt=""
      width={120}
      height={120}
      loading="eager"
      decoding="async"
      className="h-[120px] w-[120px] rounded-[1.75rem] bg-white object-cover shadow-frame ring-1 ring-white/20"
    />
  ) : null;

  return (
    <Layout path={path}>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden border-b border-line"
        style={{
          background:
            "radial-gradient(55rem 26rem at 88% -20%, hsl(var(--accent) / 0.16), transparent 60%), radial-gradient(36rem 20rem at -10% 110%, hsl(var(--accent-2) / 0.08), transparent 60%), linear-gradient(180deg, hsl(var(--surface)) 0%, hsl(var(--ink)) 100%)",
        }}
      >
        <div className="container-site py-16 md:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className={heroShot || icon ? "lg:col-span-7" : "lg:col-span-12"}>
              {icon && <div className="mb-8">{icon}</div>}
              <p className="eyebrow">{product.category[locale]}</p>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-text md:text-6xl">
                {product.name}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-text-muted md:text-xl">
                {overview.tagline}
              </p>

              {product.platforms.length > 0 && (
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-text-faint">
                  {locale === "es" ? "Publicado en" : "Published on"}{" "}
                  <span className="ml-1 text-text-muted normal-case tracking-normal">
                    {product.platforms.map((p) => platformLabels[p][locale]).join(" · ")}
                  </span>
                </p>
              )}

              {links.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {links.map((l, i) => (
                    <a
                      key={l.href}
                      href={l.href}
                      className={i === 0 ? "btn-primary" : "btn-ghost"}
                      data-testid={`app-link-${l.kind}`}
                    >
                      {l.label[locale]}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Imagen principal real, en marco */}
            <div className="lg:col-span-5">
              {heroShot ? (
                product.wideShots ? (
                  <div className="frame">
                    <img
                      src={heroShot}
                      alt=""
                      loading="eager"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="frame mx-auto max-w-[270px] rounded-[2rem] p-2">
                    <img
                      src={heroShot}
                      alt=""
                      loading="eager"
                      decoding="async"
                      className="aspect-[9/17] w-full rounded-[1.6rem] object-cover object-top"
                    />
                  </div>
                )
              ) : (
                /* Sin capturas: panel de marca con el icono, sin huecos. */
                <div
                  className="card flex aspect-[4/3] items-center justify-center overflow-hidden"
                  style={{
                    background:
                      "radial-gradient(22rem 16rem at 50% 0%, hsl(var(--accent) / 0.2), transparent 70%), linear-gradient(160deg, hsl(var(--surface-high)), hsl(var(--surface)))",
                  }}
                >
                  {product.iconPath && (
                    <img
                      src={product.iconPath}
                      alt=""
                      width={168}
                      height={168}
                      loading="eager"
                      decoding="async"
                      className="h-40 w-40 rounded-[2.2rem] bg-white object-cover shadow-frame ring-1 ring-white/20 md:h-44 md:w-44"
                    />
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="container-site py-14 md:py-20">
        {/* ── Cifras ─────────────────────────────────────────────────── */}
        {overview.stats && overview.stats.length > 0 && (
          <dl className="card mb-14 grid gap-y-8 p-7 sm:grid-cols-3 md:p-9">
            {overview.stats.map((s) => (
              <div key={s.label} className="text-center">
                <dd className="bg-gradient-to-br from-accent to-accent-2 bg-clip-text font-display text-4xl font-extrabold tracking-tight text-transparent md:text-5xl">
                  {s.value}
                </dd>
                <dt className="mt-2 text-sm text-text-muted">{s.label}</dt>
              </div>
            ))}
          </dl>
        )}

        {/* ── Cuerpo + puntos clave ──────────────────────────────────── */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="prose-site text-base">
              {overview.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="card p-6 md:p-7">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-text-faint">
                {overview.highlightsHeading}
              </h2>
              <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-text-muted">
                {overview.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15">
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="text-accent"
                        aria-hidden="true"
                      >
                        <path d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 111.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z" />
                      </svg>
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            {subpages.length > 0 && (
              <nav className="mt-5 flex flex-wrap gap-2">
                {subpages.map((s) => (
                  <Link key={s.href} href={s.href} className="btn-chip">
                    {s.label}
                  </Link>
                ))}
              </nav>
            )}
          </div>
        </div>

        {/* ── Galería ────────────────────────────────────────────────── */}
        {gallery.length > 0 && (
          <section className="mt-16 md:mt-20">
            <h2 className="text-2xl font-bold tracking-tight text-text md:text-3xl">
              {locale === "es" ? "Capturas" : "Screenshots"}
            </h2>
            {product.wideShots ? (
              <div className="mt-7 grid gap-6 md:grid-cols-2">
                {gallery.map((src) => (
                  <div key={src} className="frame">
                    <img
                      src={src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-7 flex flex-wrap justify-center gap-5">
                {gallery.map((src) => (
                  <div
                    key={src}
                    className="frame w-[calc(50%-0.625rem)] max-w-60 shrink-0 rounded-[1.4rem] p-1.5 sm:w-60"
                  >
                    <img
                      src={src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="aspect-[9/17] w-full rounded-[1.1rem] object-cover object-top"
                    />
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* ── Para quién / qué significa ─────────────────────────────── */}
        {(overview.audience || overview.meaning) && (
          <div className="mt-16 grid gap-6 md:grid-cols-2 md:mt-20">
            {overview.audience && (
              <div className="card relative overflow-hidden p-7 md:p-8">
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-accent to-accent-2"
                />
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  {locale === "es" ? "Para quién es" : "Who it is for"}
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-text-muted">{overview.audience}</p>
              </div>
            )}
            {overview.meaning && (
              <div className="card relative overflow-hidden p-7 md:p-8">
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-accent to-accent-2"
                />
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  {locale === "es" ? "Qué significa" : "What it means"}
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-text-muted">{overview.meaning}</p>
              </div>
            )}
          </div>
        )}

        {/* ── La historia ────────────────────────────────────────────── */}
        {overview.story && overview.story.length > 0 && (
          <section className="mt-16 md:mt-20">
            <h2 className="text-2xl font-bold tracking-tight text-text md:text-3xl">
              {locale === "es" ? "La historia" : "The story"}
            </h2>
            <ol className="relative mt-8 space-y-7 border-l border-line pl-8">
              {overview.story.map((item) => (
                <li key={`${item.date}-${item.text}`} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent shadow-accent ring-4 ring-ink"
                  />
                  <p className="font-display text-sm font-bold uppercase tracking-[0.1em] text-text">
                    {item.date}
                  </p>
                  <p className="mt-1.5 max-w-3xl text-[15px] leading-relaxed text-text-muted">
                    {item.text}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </Layout>
  );
}
