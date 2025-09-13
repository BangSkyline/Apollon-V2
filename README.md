# 🌌 Système SOL
- Dashboard Cosmique
Un dashboard interactif inspiré du système solaire pour naviguer entre vos services d'infrastructure de manière immersive et intuitive.

![Apollon Banner](preview.png) 

## 🚀 Concept
Le Système SOL transforme la navigation entre vos applications en une expérience visuelle unique où chaque service de votre infrastructure est représenté par une planète ou une lune du système solaire. Survolez un service dans les menus latéraux et voyez sa planète correspondante s'afficher au centre avec ses informations détaillées.
## ✨ Fonctionnalités
### Interface Interactive
- **Navigation par survol** : Découverte naturelle des services par interaction
- **Affichage dynamique** : Changement automatique de la planète centrale
- **Animations fluides** : Transitions douces et rotation réaliste des planètes
- **Liens directs** : Chaque planète redirige vers `https://{service}.cosmos`
### Design Spatial
- **Minimalisme cosmique** : Interface épurée sur fond noir
- **Équilibre visuel** : Menus répartis symétriquement
- **Effets 3D réalistes** : Ombres internes et externes des planètes
- **Typographie futuriste** : Style moderne avec couleurs orange/dorées
## 🪐 Services et Associations Planétaires
| Service | Planète/Lune | Description |
|---------|--------------|-------------|
| **APOLLON** | Soleil/Hélios | Service central d'orchestration |
| **ATHÉNA** | Mercure | Gestion intelligente des données |
| **GRAFANA** | Mars | Visualisation et tableaux de bord |
| **JUPITER** | Jupiter | Orchestration massive |
| **AUTHENTIK** | Saturne | Authentification sécurisée |
| ... | ... | (tous vos 21 services) |
## 🛠️ Technologies
- **Next.js 15.3.2**
- Framework React avec export statique
- **TypeScript**
- Typage statique
- **Tailwind CSS**
- Styling utilitaire moderne
- **React 19**
- Interface utilisateur réactive
## 🚀 Installation & Déploiement
```bash
# Installation
npm install
npm run dev
# Build pour production
npm run build
# Docker
docker build -t systeme-sol .
docker run -p 8080:80 systeme-sol

