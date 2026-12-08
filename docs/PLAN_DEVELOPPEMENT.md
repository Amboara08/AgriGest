# Plan de développement AgriGest

## Décisions validées
- Domaine : maraîchage diversifié (tomate, carotte, salade, chou, etc.).
- Architecture : API Laravel + interface React.
- SaaS multi-exploitations.
- Création des exploitations réservée à l'administrateur de la plateforme.
- Stock central avec plusieurs magasins par exploitation.
- Monnaie : Ariary (Ar).
- Langue : français.

## Étapes de réalisation
1. Installer et lancer le backend Laravel et le frontend React.
2. Configurer MySQL et vérifier la communication React ↔ API.
3. Concevoir et créer le schéma relationnel.
4. Créer les modèles Eloquent et leurs relations.
5. Authentification, rôles et autorisations.
6. Isolation stricte des données entre exploitations.
7. Gestion des parcelles, cultures et campagnes.
8. Gestion des intrants, magasins et mouvements de stock.
9. Module traitements phytosanitaires et délai avant récolte.
10. Récoltes, dépenses, recettes et tableau de bord.
11. API REST, recherche, filtres et pagination.
12. Événements, listeners, notifications, jobs et cache.
13. Tests automatisés, seeders, documentation et rapport.

## Règles métier à ne pas oublier
- Une donnée métier doit être rattachée à une exploitation.
- Un utilisateur ne doit jamais accéder aux données d'une autre exploitation.
- Les mouvements de stock doivent être traçables.
- Une consommation de stock doit être atomique (transaction + verrouillage si nécessaire).
- Un transfert entre magasins crée une sortie et une entrée liées.
- Le délai avant récolte doit être enregistré sur le traitement lui-même, pour conserver l'historique même si la fiche de l'intrant change.
- La récolte doit être bloquée tant que le délai d'attente n'est pas écoulé.
