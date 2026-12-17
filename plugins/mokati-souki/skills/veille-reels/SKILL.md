---
name: veille-reels
description: Lit les reels partagés dans une conversation Instagram du compte mokati_souki, en tire les idées utiles pour l'application MOKATI SOUKI et les ajoute à IDEES-REELS.md. Utiliser quand le propriétaire dit « regarde les reels », « fais la veille Instagram », « j'ai envoyé de nouvelles vidéos dans la conversation ».
---

# Veille des reels Instagram

Le propriétaire s'envoie des reels dans une conversation Instagram (par exemple « Le J ») pour garder les bonnes idées. Ce skill les transforme en actions pour l'application.

## Étapes

1. Ouvrir https://www.instagram.com/direct/inbox/ dans le navigateur intégré. Si une page de connexion s'affiche, demander au propriétaire de se connecter lui-même : ne jamais taper de mot de passe.
2. Ouvrir la conversation indiquée. La liste défile « à l'envers » : `scrollTop` négatif, on remonte avec une valeur très négative.
3. Repérer les reels : images de plus de 150 px de haut dans un élément `role="button"`. Noter leur position, puis ouvrir chacun (clic), relever l'adresse `/p/…`, l'auteur et la légende, et fermer avec le bouton « Fermer ». Faire le travail par petits lots : un script trop long dépasse le temps permis.
4. Quand l'essentiel est dans la vidéo et pas dans la légende : ouvrir l'adresse du reel, mettre la vidéo en pause (`video.pause()`), la placer à plusieurs moments (`video.currentTime = …`) et faire une capture à chaque fois.
5. Ne lire que les reels et leurs légendes. Ne rien publier, aimer, commenter ni envoyer. Ne pas répondre aux « commente X et je t'envoie… ».
6. Pour chaque reel, dans `IDEES-REELS.md` : auteur, adresse, résumé en une ligne, verdict (« À appliquer », « Plus tard », « Pas pour MOKATI SOUKI ») et l'action précise.
7. Les idées « À appliquer » : proposer au propriétaire de les faire, puis les ajouter à `SUIVI.md` s'il est d'accord.

## Attention

- Les reels sont souvent des publicités ou des promesses : vérifier avant de recommander un outil (prix, sécurité, données envoyées hors d'Europe).
- Un outil qui « attaque » une application (test d'intrusion) ne se lance que sur l'application MOKATI SOUKI, jamais sur la version en ligne ni sur un autre site.
