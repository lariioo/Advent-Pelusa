# Guia ràpida de comandes — Pelusa

Totes les comandes s'executen des del terminal de Visual Studio Code (**`Ctrl + ñ`** o menú **Terminal > New Terminal**).

---

## 1. Encendre el projecte en local (al PC)

```powershell
npx --yes serve .
```

- **Enllaços per obrir al navegador del PC:**
  - Vista normal: http://localhost:3000
  - Mode demo (amb panell de proves): http://localhost:3000/?demo=1
- **Per aturar el servidor local:** prem `Ctrl + C` al terminal.

*(Alternativa amb Python: `python -m http.server 5173` → http://localhost:5173/?demo=1)*

---

## 2. Veure la versió local des del mòbil (mateix Wi-Fi)

1. Tingues engegat `npx --yes serve .` al terminal del PC.
2. Assegura't que el mòbil estigui connectat al **mateix Wi-Fi** que l'ordinador.
3. Obre el navegador del mòbil i entra a l'adreça **`Network:`** que indica el terminal (per exemple):
   - Vista normal: `http://192.168.0.21:3000`
   - Mode demo: `http://192.168.0.21:3000/?demo=1`

> **Si algun dia el router canvia la IP del PC i no carrega:**
> Executa `ipconfig` al terminal i mira el número que surt a **Dirección IPv4** (ex. `192.168.0.XX`).

---

## 3. Pujar la versió a Netlify

Quan vulguis publicar els canvis a Internet (només quan tinguis una versió que vulguis pujar, per no gastar crèdits de Netlify):

```powershell
npx --yes netlify-cli deploy --prod --dir .
```

- **URL pública fixa (`Website URL`):**
  - Enllaç definitiu del calendari: https://heroic-moxie-43c3ff.netlify.app
  - Enllaç públic en mode demo: https://heroic-moxie-43c3ff.netlify.app/?demo=1

*(Recorda fer servir sempre la `Website URL` i no la `Unique deploy URL` que porta un codi llarg davant).*

---

## 4. Configurar imatges i opcions especials a `prizes.json`

Totes les imatges es guarden a la carpeta `assets/prizes/` (preferiblement en `.png` amb fons transparent).

### A) Imatge del premi i silueta misteriosa (3 tocs)
- **`"image"`**: Ruta al dibuix o foto del premi.
- **`"mysteryImage"`** *(opcional)*: Ruta a la silueta misteriosa que cal tocar 3 vegades abans de desvelar el regal (ex. dies 3, 9 i 24).

```json
{
  "day": 3,
  "title": "Disc dur 1TB",
  "detail": "Espai de veritat per a fotos, series i caos digital.",
  "note": "1TB de «mira, recordes això?».",
  "mysteryImage": "assets/prizes/disc_.png",
  "image": "assets/prizes/disc.png"
}
```

### B) Elecció entre 2 cartes misterioses (`"pickOne": true`)
Afegeix `"pickOne": true` a qualsevol dia perquè abans de veure el regal surtin 2 targetes (**Opció A** i **Opció B**) per escollir-ne una.

Per canviar els dibuixos de les capsetes que surten dins de les 2 cartes tens dues opcions:

1. **Canviar-les per a tots els dies amb cartes** (dins de `"meta"` a dalt de tot de `prizes.json`):
   ```json
   "meta": {
     "brand": "Pelusa",
     "choicePreviewImage": "assets/prizes/tria-carta.png",
     "choiceImages": ["assets/prizes/carta-a.png", "assets/prizes/carta-b.png"]
   }
   ```
2. **Canviar-les només per a un dia concret** (dins de l'objecte d'aquell dia):
   ```json
   {
     "day": 1,
     "title": "Raffaello ×2",
     "image": "assets/prizes/raffaello.png",
     "pickOne": true,
     "choicePreviewImage": "assets/prizes/tria-carta.png",
     "choiceImages": ["assets/prizes/regal-1.png", "assets/prizes/regal-2.png"]
   }
   ```
- **`"choiceImages"`**: Els 2 dibuixos que surten dins de l'**Opció A** i l'**Opció B** al modal.
- **`"choicePreviewImage"`**: El dibuix que surt **a la casella del calendari** sota el text *"Tria una carta"* quan el dia està obert però encara no s'ha escollit cap de les 2 cartes.
*(Si no poses aquests camps, es mostren automàticament les il·lustracions vectorials per defecte).*

### C) Botó «Pujar a Instagram Stories» (`"shareToStories": true`)
Afegeix `"shareToStories": true` (com al dia 12 del Collage) perquè surti el botó d'Instagram al modal. Al mòbil obre directament el menú natiu amb el fitxer d'imatge carregat per enviar-lo a Stories; a l'ordinador descarrega la imatge:

```json
{
  "day": 12,
  "title": "Collage",
  "detail": "Collage de fotos. Recorda: no és el lloc, és la companyia.",
  "note": "Moments que queden per sempre. I que es poden penjar a la paret.",
  "image": "assets/prizes/collage.png",
  "shareToStories": true
}
```
