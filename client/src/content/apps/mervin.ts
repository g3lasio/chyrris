/**
 * Contenido de la ficha de Mervin AI.
 *
 * Fuente: el generador del sitio nuevo (build_site.py) y
 * notes/producto-mervin-ai.md — solo hechos verificados con fuente.
 * Mervin AI no expone screenshots públicos (la app exige login), por eso su
 * ficha no lleva galería.
 */

import type { AppOverview, Locale } from "@/content/appDocs";

export const mervinContent: { overview: Record<Locale, AppOverview> } = {
  overview: {
    en: {
      tagline: "Estimating tool for construction work, in operation at app.owlfenc.com.",
      body: [
        "Mervin AI creates estimates with AI assistance and a finished PDF, turns the approved estimate into a legal contract with electronic signature, and manages clients, property verification, permit advice, invoicing and payments.",
      ],
      highlightsHeading: "What it does",
      highlights: [
        "Estimates with AI assistance and a finished PDF.",
        "The approved estimate becomes a legal contract with electronic signature.",
        "Client management and property verification.",
        "Permit advice (Permit Advisor).",
        "Invoicing and payments.",
      ],
      stats: [
        { value: "AI", label: "Assisted estimates" },
        { value: "E-sign", label: "Contracts in minutes" },
        { value: "Live", label: "In operation" },
      ],
      audience: "Construction contractors who estimate in the field and close on paper the same day.",
      meaning:
        "Mervin AI is where the group's estimating craft first became software — the operating origin of the Owl Fenc ecosystem.",
      story: [
        {
          date: "Jan 16, 2026",
          text: "Publicly announced: “turn your approved estimate into a legal contract in minutes,” with a 14-day free trial.",
        },
      ],
    },
    es: {
      tagline: "Herramienta de estimación para construcción, en operación en app.owlfenc.com.",
      body: [
        "Mervin AI crea estimados con asistencia de IA y un PDF terminado, convierte el estimado aprobado en un contrato legal con firma electrónica, y gestiona clientes, verificación de propiedad, asesoría de permisos, facturación y pagos.",
      ],
      highlightsHeading: "Qué hace",
      highlights: [
        "Estimados con asistencia de IA y un PDF terminado.",
        "El estimado aprobado se convierte en contrato legal con firma electrónica.",
        "Gestión de clientes y verificación de propiedad.",
        "Asesoría de permisos (Permit Advisor).",
        "Facturación y pagos.",
      ],
      stats: [
        { value: "IA", label: "Estimados asistidos" },
        { value: "Firma electrónica", label: "Contratos en minutos" },
        { value: "En vivo", label: "En operación" },
      ],
      audience:
        "Contratistas de construcción que estiman en campo y cierran en papel el mismo día.",
      meaning:
        "Mervin AI es donde el oficio de estimar del grupo se convirtió primero en software — el origen operativo del ecosistema de Owl Fenc.",
      story: [
        {
          date: "16 ene 2026",
          text: "Anunciado públicamente: «convierte tu estimado aprobado en un contrato legal en minutos», con una prueba gratuita de 14 días.",
        },
      ],
    },
  },
};
