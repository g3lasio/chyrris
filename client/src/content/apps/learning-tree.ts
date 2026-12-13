/**
 * Contenido de la ficha de Learning Tree.
 *
 * Fuente: el generador del sitio nuevo (build_site.py) y
 * notes/producto-learning-tree.md — solo hechos verificados con fuente.
 */

import type { AppOverview, Locale } from "@/content/appDocs";

export const learningTreeContent: { overview: Record<Locale, AppOverview> } = {
  overview: {
    en: {
      tagline:
        "Learning Tree is the family app of Learning Tree Family Childcare. It keeps parents close to their family's day — no paper, no missed notes.",
      body: [
        "Parents get one-tap check-in and check-out, a daily summary (meals, nap, activities, teacher's note), the photo of the day, school notices and their enrollment packet in order. The childcare's own panel lives inside LeadPrime; the family app is its parent-facing face.",
      ],
      highlightsHeading: "What it does",
      highlights: [
        "One-tap check-in and check-out for parents.",
        "A daily summary: meals, nap, activities and the teacher's note.",
        "The photo of the day and school notices.",
        "The enrollment packet, in order, inside the app.",
        "Parent access by invitation, with a one-time SMS code.",
        "The childcare's panel lives inside LeadPrime.",
      ],
      stats: [
        { value: "1-tap", label: "Check-in / check-out" },
        { value: "Daily", label: "Summaries for parents" },
        { value: "Dec 2026", label: "Published on the App Store" },
      ],
      audience:
        "The families of Learning Tree Family Child Care in Turlock, California — licensed care for infants, toddlers and preschoolers. Parent access is by invitation, with a one-time SMS code.",
      meaning:
        "Learning Tree is the living proof that LeadPrime works beyond contracting: a complete vertical — website, enrollment, payments and a family app — running on LeadPrime for a real business, with Turlock as its founding home.",
      story: [
        {
          date: "Oct 13, 2026",
          text: "The project is commissioned: a family app for Janet Cervantes' childcare, powered by LeadPrime; the first phase ships to LeadPrime production the same day.",
        },
        {
          date: "Nov 17, 2026",
          text: "The childcare's payment merchant is active on its LeadPrime account.",
        },
        { date: "Dec 7, 2026", text: "“Learning Tree Family” v7.1.1 published on the App Store." },
      ],
    },
    es: {
      tagline:
        "Learning Tree es la app de familias de Learning Tree Family Childcare. Mantiene a los padres cerca del día de su familia — sin papel, sin notas perdidas.",
      body: [
        "Los padres tienen registro de entrada y salida con un toque, un resumen diario (comidas, siesta, actividades, nota de la maestra), la foto del día, avisos de la escuela y su paquete de inscripción en orden. El panel del childcare vive dentro de LeadPrime; la app de familias es su cara hacia los padres.",
      ],
      highlightsHeading: "Qué hace",
      highlights: [
        "Registro de entrada y salida con un toque para los padres.",
        "Un resumen diario: comidas, siesta, actividades y la nota de la maestra.",
        "La foto del día y los avisos de la escuela.",
        "El paquete de inscripción, en orden, dentro de la app.",
        "Acceso de padres por invitación, con un código SMS de un solo uso.",
        "El panel del childcare vive dentro de LeadPrime.",
      ],
      stats: [
        { value: "1 toque", label: "Entrada / salida" },
        { value: "Diario", label: "Resúmenes para los padres" },
        { value: "Dic 2026", label: "Publicada en App Store" },
      ],
      audience:
        "Las familias de Learning Tree Family Child Care en Turlock, California — cuidado con licencia para bebés, toddlers y preescolares. El acceso de los padres es por invitación, con un código SMS de un solo uso.",
      meaning:
        "Learning Tree es la prueba viva de que LeadPrime funciona más allá de la contratación: una vertical completa — sitio web, inscripción, pagos y una app de familias — operando sobre LeadPrime para un negocio real, con Turlock como su sede fundadora.",
      story: [
        {
          date: "13 oct 2026",
          text: "Se encarga el proyecto: una app de familias para el childcare de Janet Cervantes, powered by LeadPrime; la primera fase sale a producción de LeadPrime el mismo día.",
        },
        {
          date: "17 nov 2026",
          text: "El merchant de pagos del childcare queda activo en su cuenta de LeadPrime.",
        },
        { date: "7 dic 2026", text: "«Learning Tree Family» v7.1.1 publicada en App Store." },
      ],
    },
  },
};
