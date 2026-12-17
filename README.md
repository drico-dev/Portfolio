# Portfolio — Développeur Web & Mobile

Portfolio personnel construit avec **React 19**, **Vite 7**, **Tailwind CSS v4**, **Motion** (animations) et **lucide-react** (icônes).

## 🚀 Installation

```bash
npm install
npm run dev       # démarre le serveur de développement (http://localhost:5173)
npm run build     # génère le build de production dans /dist
npm run preview   # prévisualise le build de production en local
```

Aucune configuration supplémentaire n'est nécessaire : le projet démarre tel quel.

## 🗂️ Architecture

```
src/
├── data/
│   └── portfolioData.js      ← TOUT le contenu du site (source unique de vérité)
├── context/
│   └── ThemeContext.jsx      ← logique du thème clair/sombre (persisté en localStorage)
├── hooks/
│   └── useActiveSection.js   ← détecte la section visible au scroll (nav active)
├── components/
│   ├── ui/                   ← composants réutilisables (Button, Badge, cartes, ThemeToggle...)
│   ├── layout/                ← Navbar, Footer
│   └── sections/              ← Hero, About, Skills, Services, Projects, Contact
├── App.jsx                   ← assemble les sections
└── main.jsx                  ← point d'entrée React
```

**Principe** : aucun composant ne contient de texte en dur. Chaque section importe ses
données depuis `src/data/portfolioData.js` et les affiche via `.map()` en passant les
props aux composants (`ProjectCard`, `SkillCard`, `ServiceCard`, `StatCard`...).

## ✍️ Personnaliser le contenu

Tout se modifie dans **`src/data/portfolioData.js`** :

| Donnée | Variable |
|---|---|
| Nom, rôle, bio, coordonnées | `personalInfo` |
| Réseaux (GitHub, LinkedIn, WhatsApp, email) | `socialLinks` |
| Liens de navigation | `navLinks` |
| Statistiques (section À propos) | `stats` |
| Compétences par catégorie | `skillCategories` |
| Services proposés | `services` |
| Projets (section Réalisations) | `projects` / `projectCategories` |
| Moyens de contact affichés | `contactMethods` |

## 🖼️ Fichiers à ajouter (images & CV)

Les composants affichent automatiquement une **vignette de repli** tant que ces
fichiers ne sont pas présents — le site ne casse jamais visuellement en attendant.

| Élément | Emplacement attendu |
|---|---|
| Photo de profil | `public/assets/images/profil/profile.jpeg` |
| CV (PDF) | `public/assets/documents/CV ange-cedric.pdf` |
| Captures des projets | `public/assets/projects/<nom-du-projet>.webp` |
| Favicon | `public/assets/favicon.svg` (déjà fourni) |

Si vous renommez un fichier, mettez à jour le chemin correspondant dans
`portfolioData.js` (`personalInfo.avatar`, `personalInfo.cvFile`, `project.image`).

## 🎨 Thème & design tokens

Les couleurs, polices et variantes du mode sombre sont centralisées dans
`src/index.css` (bloc `@theme`) :

- **Bleu de marque** : `azure-500` à `azure-700`
- **Neutres noir/blanc** : `ink-50` (presque blanc) à `ink-950` (presque noir)
- **Polices** : Space Grotesk (titres), Inter (texte courant), JetBrains Mono (labels/code)

Le mode sombre est piloté par une classe `.dark` sur `<html>` (gérée par
`ThemeContext`), pas par la préférence système — l'utilisateur garde la main via le
bouton bascule dans la nav, et son choix est mémorisé.

## 📦 Déploiement

Le site est hébergé sur **Firebase Hosting** (projet `portfolio-8d239`).

- **Automatique** : chaque push sur `main` déclenche le workflow GitHub Actions
  (`.github/workflows/firebase-hosting-merge.yml`) qui installe, build et déploie.
  Chaque pull request génère une URL de prévisualisation.
- **Manuel** :

```bash
npm install -g firebase-tools
firebase login
npm run build
firebase deploy --only hosting
```

## ⚠️ Note Windows (Smart App Control)

Sous Windows 11 avec *Smart App Control* activé, les binaires natifs non signés de
Rollup/Rolldown sont bloqués. Le projet utilise donc **Vite 7** et remplace Rollup par
sa version WebAssembly via `overrides` dans `package.json`
(`"rollup": "npm:@rollup/wasm-node@^4"`). Ne pas retirer cet override, et ne pas
repasser à Vite 8 tant que Smart App Control est actif.
