---
home: false
article: false
sidebar: false
lang: de-DE
title: Roadmap
description: Die Roadmap von ocelot.social zeigt die wichtigsten geplanten Features und den aktuellen Entwicklungsstand.
---

Hier siehst du die wichtigsten geplanten Features und den aktuellen Fortschritt der Entwicklung von *ocelot.social*.

<!-- markdownlint-disable MD033 -->
<RoadmapProgress
  label-done="Erledigt"
  label-in-progress="In Arbeit"
  label-planned="Geplant"
  label-previously-completed="Bereits umgesetzt …"
  label-more-planned="… und weitere geplant"
  label-in-crowdfunding="im Crowdfunding"
  label-crowdfunding="Crowdfunding"
  label-to-crowdfunding="Zur Kampagne"
  label-funded-by-crowdfunding="per Crowdfunding finanziert"
  label-to-release="Release-Notizen"
  :visible-done="4"
  :visible-planned="4"
  :done-step="4"
  :planned-step="4"
  :items="[
    { id: 0, title: 'Verbesserte Benachrichtigungen', description: 'Mehr Benachrichtigungstypen und erweiterte Benachrichtigungsfunktionen für eine bessere Nutzererfahrung.', status: 'done', issues: [] },
    { id: 1, title: 'Angepinnte Beiträge in Gruppen', description: 'Wichtige Beiträge können in Gruppen oben angepinnt werden, damit sie sichtbar bleiben.', status: 'done', issues: [6233], crowdfunding: 'pinned-posts-in-groups', release: '2026-02-15-release-3-14-1-pi' },
    { id: 2, title: 'Gruppen-Chat', description: 'Chaträume für Gruppen, damit Mitglieder in Echtzeit miteinander kommunizieren können.', status: 'done', issues: [], crowdfunding: 'chat-for-groups', release: '2026-05-06-release-3-16-chatty-cat' },
    { id: 10, title: 'Rollen & Rechte fürs Netzwerk', description: 'Ein netzwerkweites Rollen- und Rechtesystem, mit dem Communities fein abgestuft steuern, wer welche Funktionen nutzen darf.', status: 'done', issues: [], release: '2026-06-26-release-3-17-live-cat' },
    { id: 11, title: 'Branding-System', description: 'Eigene Brandings als Pakete, mit denen Betreiber Logo, Farben, Texte und mehr für ihr Netzwerk anpassen.', status: 'done', issues: [], release: '2026-08-03-release-3-18-0' },
    { id: 12, title: 'Rollen & Rechte für Gruppen', description: 'Jede Gruppe bekommt eigene Rollen mit feinen Rechten aus Vorlagen des Netzwerks: wer eine Gruppe finden, lesen, beitreten oder in ihr posten darf.', status: 'done', issues: [], release: '2026-10-13-release-3-21' },
    { id: 16, title: 'Gruppenmoderation', description: 'Gruppen-Admins können Mitglieder verwalten und moderieren, mit eigenen Rechten statt netzwerkweiter Regeln.', status: 'done', issues: [7702], release: '2026-10-13-release-3-21' },
    { id: 13, title: 'Teilnehmerliste für Videoanrufe', description: 'Eine Liste der Personen im Anruf, mit Moderation: groß anzeigen, Profil öffnen, stummschalten oder die Moderation abgeben.', status: 'done', issues: [], release: '2026-11-27-release-3-22' },
    { id: 14, title: 'Anruf-Chat', description: 'Jeder Videoanruf hat einen eigenen Chat-Raum, unabhängig vom Gruppen-Chat.', status: 'done', issues: [], release: '2026-11-27-release-3-22' },
    { id: 15, title: 'Chat-Entwürfe', description: 'Jeder Chat behält die angefangene, aber noch nicht abgeschickte Nachricht.', status: 'done', issues: [], release: '2026-11-27-release-3-22' },
    { id: 17, title: 'Kachel-Optionen für Videoanrufe', description: 'Jede Kachel im Anruf lässt sich für dich vergrößern, verkleinern oder ausblenden; die eigene oder eine fremde Kamera lässt sich spiegeln.', status: 'done', issues: [11637] },
    { id: 9, title: 'Video-Chat professionalisieren', description: 'Weitere Moderationswerkzeuge und Komfortfunktionen für Videoanrufe, etwa Wortmeldungen, Reaktionen, ein Warteraum und das Sperren eines Anrufs.', status: 'in-progress', issues: [10840] },
    { id: 7, title: 'Beitrags-Sichtbarkeit & Entwürfe', description: 'Beiträge als Entwurf speichern und die Sichtbarkeit einzelner Beiträge steuern.', status: 'in-progress', issues: [2198, 4965], crowdfunding: 'public-content' },
    { id: 3, title: 'Veranstaltungen verbessern', description: 'Erweiterte Veranstaltungsfunktionen wie Teilnehmerlisten, Kalenderintegration und Erinnerungen.', status: 'planned', issues: [] },
    { id: 4, title: 'SSO / LDAP / SAML', description: 'Single Sign-On-Anbindung für Organisationen mit bestehender Benutzerverwaltung.', status: 'planned', issues: [3200] },
    { id: 5, title: 'Push-Benachrichtigungen', description: 'Sofortige Benachrichtigungen auf dem Gerät bei neuen Beiträgen, Kommentaren oder Nachrichten.', status: 'planned', issues: [4327] },
    { id: 6, title: 'Gruppenlöschung', description: 'Gruppen lassen sich vollständig löschen, inklusive aller Inhalte.', status: 'in-progress', issues: [5388] },
    { id: 8, title: 'Vue 2 → Vue 3 Migration', description: 'Migration des Frontends auf Vue 3 für bessere Performance und Zukunftssicherheit.', status: 'in-progress', issues: [6384, 6682, 6683, 6685, 6951, 6684, 6686] },
    { id: 18, title: 'Apprise für erweiterte Benachrichtigungen', description: 'Beiträge und Benachrichtigungen lassen sich über Apprise auch an externe Plattformen wie Telegram oder WhatsApp weiterleiten.', status: 'planned', issues: [6541] },
    { id: 19, title: 'Vernetzung von Ocelot-Netzwerken', description: 'Ocelot-Netzwerke lassen sich über ActivityPub untereinander und mit anderen Plattformen verbinden.', status: 'planned', issues: [6852] },
    { id: 20, title: 'Beitragstypen für Angebot und Nachfrage', description: 'Neue Beitragsarten, um Angebote und Gesuche in einer Gruppe oder im Netzwerk zu veröffentlichen.', status: 'planned', issues: [11740] },
  ]"
/>
<!-- markdownlint-enable MD033 -->

Du möchtest ein Feature unterstützen oder mitentwickeln? [Mach mit!](/de/contribute/)
