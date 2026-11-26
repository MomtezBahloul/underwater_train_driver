# Abyssline 04 — Conducteur de train sous-marin

Site immersif et interactif piloté au défilement (**100 % en français**) pour présenter un métier du futur : **Conducteur de train sous-marin**.  
La vidéo 4K continue de 20 secondes (`assets/WhatsApp Video 2026-11-26 at 21.41.18.mp4`) est utilisée intégralement et sans coupure en arrière-plan ; le code affiche uniquement la typographie, le HUD télémétrique, les points interactifs du poste de conduite, le dossier complet en 3 sections, le quiz métier et l'audio océan optionnel.

---

## Démarrage rapide

```bash
# 1. Installer les dépendances
npm install

# 2. (Optionnel) Régénérer les séquences WebP sans filigrane, les posters et le MP4
node scripts/prepare-assets.mjs

# 3. Lancer le serveur local
npm run dev

# 4. Vérification TypeScript + build de production
npm run build

# 5. Prévisualiser le build
npm run preview
```

---

## Déploiement Vercel

Le dépôt est prêt pour Vercel (`vercel.json` configure `npm run build`, le dossier `dist`, et les en-têtes de cache immuable pour `/assets/frames/*`, `/assets/video/*` et `/assets/posters/*`).

---

## Architecture & Pipeline Vidéo

- **Moteur vidéo (`scripts/prepare-assets.mjs`) :** Traite l'intégralité des 20,00 secondes (`24 fps`, `480` images) de la vidéo 4K source sans aucune coupure (`delogo` + `lanczos` + `cas`) :
  - **`desktop` (`1920×1080` @ 24 fps) :** 480 images WebP progressives (`70.13 MB`)
  - **`tablet` (`1280×720` @ 20 fps) :** 400 images WebP progressives (`28.66 MB`)
  - **`mobile` (`960×540` @ 16 fps) :** 320 images WebP progressives (`14.19 MB`)
  - **Film Complet (`public/assets/video/abyssline-concept.mp4`) :** H.264 CRF 15 + AAC (`45.13 MB`)
  - **Posters (`public/assets/posters/ch0.webp`–`ch8.webp`) :** 9 images pour `prefers-reduced-motion` (`1.10 MB`)
- **Contenu pédagogique en 3 sections (`src/config/siteConfig.ts`) :**
  1. **Le métier** (3 professions en une, rapidité/écologie/météo, tunnel sous la Manche, humain vs IA) — réparti sur les chapitres `0..3`
  2. **Le quotidien, les compétences et la formation** (inspection, centre de contrôle, surveillance, urgence, rapport, 5 compétences, études/simulateur/secours/médical) — réparti sur les chapitres `3..5`
  3. **Les avantages, les difficultés et la conclusion** (5 atouts, 5 défis, profil idéal et ouverture) — réparti sur les chapitres `6..8`
  - Chaque section complète reste consultable à tout moment via la modale **Dossier complet (3 sections)**.

---

## Captures QA

Captures vérifiées sur desktop (`1440×900`) et mobile (`390×844`) archivées dans [`docs/qa/`](docs/qa/).
