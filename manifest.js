/* =============================================================
   BRISA · Pastisseria · Obrador — Olot
   ARXIU DE CONTINGUT — el pots obrir amb el Bloc de notes
   -------------------------------------------------------------
   Aquí hi ha TOTS els textos, telèfon i productes de la web.
   Canvia el que necessitis entre cometes "..." i desa l'arxiu.
   No toquis les claus (les paraules abans de cada ":").
   ============================================================= */
(function () {
  "use strict";

  window.__BRAND__ = {
    name: "Brisa",
    tagline: "Pastisseria · Obrador",
    claim: "El pa i la pasta de cada dia, fets a mà a l'obrador.",

    // ---- Contacte — CANVIA AQUEST TELÈFON pel real (format amb espais) ----
    contact: {
      phoneDisplay: "972 XX XX XX",
      whatsapp: "34972000000", // sense espais ni +, amb prefix de país 34
      whatsappMessage: "Hola! Voldria fer un encàrrec a Brisa 🥐",
      instagram: "@brisa.obrador",
      instagramUrl: "https://instagram.com/brisa.obrador",
      address: "Carrer Pou del Glaç, 21",
      city: "17800 Olot, Girona",
      mapsQuery: "Carrer Pou del Glaç 21, Olot",
      hours: [
        { days: "Dimarts a divendres", time: "8:00 — 13:00 h" },
        { days: "Dissabte", time: "8:30 — 13:30 h" },
        { days: "Diumenge i dilluns", time: "Tancat" }
      ]
    },

    // ---- Secció 01 — L'Obrador ----
    obrador: {
      kicker: "01 · L'obrador",
      title: "Un obrador petit, on tot es fa amb les mans.",
      lead: "A Brisa no hi ha dreceres: el pa lleva el temps que necessita, la pasta de full es plega a mà i el forn s'encén cada matiné abans que surti el sol.",
      support: "Som un equip petit a Olot que estima l'ofici de forner i pastisser tal com s'ha fet sempre: ingredients senzills, temps de repòs i molta cura en cada peça. Cada dia sortim amb el que ha donat l'obrador — ni una peça de més.",
      quote: "El bon pa no s'accelera, s'escolta.",
      facts: [
        { label: "Especialitat", value: "Brioixeria i pa de forn de llenya" },
        { label: "Horari", value: "Dimarts a divendres, 8:00 — 13:00 h" },
        { label: "Dissabtes", value: "8:30 — 13:30 h" },
        { label: "Encàrrecs", value: "Amb 48 h d'antelació" }
      ]
    },

    // ---- Secció 02 — La Carta (EDITA AQUÍ ELS PRODUCTES) ----
    carta: {
      kicker: "02 · La carta",
      title: "El que surt del forn cada matí.",
      lead: "Una selecció curta que canvia amb l'estació. Aquesta és la carta habitual — pregunta'ns què hem fet avui.",
      items: [
        {
          name: "Croissant de mantega",
          category: "Brioixeria",
          desc: "Full cruixent, 27 capes, mantega de proximitat. El clàssic de cada matí.",
          tag: "Cada dia"
        },
        {
          name: "Croissant d'ametlla",
          category: "Brioixeria",
          desc: "Farcit de crema d'ametlla i coronat amb ametlla laminada torrada.",
          tag: "Cada dia"
        },
        {
          name: "Palmera de xocolata",
          category: "Brioixeria",
          desc: "Pasta de full caramel·litzada, banyada a mig amb xocolata negra 70%.",
          tag: "Cada dia"
        },
        {
          name: "Pa de pagès",
          category: "Fleca",
          desc: "Massa mare, fermentació llarga, cocció en forn de llenya. Crosta gruixuda.",
          tag: "Cada dia"
        },
        {
          name: "Coca de forner",
          category: "Fleca",
          desc: "Sucre, oli i anís, com la feien els avis. Ideal per esmorzar amb xocolata.",
          tag: "Cap de setmana"
        },
        {
          name: "Brownie de xocolata negra",
          category: "Pastisseria",
          desc: "Cacau 70%, nou torrada i una miqueta de flor de sal per damunt.",
          tag: "Cada dia"
        },
        {
          name: "Mató amb mel",
          category: "Pastisseria",
          desc: "Formatge fresc de proximitat i mel de l'Alta Garrotxa.",
          tag: "Temporada"
        },
        {
          name: "Caixa Brisa",
          category: "Per celebrar",
          desc: "Selecció de peces per portar o regalar, dins la caixa de la casa.",
          tag: "Encàrrec"
        }
      ]
    },

    // ---- Secció 03 — Encàrrecs ----
    encarrecs: {
      kicker: "03 · Encàrrecs",
      title: "Per als dies que ho mereixen.",
      body: "Aniversaris, comunions, reunions de feina o simplement un diumenge en família: preparem safates i caixes a mida, amb el que cada dia surt de l'obrador. Escriu-nos per WhatsApp i quedem.",
      ctaLabel: "Fer un encàrrec per WhatsApp"
    },

    // ---- Peu de pàgina ----
    footer: {
      legalName: "Brisa Pastisseria · Obrador",
      year: "2026"
    }
  };
})();
