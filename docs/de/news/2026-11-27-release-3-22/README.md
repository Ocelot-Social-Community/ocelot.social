---
home: false
article: true
sidebar: false
lang: de-DE
date: 2026-11-27
category:
  - Releases
tag:
  - Releases
  - Dark Mode
  - Video
  - Chat
  - Datenschutz
cover: /blog/ocelot-social-release-v3-22.png
coverAlt: "Ocelot.social Version 3.22 Herding Cats"
title: "Ocelot.social 3.22 „Herding Cats” – Videoanrufe werden erwachsen und der Dark-Mode ist da 🌙"
description: "Mit ocelot.social 3.22 „Herding Cats” bekommen Videoanrufe eine Teilnehmerliste mit Moderation, einen zum Videoanruf gehörenden Chat-Raum und einen Hinweis auf laufende Videoanrufe neben dem Beitrags-Feed und vieles mehr …"
---

<!-- markdownlint-disable no-inline-html first-line-heading -->

Mit *ocelot.social* 3.22 „Herding Cats” machen Videoanrufe einen großen Schritt nach vorne.
Sie bekommen eine Teilnehmerliste mit Moderation und einen zum Videoanruf gehörenden Chat-Raum, der unabhängig vom Gruppen-Chat ist.
Dazu gibt es einen Hinweis auf laufende Videoanrufe neben dem Beitrags-Feed und vieles mehr. 💚

## Videoanrufe

- Der Anruf bekommt deutlich mehr Platz auf dem Bildschirm und kann in den Vollbildmodus wechseln.
- Eine Teilnehmerliste mit Filter zeigt, wer im Anruf ist – und dort wird der Anruf auch moderiert.
- Jeder Anruf hat seinen eigenen Chat, den nur die Teilnehmer des Anrufs teilen und der sich herunterladen lässt.
- Laufende Anrufe werden neben dem Beitrags-Feed angezeigt. So siehst du auf einen Blick, wo gerade was läuft.
- Du wählst selbst, in welcher Videoqualität ein Anruf sendet und empfängt.
- Kommt dein Computer nicht mehr hinterher, treten die Kameras zurück, um den Ton nicht zu beeinträchtigen. Du kannst es rückgängig machen.
- Der Ton einer Bildschirmfreigabe kann jetzt auch der Ton mit übermittelt werden.
- Beim Ausfall der Tonübertragung eines Teilnehmers versucht das System automatisch den Ton wiederherzustellen.

## Chat

- Jeder Chat behält die Nachricht, die du angefangen, aber noch nicht abgeschickt hast.
- Das gilt auch für Bilder, die versandt werden sollen.
- Ein Knopf bringt dich zur ältesten ungelesenen Nachricht.
- Eine Nachricht im Gruppenchat erreicht jetzt jedes Mitglied live.

## Schreiben

- Die Tastenkombination `Strg + K` (`Cmd + K` auf dem Mac) öffnet die Link-Eingabe – am markierten Text oder, wenn nichts markiert ist, an der Schreibmarke.
- Die Werkzeugleiste des Editors bleibt beim Schreiben langer Texte sichtbar.
- Unfertige Erwähnungen und Hashtags werden markiert.

## Benachrichtigungen

Bei einem neuen Beitrag oder Kommentar wirst du nur noch einmal benachrichtigt statt für jeden Grund einzeln.

## Dark-Mode

Das ganze Netzwerk gibt es jetzt auch in einem dunklen Design, dem sogenannten „Dark-Mode”.
Mehr dazu in diesem [Beitrag](/de/news/2026-12-01-dark-mode/).

## Rechte und Rollen

- Eine Rolle mit `role.manage` kann jetzt jede Rolle außer dem Inhaber frei gestalten.
- Die festen Rollen des Netzwerks werden übersetzt angezeigt.
- Bei ungespeicherten Änderungen auf der Rollen-Seite erhältst du beim Verlassen eine Warnung.
- Beim Verwalten der Rechte einer Gruppe warnt dich das System, falls du dein Verwaltungsrecht dadurch verlieren würdest oder du anderen dieses Recht zuteilst.

## Datenschutz: Geschlossene Gruppen und Blockierungen

- Eine Sicherheitslücke, die es ermöglichte, über Umwege auf die Inhalte einer geschlossenen oder versteckten Gruppe zuzugreifen, wurde geschlossen.
- Das Blockieren eines Nutzers verhindert jetzt auch das Kommentieren und den Direktchat auf dem Server, nicht nur im Browser.
- Live-Aktualisierungen prüfen deine Rechte nach 30 Sekunden erneut und sofort, wenn sie sich ändern – ein entzogenes Recht liefert also keine Live-Aktualisierungen mehr.

## Fehlerkorrekturen

- In einem Netzwerk ohne Kategorien können Gruppen wieder gespeichert werden.
- Avatare zeigen ihre Initialen gut lesbar, solange ihr Bild noch am Laden ist.
- Tooltips zeigen ihren Inhalt als Text statt als HTML-Code (schließt eine Sicherheitslücke).
- Kleinere Korrekturen an Abständen in Formularen, Feldbeschriftungen und allem, was unter der Kopfzeile haftet.

## Unter der Haube

- Die Tests des Servers laufen jetzt auf Redis, und ein neuer Test lässt zwei Server gegen ein Redis laufen. Er hat drei Fehler gefunden, alle behoben: Ein Redis-Ausfall beendete den Server, Zahlen kamen verstümmelt durch Redis, und zwei gleichzeitig startende Server konnten kollidieren.
- Eine Server-Instanz, die eine Änderung an den Richtlinien oder Rollen des Netzwerks verpasst hat, holt sie innerhalb einer Minute nach.
- Kommentare und Gruppenabfragen fragen die Datenbank seltener.
- Der Server prüft jetzt, was bisher nur die Formulare geprüft haben: Kategorien, Nutzer-Slugs, Länge von Gruppennamen. Die Grenzen für Beitragstitel lassen sich pro Netzwerk festlegen.
- TypeScript 6 im Backend und auf der Wartungsseite.

## Für Entwickler

- Die ActivityPub-Felder `User.actorId`, `User.publicKey`, `Post.activityId`, `Post.objectId` und `Comment.activityId` sind abgekündigt; die Proxies `/.well-known/webfinger` und `/activitypub` der Webapp sind entfernt
- Mutationen lehnen unbekannte Kategorien, ungültige Nutzer-Slugs und Gruppennamen außerhalb der Längengrenzen des Brandings ab
- Migrationen laufen beim Start automatisch: Doppelte Benachrichtigungen werden auf eine pro Beitrag bzw. Kommentar und Empfänger reduziert, und die Rolle `admin` jeder Gruppe und jeder Gruppenrollen-Vorlage erhält das neue Recht `group.videoCall.moderate`
- neue Richtlinie `videoCallDtx`, Standard `false`
- `packages/ui` 0.0.9 (OsDrawer, Bestätigungsdialog, Modalgrößen), `packages/branding` 0.2.5

## Für Netzwerkbetreiber

Zwei Änderungen halten ein Deployment auf, wenn du sie übersiehst:

- **`PRODUCTION_DB_CLEAN_ALLOW` heißt jetzt `DB_WIPE_ALLOWED`.** Zurücksetzen und Seeden der Datenbank löschen nur dort, wo `DB_WIPE_ALLOWED="true"` gesetzt ist; `NODE_ENV` entscheidet nicht mehr. Ein Staging, das neu seedet, benennt die Variable um, Produktion lässt sie einfach weg.
- **Branding-Repositories ziehen von `branding/` nach `brandings/<name>/` um** (plus `overlays/` für Code und Daten). Ein Repository im alten Aufbau baut nicht mehr. Ein Repository kann jetzt mehrere Brands enthalten; bei mehr als einem setze `OCELOT_ACTIVE_BRANDING`.

Außerdem gut zu wissen:

- Der Dark Mode ist pro Brand freiwillig: `theme.colorScheme: 'light dark'`. Ein Brand kann außerdem den Kartenstil für jedes Design festlegen.
- Die Webapp läuft jetzt mit zwei Replicas und einem PodDisruptionBudget, sodass ein Node-Drain keinen kurzen Ausfall mehr verursacht – bei doppeltem Speicherbedarf der Webapp. `webapp.replicas: 1` behält das alte Verhalten; ein Cluster mit nur einem Node setzt `webapp.podDisruptionBudget: false`.

Alle Schritte stehen in [`deployment/TODO-next-update.md`](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/master/deployment/TODO-next-update.md).

## Vollständiges Änderungsprotokoll

Alle Details findest du im [Changelog](https://github.com/Ocelot-Social-Community/Ocelot-Social/blob/master/CHANGELOG.md) sowie in den Release-Notes zu [3.22.0](https://github.com/Ocelot-Social-Community/Ocelot-Social/releases/tag/3.22.0).

## Was kommt als Nächstes?

Die aktuell geplanten Schritte findest du wie immer auf unserer [Roadmap](/de/roadmap/).

## Fördern und Unterstützen

Open Source lebt von dir und der Gemeinschaft. Sollte dir *ocelot.social* gefallen, freuen wir uns weiterhin über jede Unterstützung:

- [Spenden](/de/donate/)
- [Mitmachen](/de/contribute/)
- [Eigenes Netzwerk betreiben](/de/get-started/)
