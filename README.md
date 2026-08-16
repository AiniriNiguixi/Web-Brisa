# La web de Brisa — guia ràpida

Aquesta carpeta és tota la teva web. No necessites saber programar per fer-la servir ni per editar-la.

---

## 1. Veure la web al teu ordinador

Fes doble clic a `index.html`. S'obrirà al navegador i la veuràs tal com la veuran els teus clients.

---

## 2. Pujar-la a Hostinger (5 minuts)

1. Entra al **Panell d'Hostinger** → **Administrador d'arxius** (File Manager).
2. Ves a la carpeta `public_html`.
3. Esborra els arxius que hi hagi per defecte (si n'hi ha).
4. **Arrossega tota aquesta carpeta** (tot el contingut de `brisa/`, no la carpeta en si) dins de `public_html`.
5. Espera que acabi de pujar. Ja està — la teva web ja és pública al teu domini.

**Important:** l'arxiu `.htaccess` és invisible per defecte. Assegura't que el gestor d'arxius mostri "arxius ocults" perquè es pugi també (si no el veus, activa l'opció "Mostrar arxius ocults" a la part superior del gestor).

---

## 3. Coses que pots canviar tu mateix, amb el Bloc de notes

Obre l'arxiu **`lib/manifest.js`** amb el Bloc de notes (clic dret → Obrir amb → Bloc de notes). Allà trobaràs, ben endreçat:

- El telèfon i el missatge de WhatsApp per als encàrrecs.
- L'adreça, l'horari i l'Instagram.
- Tots els productes de "La Carta" (nom, categoria, descripció, etiqueta).
- Els textos de l'apartat "L'obrador" i "Encàrrecs".

Canvia només el que hi ha entre cometes `"..."`. No toquis les paraules d'abans dels dos punts (`:`). Quan acabis, desa l'arxiu (Ctrl+S) i puja'l de nou a Hostinger substituint l'anterior.

### ⚠️ El telèfon és de mentida — cal que el canviïs

Com que encara no m'has passat el número real, la web porta `972 XX XX XX` com a marcador. Busca aquestes dues línies a `lib/manifest.js` i posa-hi les teves dades reals:

```js
phoneDisplay: "972 XX XX XX",       // el número tal com es veu a la web
whatsapp: "34972000000",            // el mateix número, sense espais, amb el 34 davant
```

---

## 4. Canviar les fotos

Ara mateix la web fa servir el teu logotip i il·lustracions dibuixades, perquè encara no tinc fotos reals de l'obrador. Quan me les passis, les incorporaré jo mateix a la web (fotos de l'aparador, del pa, de l'obrador...). No has de fer res per part teva ara mateix — simplement envia-me-les quan les tinguis.

Si en algun moment vols afegir-les tu mateix: guarda-les dins de `assets/photos/source/` amb un nom clar (per exemple `croissant.jpg`) i avisa'm per xat; jo m'encarrego de col·locar-les bé i optimitzar-les.

---

## 5. Si fas un canvi i no es veu a la web

Els navegadors guarden una còpia de la web per anar més ràpid. Si canvies algun text i no es veu:

1. Prem **Ctrl + F5** (o **Cmd + Shift + R** al Mac) per forçar que es torni a carregar tot.
2. Si segueix sense veure's, digue-m'ho i et pujo una versió nova amb un "número de versió" actualitzat, que obliga el navegador a agafar la versió fresca.

---

## 6. Estructura de la carpeta (per si algun dia vols que t'ajudi algú altre)

```
brisa/
├── index.html          ← la pàgina
├── styles.css           ← disseny i colors
├── main.js               ← animacions i comportament
├── lib/
│   ├── manifest.js       ← ⭐ AQUÍ EDITES ELS TEXTOS I EL TELÈFON
│   ├── gsap.min.js
│   └── ScrollTrigger.min.js
├── assets/
│   ├── img/               ← imatges finals (logo)
│   └── photos/source/     ← per quan afegeixis fotos originals
├── .htaccess             ← configuració tècnica per Hostinger (no tocar)
└── README.md             ← aquest arxiu
```

La carpeta `tools/` no serveix per a la web en si; la pots ignorar o esborrar.

---

Qualsevol dubte, digue-m'ho per xat i t'ho resolc. 🥐
