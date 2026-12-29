---
home: false
article: false
sidebar: false
lang: fr-FR
title: Roadmap
description: La feuille de route d'ocelot.social présente les fonctionnalités les plus importantes prévues et l'état actuel du développement.
---

Découvrez les fonctionnalités les plus importantes prévues et la progression actuelle du développement d’*ocelot.social*.

<!-- markdownlint-disable MD033 -->
<RoadmapProgress
  label-done="Terminé"
  label-in-progress="En cours"
  label-planned="Planifié"
  label-previously-completed="Déjà réalisé …"
  label-more-planned="… et d'autres prévus"
  label-in-crowdfunding="dans le financement participatif"
  label-crowdfunding="financement participatif"
  label-to-crowdfunding="Vers la campagne"
  label-funded-by-crowdfunding="financé par financement participatif"
  label-to-release="Notes de version"
  :visible-done="4"
  :visible-planned="4"
  :done-step="4"
  :planned-step="4"
  :items="[
    { id: 0, title: 'Notifications améliorées', description: 'Plus de types de notifications et des fonctionnalités améliorées pour une meilleure expérience utilisateur.', status: 'done', issues: [] },
    { id: 1, title: 'Publications épinglées dans les groupes', description: 'Les publications importantes peuvent être épinglées en haut des groupes pour rester visibles.', status: 'done', issues: [6233], crowdfunding: 'pinned-posts-in-groups', release: '2026-02-15-release-3-14-1-pi' },
    { id: 2, title: 'Chat de groupe', description: 'Salons de discussion pour les groupes afin que les membres puissent communiquer en temps réel.', status: 'done', issues: [], crowdfunding: 'chat-for-groups', release: '2026-05-06-release-3-16-chatty-cat' },
    { id: 10, title: 'Rôles et permissions', description: 'Un système de rôles et de permissions pour tout le réseau, permettant aux communautés de contrôler finement qui peut utiliser quelles fonctionnalités.', status: 'done', issues: [], release: '2026-06-26-release-3-17-live-cat' },
    { id: 11, title: 'Système de marque', description: 'Des marques personnalisées sous forme de paquets, permettant aux administrateurs d\u0027adapter le logo, les couleurs, les textes et plus encore de leur réseau.', status: 'done', issues: [], release: '2026-08-03-release-3-18-0' },
    { id: 12, title: 'Rôles et droits de groupe', description: 'Chaque groupe obtient ses propres rôles avec des droits précis, configurés à partir de modèles du réseau : qui peut trouver, lire, rejoindre ou publier dans un groupe.', status: 'done', issues: [], release: '2026-10-13-release-3-21' },
    { id: 16, title: 'Modération de groupes', description: 'Les administrateurs de groupe peuvent gérer et modérer les membres, avec leurs propres droits plutôt que des règles valables pour tout le réseau.', status: 'done', issues: [7702], release: '2026-10-13-release-3-21' },
    { id: 13, title: 'Liste des participants aux appels vidéo', description: 'Une liste des personnes dans l\u0027appel, avec modération : afficher quelqu\u0027un en grand, ouvrir son profil, le mettre en sourdine ou céder la modération.', status: 'done', issues: [], release: '2026-11-27-release-3-22' },
    { id: 14, title: 'Chat de l\u0027appel', description: 'Chaque appel vidéo a son propre salon de discussion, indépendant du chat de groupe.', status: 'done', issues: [], release: '2026-11-27-release-3-22' },
    { id: 15, title: 'Brouillons de chat', description: 'Chaque chat conserve le message que tu as commencé sans l\u0027envoyer.', status: 'done', issues: [], release: '2026-11-27-release-3-22' },
    { id: 17, title: 'Options des tuiles vidéo', description: 'Chaque tuile de l\u0027appel peut être agrandie, réduite ou masquée pour toi seul ; ta caméra ou celle d\u0027une autre personne peut être retournée en miroir.', status: 'done', issues: [11637] },
    { id: 9, title: 'Professionnaliser les appels vidéo', description: 'Plus d\u0027outils de modération et de fonctionnalités de confort pour les appels vidéo, comme lever la main, les réactions, une salle d\u0027attente et le verrouillage d\u0027un appel.', status: 'in-progress', issues: [10840] },
    { id: 7, title: 'Visibilité des publications et brouillons', description: 'Enregistrer des publications comme brouillons et contrôler la visibilité des publications individuelles.', status: 'in-progress', issues: [2198, 4965], crowdfunding: 'public-content' },
    { id: 3, title: 'Améliorer les événements', description: 'Fonctionnalités avancées pour les événements : listes de participants, intégration de calendrier et rappels.', status: 'planned', issues: [] },
    { id: 4, title: 'SSO / LDAP / SAML', description: 'Intégration de l\u0027authentification unique pour les organisations disposant d\u0027une gestion des utilisateurs existante.', status: 'planned', issues: [3200] },
    { id: 5, title: 'Notifications push', description: 'Notifications instantanées sur l\u0027appareil pour les nouvelles publications, commentaires ou messages.', status: 'planned', issues: [4327] },
    { id: 6, title: 'Suppression de groupes', description: 'Les groupes peuvent être entièrement supprimés, y compris tout leur contenu.', status: 'in-progress', issues: [5388] },
    { id: 8, title: 'Migration Vue 2 → Vue 3', description: 'Migration du frontend vers Vue 3 pour de meilleures performances et une pérennité assurée.', status: 'in-progress', issues: [6384, 6682, 6683, 6685, 6951, 6684, 6686] },
    { id: 18, title: 'Apprise pour des notifications avancées', description: 'Les publications et notifications peuvent être transmises via Apprise vers des plateformes externes comme Telegram ou WhatsApp.', status: 'planned', issues: [6541] },
    { id: 19, title: 'Fédération entre réseaux Ocelot', description: 'Les réseaux Ocelot peuvent se connecter entre eux et avec d\u0027autres plateformes via ActivityPub.', status: 'planned', issues: [6852] },
    { id: 20, title: 'Types de publication offre et demande', description: 'Nouveaux types de publication pour publier des offres et des demandes dans un groupe ou sur tout le réseau.', status: 'planned', issues: [11740] },
  ]"
/>
<!-- markdownlint-enable MD033 -->

Vous souhaitez soutenir une fonctionnalité ou contribuer ? [Participez !](/fr/contribute/)
