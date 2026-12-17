/**
 * Contenido de la ficha de LeadPrime.
 *
 * Fuente: el generador del sitio nuevo (build_site.py) y
 * notes/producto-leadprime.md — solo hechos verificados con fuente.
 */

import type { AppOverview, Locale } from "@/content/appDocs";

export const leadprimeContent: { overview: Record<Locale, AppOverview> } = {
  overview: {
    en: {
      tagline:
        "The first ARM — Agent Relationship Management — designed for contractors and service-based businesses: the partner whose agents work your client relationship while you close.",
      body: [
        "LeadPrime is not a CRM: a CRM stores contacts and waits for you to work them. LeadPrime runs the whole contracting business in one place — leads, estimates, contracts, payments and client communication — and its AI agents work the relationship: answering in under a minute, booking estimates, collecting payments, sending documents for signature and following up, alongside the team. Estimates, contracts, payments, and your license up to date — in English and Spanish. (Screens shown with fictional demo data.)",
      ],
      highlightsHeading: "What it does",
      highlights: [
        "An ARM, not a CRM: the agents work the relationship; you only close, sign and collect.",
        "Leads, estimates, contracts, payments and client communication in one system.",
        "KEEN, the LeadPrime AI agent, handles follow-up, segmentation and campaign work alongside the team.",
        "The Client Screen: every action executed for a client, sealed on their board.",
        "Legal Suite documents flow into LeadSign electronic signatures.",
        "Fully bilingual: English and Spanish.",
        "Published on the web, iOS and Android.",
      ],
      stats: [
        { value: "7.x", label: "Live version line on the App Store" },
        { value: "EN · ES", label: "Fully bilingual" },
        { value: "3", label: "Platforms: web, iOS, Android" },
      ],
      audience:
        "Contractors, property managers, real-estate investors and childcare services — built for Latino business owners in the U.S. who run their business in Spanish and sell in English.",
      meaning:
        "LeadPrime is the center of Chyrris. Learning Tree runs on it, and LicensePrime hands its graduates to it. Its three engines: subscriptions, payments, and capital & deals.",
      story: [
        {
          date: "Oct 24, 2026",
          text: "The mandate is set: become the reference app for the Hispanic contractor in the U.S.",
        },
        {
          date: "Nov 17, 2026",
          text: "The Client Screen ships (app v7.0.307): every action for a client, sealed on their board.",
        },
        {
          date: "Dec 1, 2026",
          text: "Legal Suite documents flow into LeadSign electronic signatures (v7.15.9).",
        },
        { date: "Dec 3, 2026", text: "Version 7.15.16 published on the App Store." },
      ],
    },
    es: {
      tagline:
        "El primer ARM — Agent Relationship Management — diseñado para contratistas y negocios de servicios: el socio cuyos agentes trabajan la relación con tus clientes mientras tú cierras.",
      body: [
        "LeadPrime no es un CRM: un CRM guarda contactos y espera a que tú los trabajes. LeadPrime opera todo el negocio de contratación en un solo lugar — prospectos, estimados, contratos, pagos y comunicación con clientes — y sus agentes de IA trabajan la relación: responden en menos de un minuto, agendan estimados, cobran, envían documentos a firma y dan seguimiento, junto al equipo. Estimados, contratos, pagos y tu licencia al día — en inglés y español. (Pantallas mostradas con datos demo ficticios.)",
      ],
      highlightsHeading: "Qué hace",
      highlights: [
        "Un ARM, no un CRM: los agentes trabajan la relación; tú solo cierras, firmas y cobras.",
        "Prospectos, estimados, contratos, pagos y comunicación con clientes en un solo sistema.",
        "KEEN, el agente de IA de LeadPrime, se encarga del seguimiento, la segmentación y las campañas junto al equipo.",
        "La Pantalla del Cliente: cada acción ejecutada para un cliente, sellada en su tablero.",
        "Los documentos de la Legal Suite fluyen a las firmas electrónicas de LeadSign.",
        "Totalmente bilingüe: inglés y español.",
        "Publicado en web, iOS y Android.",
      ],
      stats: [
        { value: "7.x", label: "Línea de versión viva en App Store" },
        { value: "EN · ES", label: "Totalmente bilingüe" },
        { value: "3", label: "Plataformas: web, iOS, Android" },
      ],
      audience:
        "Contratistas, property management, inversionistas de real estate y servicios de childcare — hecho para dueños de negocio latinos en EE. UU. que operan su negocio en español y venden en inglés.",
      meaning:
        "LeadPrime es el centro de Chyrris. Learning Tree corre sobre él, y LicensePrime le entrega a sus graduados. Sus tres motores: suscripciones, pagos, y capital y deals.",
      story: [
        {
          date: "24 oct 2026",
          text: "Se fija el mandato: convertirse en la app de referencia del contratista hispano en EE. UU.",
        },
        {
          date: "17 nov 2026",
          text: "Sale la Pantalla del Cliente (app v7.0.307): cada acción para un cliente, sellada en su tablero.",
        },
        {
          date: "1 dic 2026",
          text: "Los documentos de la Legal Suite fluyen a las firmas electrónicas de LeadSign (v7.15.9).",
        },
        { date: "3 dic 2026", text: "Versión 7.15.16 publicada en App Store." },
      ],
    },
  },
};
