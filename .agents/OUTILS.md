# Sélection des outils Rewind XP — 17 décembre 2026

Skills locaux : explain-interface, build-design, better-accessibility,
rewind-experience et rewind-browser-check. Les trois premiers proviennent de
[jakubkrehel/skills](https://github.com/jakubkrehel/skills), sous licence MIT,
et sont adaptés au périmètre Rewind XP. Les deux derniers sont propres au projet.

La configuration locale écarte design-taste-frontend et image-to-code : leurs
prescriptions de mise en page contemporaine et de génération préalable ne
conviennent pas à la reproduction des références historiques. Aucun skill
personnel n'est supprimé. Redémarrer Codex après modification de la configuration ;
la prise en compte dépend du chargement de la configuration de projet approuvé.

Conserver Figma/FigJam pour design et parcours, UI/UX Pro Max et Unslop pour
les audits ciblés, les outils navigateur pour les essais et ImageGen pour les créations originales
autorisées. Les skills de marque Enless, Apple et les autres métiers restent
disponibles personnellement mais ne guident pas l'interface XP.

Aucun plugin ajouté ou désinstallé. Figma et le navigateur couvrent les besoins
immédiats ; GitKraken et GitHub sont exposés dans la session pour Git et le suivi
du dépôt. Notion n'est plus exposé au dernier inventaire de cette session ; ne
pas présumer sa disponibilité. Ne pas ajouter MagicPath, Mobbin ou Product Design sans besoin complémentaire
identifié. Les tests Playwright persistants restent un chantier distinct ;
aucune dépendance applicative n'est installée par cette sélection.

Les skills locaux complètent AGENTS.md sans remplacer les décisions du groupe.

Le skill explain-interface conserve son invocation explicite via
`agents/openai.yaml` : le demander par `$explain-interface`. Les quatre autres
peuvent être sélectionnés automatiquement. Le retrait des deux skills dans
la configuration est configuré mais son effet n'est pas encore confirmé :
ils apparaissent toujours dans le catalogue de la session en cours.
