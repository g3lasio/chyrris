/**
 * Contenido de la ficha de LicensePrime.
 *
 * Fuente: notes/producto-licenseprime.md (que cita el README del repo de
 * LicensePrime). Se presenta honestamente como app web: no hay ficha pública
 * de tienda ni lanzamiento público afirmado en las fuentes.
 */

import type { AppOverview, Locale } from "@/content/appDocs";

export const licenseprimeContent: { overview: Record<Locale, AppOverview> } = {
  overview: {
    en: {
      tagline:
        "LicensePrime takes a working contractor from “I sent my CSLB application” to “I hold my license.”",
      body: [
        "LicensePrime prepares a working contractor for the CSLB licensing exam: 12-minute lessons, practice with spaced repetition, timed simulacros, a coach, and the trámite step by step. First course: C-13 Fencing plus Ley y Negocios (Law & Business).",
        "The app is in Spanish; the trade questions are in English, as on the real exam, with the Spanish next to them. LicensePrime is its own product in the Prime family, with its own accounts and database, and it is not affiliated with the CSLB. Its web app lives at licence.chyrris.com.",
      ],
      highlightsHeading: "What it does",
      highlights: [
        "12-minute lessons that cover the exam material.",
        "Practice with spaced repetition, so weak areas come back until they stick.",
        "Timed simulacros, run like the real exam.",
        "A coach, and the trámite explained step by step.",
        "First course: C-13 Fencing plus Law & Business.",
        "Study modes with a study plan at a pace you choose.",
        "The app in Spanish; trade questions in English, as on the real exam, with the Spanish next to them.",
      ],
      stats: [
        { value: "12 min", label: "Lessons" },
        { value: "C-13", label: "First course: Fencing + Law & Business" },
        { value: "ES · EN", label: "Spanish app, exam questions in English" },
      ],
      audience:
        "A working contractor who has already sent their CSLB application and is preparing for the exam of their classification, starting with C-13 Fencing plus Law & Business.",
      meaning:
        "LicensePrime is the gateway for the contractor who does not hold a license yet: its own product in the Prime family that, at graduation, hands the contractor to LeadPrime — the step before the Growth offer.",
      story: [
        {
          date: "Oct 11, 2026",
          text: "The Google Ads campaign “Hazlo Real — Licencia (ES)” exists and is paused by the owner's order, to focus on fencing.",
        },
        {
          date: "Nov 10, 2026",
          text: "The owner orders learning modes with a study plan at a chosen pace — including his own 3-sessions-a-day plan — and complete visual content covering everything on the C-13 exam.",
        },
        {
          date: "Dec 8, 2026",
          text: "Content Norm v1: the course content belongs to the validator and enters only as a signed package, imported byte by byte. The same day: zero QA accounts in production — account walkthroughs happen in staging.",
        },
      ],
    },
    es: {
      tagline:
        "LicensePrime lleva al contratista en activo de «ya envié mi solicitud al CSLB» a «ya tengo mi licencia».",
      body: [
        "LicensePrime prepara al contratista en activo para el examen de licencia del CSLB: lecciones de 12 minutos, práctica con repetición espaciada, simulacros cronometrados, un coach, y el trámite paso a paso. Primer curso: C-13 Fencing más Ley y Negocios (Law & Business).",
        "La app está en español; las preguntas del oficio están en inglés, como en el examen real, con el español al lado. LicensePrime es un producto propio de la familia Prime, con cuentas y base de datos propias, y no está afiliado al CSLB. Su app web vive en licence.chyrris.com.",
      ],
      highlightsHeading: "Qué hace",
      highlights: [
        "Lecciones de 12 minutos que cubren el material del examen.",
        "Práctica con repetición espaciada, para que las áreas débiles vuelvan hasta dominarlas.",
        "Simulacros cronometrados, como el examen real.",
        "Un coach, y el trámite explicado paso a paso.",
        "Primer curso: C-13 Fencing más Ley y Negocios.",
        "Modos de aprendizaje con plan de estudio a ritmo elegible.",
        "La app en español; las preguntas del oficio en inglés, como en el examen real, con el español al lado.",
      ],
      stats: [
        { value: "12 min", label: "Lecciones" },
        { value: "C-13", label: "Primer curso: Fencing + Ley y Negocios" },
        { value: "ES · EN", label: "App en español, preguntas del examen en inglés" },
      ],
      audience:
        "El contratista en activo que ya envió su solicitud al CSLB y se prepara para el examen de su clasificación, empezando con C-13 Fencing más Ley y Negocios.",
      meaning:
        "LicensePrime es la puerta de entrada del contratista que aún no tiene licencia: un producto propio de la familia Prime que, al graduarse, entrega al contratista a LeadPrime — el paso previo a la oferta Growth.",
      story: [
        {
          date: "11 oct 2026",
          text: "La campaña de Google Ads «Hazlo Real — Licencia (ES)» existe y queda pausada por orden del dueño, para enfocarse en fencing.",
        },
        {
          date: "10 nov 2026",
          text: "El dueño ordena modos de aprendizaje con plan de estudio a ritmo elegible — incluido su propio plan de 3 sesiones al día — y contenido visual completo que cubra todo lo del examen C-13.",
        },
        {
          date: "8 dic 2026",
          text: "Norma de contenido v1: el contenido del curso es del validador y entra solo como paquete firmado, importado byte por byte. El mismo día: cero cuentas QA en producción — las caminatas con cuenta se hacen en staging.",
        },
      ],
    },
  },
};
