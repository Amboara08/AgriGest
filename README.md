# AgriGest

Plateforme SaaS de gestion d'exploitations maraîchères.

## Structure
- `backend/` : API Laravel 13 + Sanctum
- `frontend/` : React + Vite

## Prérequis
- PHP 8.3+
- Composer
- MySQL 8+
- Node.js 20+
- npm

## Démarrage rapide

### 1. Backend
Dans un terminal :

```bash
cd backend
composer install
copy .env.example .env
php artisan key:generate
```

Configure ensuite les paramètres MySQL dans `backend/.env`, puis :

```bash
php artisan migrate
php artisan serve
```

L'API sera disponible sur `http://127.0.0.1:8000/api`.

### 2. Frontend
Dans un deuxième terminal :

```bash
cd frontend
npm install
npm run dev
```

Ouvre l'adresse affichée par Vite (généralement `http://localhost:5173`).

## Important
Ce ZIP est le socle initial du projet, pas une application métier terminée.
Les migrations métier, les modèles, les règles d'isolation SaaS, les stocks, les traitements phytosanitaires, les tests et les écrans seront construits et vérifiés étape par étape.
Ne mets jamais de vrais mots de passe ou clés API dans Git.
