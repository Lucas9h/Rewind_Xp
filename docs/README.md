# Rewind XP — Reprendre le projet

**État de la V1 au 1er décembre 2026**

Rewind XP est une expérience pédagogique sur la culture graphique des années
2000. Le visiteur explore les recherches du groupe à travers des interfaces
inspirées de logiciels d'époque. Les règles de travail sont dans
[AGENTS.md](../AGENTS.md).

## Lancer le projet

Depuis la racine du dépôt, lancer `node v1/serve.mjs` et ouvrir
`http://127.0.0.1:4174/`. Node.js suffit. Arrêter avec Ctrl+C.
Lancer les tests avec `node --test v1/desktop/windows.test.mjs`.

Le prototype de référence se lance séparément avec `node serve-legacy.mjs`
sur `http://127.0.0.1:4173/`. Les corrections courantes concernent la V1.

## Ce qui fonctionne dans la V1

- Démarrage animé, connexion par nom ou en invité, bureau et console d'arrêt.
  Les commandes du bureau distinguent fermeture de session, arrêt et redémarrage.
- Bureau avec fond Bliss, menu Démarrer, barre des tâches, horloge, fenêtres et
  accessoires. L'Explorateur navigue dans la même fenêtre avec Précédente et
  Suivante.
- Effet CRT permanent sur les quatre écrans. Le réglage d'intensité est
  disponible dans la zone de notification et conservé localement.

| Depuis | Application | État de la V1 |
| --- | --- | --- |
| Bureau → IE7 | Wikipédia, article « Années 2000 » | Validée |
| Accueil IE7 | DaFont, catalogue, texte d’essai, fiches et téléchargement VT323 | Validée |
| Bureau | Google Earth, globe interactif, cinq lieux et fiches agrandissables | Validée |
| Accueil IE7 | eBay, dix objets documentés dont quatre issus des recherches du groupe, avec filtres et galeries | V1 validée, contenu mis à jour |
| Bureau | Windows Media Player, lecteur de fichiers locaux et six fiches | Validée |
| Accueil IE7 | DeviantArt, six études, favoris et commentaires de session | Intégrée, à valider |
| Bureau | Photoshop CS2, cinq documents à calques, aperçu, notes et export JPEG avec publication locale dans DeviantArt | Intégrée, à valider |

La validation indique un arbitrage du responsable. Les contrôles et les
vérifications navigateur encore à faire figurent dans la roadmap.

## Où intervenir

| Emplacement | Responsabilité |
| --- | --- |
| [v1/session.mjs](../v1/session.mjs) | Transitions de session et échanges avec le bureau chargé dans une iframe. |
| [v1/design-system.css](../v1/design-system.css) | Typographie, couleurs de texte et focus partagés entre la page et le bureau. |
| [v1/desktop/desktop.js](../v1/desktop/desktop.js) | Registre des applications, menus, raccourcis et accessoires. |
| [v1/desktop/windows.mjs](../v1/desktop/windows.mjs) | Fenêtres, focus, barre des tâches et libération des ressources à la fermeture. |
| [v1/desktop/apps/](../v1/desktop/apps/) | Modules IE7 et ses sites, Google Earth, Windows Media Player et Photoshop CS2. |
| [public/assets/](../public/assets/) | Icônes du kit, logo Windows XP, fond Bliss et police VT323 avec sa licence. Les URLs consommées par la V1 sont définies dans [son serveur local](../v1/serve.mjs). |

Pour la reprise, ouvrir DeviantArt et Photoshop depuis leurs entrées
habituelles. Dans DeviantArt, publier un commentaire, fermer puis rouvrir
IE7 et vérifier qu’il disparaît à la fermeture de session. Dans Photoshop,
déplacer et masquer des calques, changer de document puis exporter un JPEG.
Terminer la revue des contenus avec les recherches, visuels et crédits
fournis par les groupes. Pour Windows Media Player, essayer un fichier
audio et un fichier vidéo réels dans le navigateur.

Conserver `mount(win, signal)` pour brancher les applications et libérer
leurs ressources à la fermeture. Le prototype historique reste la
référence du parcours guidé. Le rôle de Pix et les passerelles dans la V1
restent à arbitrer avec le groupe.

## Références et décisions

- [Captures historiques par application](references/README.md)
- [Audit comparatif des applications et chantiers proposés](08-audit-comparatif-applications.md)

- [Briefs officiels](briefs-officiels/) et [vision du projet](01-vision-du-projet.md)
- [Spécifications des applications](02-applications.md) et [journal des décisions](03-decisions-et-evolutions.md)
- [Roadmap et état testé](04-etat-et-roadmap.md) et [cadrage narratif](05-narration-transitions-et-mascotte.md)
- [Référence de non-régression Legacy](06-reference-non-regression.md) et [audit visuel V1](07-audit-visuel-v1.md)
