'use client';

import { useState } from 'react';
import PlanetDisplay from './components/PlanetDisplay';
import ServiceMenu from './components/ServiceMenu';

interface Service {
  id: string;
  name: string;
  planet: string;
  description: string;
  url: string;
  image: string;
}

const services: Service[] = [
  {
    id: 'apollon',
    name: 'APOLLON',
    planet: 'Sol Invictus - Hélios',
    description: 'Cœur du Système SOL - Dashboard central vers l\'infrastructure',
    url: 'https://apollon.cosmos',
    image: 'helios.png'
  },
  {
    id: 'athena',
    name: 'ATHÉNA',
    planet: 'Mercure',
    description: 'Web App de gestion des Réseaux MacVlan Docker via API',
    url: 'https://athena.cosmos',
    image: 'Mercure.png'
  },
  {
    id: 'aphrodite',
    name: 'APHRODITE',
    planet: 'Vénus',
    description: 'Explorateur System Sol',
    url: 'https://aphrodite.cosmos',
    image: 'vénus.png'
  },
  {
    id: 'prometheus',
    name: 'PROMETHEUS',
    planet: 'La Terre',
    description: 'Surveillance et métriques avancées',
    url: 'https://prometheus.cosmos',
    image: 'terra.png'
  },
  {
    id: 'selenee',
    name: 'SÉLÉNÉ',
    planet: 'La Pleine Lune',
    description: 'Web App de gestion de ressource de Cosmos.Corp',
    url: 'https://selenee.cosmos',
    image: 'lune.png'
  },
  {
    id: 'artemis',
    name: 'ARTÉMIS',
    planet: 'Le Croissant de Lune',
    description: 'Documentation des motos réalisées en collaboration avec Cosmos.Corp',
    url: 'https://artemis.cosmos',
    image: 'croissant.png'
  },
  {
    id: 'hecate',
    name: 'HÉCATE',
    planet: 'La Lune sombre',
    description: 'Documentation du travail de Cosmos.Corp dans la gestion de l\'agriculture avec l\'IA et le Machine Learning',
    url: 'https://hecate.cosmos',
    image: 'lunesombre.png'
  },
  {
    id: 'grafana',
    name: 'GRAFANA',
    planet: 'Mars',
    description: 'Visualisation et dashboards de surveillance',
    url: 'https://grafana.cosmos',
    image: 'Mars.png'
  },
  {
    id: 'jupiter',
    name: 'JUPITER',
    planet: 'Jupiter',
    description: 'Site principale de Cosmos.corp',
    url: 'https://jupiter.cosmos',
    image: 'jupiter.png'
  },
  {
    id: 'authentik',
    name: 'AUTHENTIK',
    planet: 'Saturne',
    description: 'Système d\'authentification à deux facteurs pour sécuriser l\'accès',
    url: 'https://authentik.cosmos',
    image: 'Saturne.png'
  },
  {
    id: 'n8n',
    name: 'N8N',
    planet: 'Neptune',
    description: 'Automatisation des flux de travail et intégrations',
    url: 'https://n8n.cosmos',
    image: 'Neptune.png'
  },
  {
    id: 'jenkins',
    name: 'JENKINS',
    planet: 'Uranus',
    description: 'Serveur CI/CD',
    url: 'https://jenkins.cosmos',
    image: 'Uranus.png'
  },
  {
    id: 'gitea',
    name: 'GITEA',
    planet: 'Pluton',
    description: 'Gestionnaire de dépôts Git auto-hébergé',
    url: 'https://gitea.cosmos',
    image: 'pluton.png'
  },
  {
    id: 'macos',
    name: 'MacOS',
    planet: 'Lune Europe',
    description: 'Environnement de développement macOS conteneurisé',
    url: 'https://macos.cosmos',
    image: 'Europe.png'
  },
  {
    id: 'windows',
    name: 'WINDOWS SERVER',
    planet: 'Lune Encelade',
    description: 'Services Windows Server conteneurisé',
    url: 'https://windows.cosmos',
    image: 'Encelade.png'
  },
  {
    id: 'openwebui',
    name: 'OPENWEBUI',
    planet: 'Lune Triton',
    description: 'Interface web moderne pour les modèles d\'IA locaux',
    url: 'https://openwebui.cosmos',
    image: 'Triton.png'
  },
  {
    id: 'npm',
    name: 'Nginx Proxy Manager',
    planet: 'Lune Titan',
    description: 'Reverse Proxy',
    url: 'https://npm.cosmos',
    image: 'Titan.png'
  },
  {
    id: 'kali',
    name: 'KALI LINUX',
    planet: 'Lune Callisto',
    description: 'Distribution Linux conteneurisé',
    url: 'https://kali.cosmos',
    image: 'Callisto.png'
  },
  {
    id: 'ceres',
    name: 'CÉRÈS',
    planet: 'Cérès',
    description: 'Stockage et archivage de données à long terme',
    url: 'https://ceres.cosmos',
    image: 'Cérès.png'
  },
  {
    id: 'planka',
    name: 'PLANKA',
    planet: 'Lune Ganymède',
    description: 'Gestion de projets et collaboration d\'équipe',
    url: 'https://planka.cosmos',
    image: 'ganymède.png'
  },
  {
    id: 'zulip',
    name: 'ZULIP',
    planet: 'Lune Rhéa',
    description: 'Communication et messagerie d\'équipe organisée',
    url: 'https://zulip.cosmos',
    image: 'Rhéa.png'
  }
];

export default function Home() {
  const [selectedService, setSelectedService] = useState<Service>(services[0]);

  // Diviser les services en deux colonnes
  const leftServices = services.slice(0, Math.ceil(services.length / 2));
  const rightServices = services.slice(Math.ceil(services.length / 2));

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-radial from-gray-900/20 to-black"></div>
      
      <header className="absolute top-4 left-1/2 transform -translate-x-1/2 z-20">
        <div className="text-center">
          <h1 className="text-xl font-bold tracking-wider text-orange-400">SYSTÈME SOL</h1>
          <p className="text-xs text-gray-400 tracking-wide">APOLLON</p>
        </div>
      </header>

      <div className="flex h-screen pt-16">
        {/* Menu de gauche */}
        <div className="w-80">
          <ServiceMenu 
            services={leftServices}
            selectedService={selectedService}
            onServiceHover={setSelectedService}
          />
        </div>
        
        {/* Zone centrale pour les planètes */}
        <div className="flex-1 flex items-center justify-center relative px-8">
          <PlanetDisplay service={selectedService} />
        </div>

        {/* Menu de droite */}
        <div className="w-80">
          <ServiceMenu 
            services={rightServices}
            selectedService={selectedService}
            onServiceHover={setSelectedService}
          />
        </div>
      </div>
    </div>
  );
}
