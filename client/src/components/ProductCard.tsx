import { Link } from "wouter";
import { AppImage, productImages } from "@/components/AppImage";
import { useLocale } from "@/i18n/locale";
import { platformLabels, type Product } from "@shared/site/portfolio";

/**
 * Ficha de un producto del portafolio.
 *
 * Invariantes, que son el defecto central que esta reconstrucción corrige:
 *  - No existe el estado "próximamente" ni el candado.
 *  - Un enlace se renderiza sólo si tiene destino; nunca href="#".
 *  - Un producto sin enlace de tienda se publica igual, descrito como lo que es:
 *    un negocio o una app en operación.
 *
 * Presentación: banda de imagen uniforme arriba (foto real si el producto la
 * tiene, franja de capturas si es una app, panel de marca con el icono si no
 * hay capturas), cuerpo alineado y enlaces al pie — todas las tarjetas miden
 * lo mismo dentro de la retícula.
 */
export function ProductCard({ product }: { product: Product }) {
  const { t, locale } = useLocale();
  const links = product.links.filter((l) => l.href.trim() !== "");
  const shots = product.shots ?? [];
  const hasIcon = Boolean(productImages[product.key] || product.iconPath);

  return (
    <article
      className="card group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-raised"
      data-testid={`product-${product.key}`}
    >
      {/* Banda de imagen */}
      <div className="relative h-44 shrink-0 overflow-hidden border-b border-line bg-surface-raised">
        {product.wideShots && shots.length > 0 ? (
          <img
            src={shots[0]}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : shots.length > 0 ? (
          <div className="flex h-full w-full items-start justify-center gap-2 overflow-hidden px-4 pt-4">
            {shots.slice(0, 3).map((src) => (
              <img
                key={src}
                src={src}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-44 w-auto max-w-[31%] shrink rounded-t-lg object-cover object-top shadow-raised ring-1 ring-line-strong/50"
              />
            ))}
          </div>
        ) : (
          <div
            className="flex h-full items-center justify-center"
            style={{
              background:
                "radial-gradient(16rem 10rem at 50% 0%, hsl(var(--accent) / 0.22), transparent 70%), linear-gradient(160deg, hsl(var(--surface-high)), hsl(var(--surface)))",
            }}
          >
            {product.iconPath && (
              <img
                src={product.iconPath}
                alt=""
                width={96}
                height={96}
                loading="lazy"
                decoding="async"
                className="h-24 w-24 rounded-[1.4rem] bg-white object-cover shadow-frame ring-1 ring-white/20"
              />
            )}
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10"
          style={{
            background: "linear-gradient(0deg, hsl(var(--surface) / 0.65), transparent)",
          }}
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3">
          {hasIcon &&
            (productImages[product.key] ? (
              <AppImage
                productKey={product.key}
                alt=""
                displaySize={40}
                className="h-10 w-10 shrink-0 rounded-[10px] bg-white object-cover ring-1 ring-line-strong/50"
              />
            ) : (
              <img
                src={product.iconPath}
                alt=""
                width={40}
                height={40}
                loading="lazy"
                decoding="async"
                className="h-10 w-10 shrink-0 rounded-[10px] bg-white object-cover ring-1 ring-line-strong/50"
              />
            ))}
          <div className="min-w-0">
            <h3 className="text-lg font-bold leading-snug tracking-tight text-text">{product.name}</h3>
            <p className="mt-0.5 text-[11px] font-semibold uppercase leading-relaxed tracking-[0.12em] text-text-faint">
              {product.category[locale]}
            </p>
          </div>
        </div>

        <p className="mt-4 flex-1 text-sm leading-relaxed text-text-muted">
          {product.summary[locale]}
        </p>

        {product.platforms.length > 0 && (
          <p className="mt-5 text-xs text-text-faint">
            {t.portfolio.platformsLabel}{" "}
            <span className="font-medium text-text-muted">
              {product.platforms.map((p) => platformLabels[p][locale]).join(" · ")}
            </span>
          </p>
        )}

        {links.length > 0 ? (
          <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-5">
            {links.map((link) =>
              link.external ? (
                <a
                  key={`${link.kind}-${link.href}`}
                  href={link.href}
                  className="btn-chip"
                  data-testid={`product-${product.key}-${link.kind}`}
                >
                  {link.label[locale]}
                </a>
              ) : (
                <Link
                  key={`${link.kind}-${link.href}`}
                  href={link.href}
                  className="btn-chip"
                  data-testid={`product-${product.key}-${link.kind}`}
                >
                  {link.label[locale]}
                </Link>
              ),
            )}
          </div>
        ) : (
          // Sin enlace disponible: se declara el estado real del negocio. Nunca un
          // candado, nunca "próximamente".
          <p
            className="mt-5 border-t border-line pt-5 text-xs font-medium text-text-faint"
            data-testid={`product-${product.key}-status`}
          >
            {product.statusNote ? product.statusNote[locale] : t.portfolio.noStoreLink}
          </p>
        )}
      </div>
    </article>
  );
}
