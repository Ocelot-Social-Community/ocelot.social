---
home: false
article: false
lang: fr-FR
title: "Groupes"
description: "Comment trouver, rejoindre et créer des groupes sur un réseau ocelot.social."
---

## Rechercher un groupe
Ces options sont à ta disposition :
* Saisis un terme de recherche dans le champ de recherche et clique sur le résultat correspondant. Pour rechercher spécifiquement des groupes uniquement, saisis le signe `&` en préfixe.
* Recherche sur la [carte](/fr/wiki/map/).
* Dans la barre supérieure, clique sur ta photo de profil puis sur `Groupes`. Selon la configuration de ton réseau, il peut y avoir un élément de menu `Groupes` ou une icône de groupe dans la barre supérieure.

## Rejoindre un groupe
Sur la page du groupe, sélectionne `Rejoindre`.
Selon le type de groupe et les paramètres du groupe (voir plus bas), tu peux :
* rejoindre le groupe directement
* rejoindre le groupe seulement après que ton adhésion a été activée par le propriétaire du groupe
* rejoindre uniquement sur invitation du propriétaire du groupe

## Notifications
En tant que membre d’un groupe, tu seras [notifié](/fr/wiki/notifications/) des nouvelles publications dans ton groupe.

## Mettre un groupe en sourdine
Si tu ne souhaites plus être notifié des nouvelles publications dans ton groupe, tu peux mettre le groupe en sourdine via le menu (⋮). Réactive le son du groupe pour recevoir à nouveau des notifications.

## Créer une publication ou un commentaire
Pour écrire une publication, clique sur le signe plus sur la page du groupe. Pour commenter une publication dans un groupe, tu dois être membre de ce groupe. Pour tout le reste, consulte [Publications et commentaires](/fr/wiki/user-guide/#publications-et-commentaires).

## Quitter un groupe
* Sur la page du groupe, clique sur `Je suis membre`.
* Clique sur `Quitter`.

## Visibilité des groupes
### Public
* peut être trouvé par la recherche
* les publications sont visibles par tous les utilisateurs du réseau et sont également affichées sur la page d’aperçu générale des publications
* la liste des membres est visible par tous les utilisateurs du réseau
* seuls les membres du groupe peuvent publier des publications dans un groupe et commenter les publications d’un groupe
* les utilisateurs peuvent rejoindre et quitter le groupe (une activation par le propriétaire du groupe peut être nécessaire)

### Fermé
* peut être trouvé par la recherche
* le contenu n’est visible que par les membres du groupe
* les publications ne sont visibles que par les membres du groupe et sont également affichées sur la page d’aperçu générale des publications
* la liste des membres n’est visible que par les membres du groupe
* les utilisateurs peuvent être invités ou rejoindre le groupe après activation par le propriétaire

### Secret
* ne peut pas être trouvé par la recherche ni dans la liste des groupes, sauf si l’utilisateur en est membre
* les publications ne sont visibles que par les membres du groupe et sont également affichées sur la page d’aperçu générale des publications
* la liste des membres n’est visible que par les membres du groupe
* l’adhésion se fait uniquement sur invitation du propriétaire du groupe

## Pour le propriétaire du groupe
### Créer un groupe
En créant un groupe, tu en deviens le propriétaire.
1. Clique sur ta photo de profil dans la barre de titre et sélectionne `Groupes`.
2. Clique sur le bouton `+`.
3. Saisis le nom du groupe.
4. Sélectionne la visibilité du groupe. Les propriétés des types sont expliquées plus haut.
5. Facultatif : saisis la destination du groupe.
6. Saisis une description du groupe. Des explications sur l’éditeur de texte se trouvent ici.
7. Sélectionne le rayon d’action du groupe.
8. Facultatif : saisis le lieu du groupe. Il sera également affiché sur la [carte](/fr/wiki/map/).
9. Sélectionne les thèmes du groupe.
10. Clique sur `Créer un nouveau groupe`.

## Modifier un groupe
1. Clique sur ta photo de profil dans la barre de titre et sélectionne l’élément de menu `Groupes`.
2. Clique sur les trois points à côté du groupe et sélectionne `Paramètres`.
3. Modifie les paramètres.
4. Clique sur `Enregistrer les modifications`.

## Supprimer un groupe
Cette fonctionnalité reste à développer. [#5388](https://github.com/Ocelot-Social-Community/Ocelot-Social/issues/5388)

## Ajouter un membre
1. Clique sur `Membres` dans les paramètres du groupe.
2. À `Ajouter un utilisateur`, saisis le nom d’utilisateur unique (@nomdutilisateur) et clique sur la loupe.

## Modifier le rôle d’un utilisateur
1. Clique sur `Membres` dans les paramètres du groupe.
2. Sélectionne un autre rôle d’utilisateur :

### Membre en attente
* a été invité dans le groupe
* devient un membre simple après son approbation

### Membre simple
* peut publier et commenter

#### Administrateur
Actuellement, ce rôle est identique à celui de membre simple. À l’avenir, les administrateurs devraient par exemple pouvoir inviter des membres et activer les membres en attente. [#5386](https://github.com/Ocelot-Social-Community/Ocelot-Social/issues/5386)

### Propriétaire
* peut modifier les paramètres du groupe
* peut supprimer le groupe – reste à développer [#5388](https://github.com/Ocelot-Social-Community/Ocelot-Social/issues/5388)
* peut inviter des membres
* peut modifier le rôle des membres (exceptions : son propre rôle et le rôle des propriétaires)
* peut retirer des membres

## Retirer un membre
1. Clique sur `Membres` dans les paramètres du groupe.
2. À côté du membre, clique sur `Retirer`.
