/**
 * Contenido de la ficha de GroundPilot.
 *
 * Fuente: el generador del sitio nuevo (build_site.py) y
 * notes/producto-groundpilot.md — solo hechos verificados con fuente.
 * Ojo de honestidad (README del repo de GroundPilot): sus fotos son
 * ilustrativas; no se presentan como trabajos propios.
 */

import type { AppOverview, Locale } from "@/content/appDocs";

export const groundpilotContent: { overview: Record<Locale, AppOverview> } = {
  overview: {
    en: {
      tagline: "Concrete breaking & post hole drilling in Fairfield, CA. Free quotes for contractors and homeowners.",
      body: [
        "GroundPilot does two things with a skid steer, hydraulic breaker and auger: concrete breaking and post hole drilling, across Fairfield, Suisun City, Vacaville and the surrounding area. Its leads land in LeadPrime, where its agent Kate answers and books.",
      ],
      highlightsHeading: "What it does",
      highlights: [
        "Concrete breaking with a skid steer and hydraulic breaker.",
        "Post hole drilling with an auger.",
        "Free quotes for contractors and homeowners.",
        "Leads land in LeadPrime, where its agent Kate answers and books.",
      ],
      stats: [
        { value: "2", label: "Services only — done right" },
        { value: "9", label: "Cities in the service area" },
        { value: "Free", label: "Quotes" },
      ],
      audience:
        "Contractors and homeowners around Fairfield who need concrete broken or post holes drilled — fast, without buying the machine.",
      meaning:
        "GroundPilot is Mervin Sanchez's business — the next generation of the family building its own company on Chyrris technology, allied with Owl Fenc on fence work.",
      story: [
        {
          date: "Oct 11, 2026",
          text: "Domain, Google Business Profile and the site go live; first real lead arrives Oct 14 from Dixon.",
        },
        {
          date: "Nov 1, 2026",
          text: "Site upgrade ships: unified 9-city service area and a field-ready quote form.",
        },
      ],
    },
    es: {
      tagline:
        "Demolición de concreto y perforación de hoyos para postes en Fairfield, CA. Cotizaciones gratuitas para contratistas y propietarios.",
      body: [
        "GroundPilot hace dos cosas con un skid steer, martillo hidráulico y barrena: demolición de concreto y perforación de hoyos para postes, en Fairfield, Suisun City, Vacaville y la zona. Sus prospectos llegan a LeadPrime, donde su agente Kate responde y agenda.",
      ],
      highlightsHeading: "Qué hace",
      highlights: [
        "Demolición de concreto con skid steer y martillo hidráulico.",
        "Perforación de hoyos para postes con barrena.",
        "Cotizaciones gratuitas para contratistas y propietarios.",
        "Los prospectos llegan a LeadPrime, donde su agente Kate responde y agenda.",
      ],
      stats: [
        { value: "2", label: "Solo dos servicios — bien hechos" },
        { value: "9", label: "Ciudades en el área de servicio" },
        { value: "Gratis", label: "Cotizaciones" },
      ],
      audience:
        "Contratistas y propietarios de la zona de Fairfield que necesitan romper concreto o perforar hoyos para postes — rápido, sin comprar la máquina.",
      meaning:
        "GroundPilot es el negocio de Mervin Sanchez — la siguiente generación de la familia construyendo su propia compañía sobre la tecnología de Chyrris, aliado con Owl Fenc en el trabajo de cercas.",
      story: [
        {
          date: "11 oct 2026",
          text: "Dominio, Google Business Profile y sitio en vivo; el primer prospecto real llega el 14 de octubre, desde Dixon.",
        },
        {
          date: "1 nov 2026",
          text: "Sale la mejora del sitio: área de servicio unificada de 9 ciudades y un formulario de cotización listo para campo.",
        },
      ],
    },
  },
};
