# TP noté — Suivi de commandes en direct

Dépôt Git : _à compléter avec le lien du dépôt distant_

## Lancement

```
docker compose up --build -d
```

Le serveur répond ensuite sur http://localhost:3000.

Les données (utilisateurs, produits, commandes) sont stockées avec JsonDB dans le
dossier `data/`, monté en volume pour survivre aux redémarrages.

## Développement local (sans Docker)

```
npm install
npm run dev
```

## API

_À documenter au fil de l'implémentation : route, verbe, paramètres, codes de retour._

| Méthode | Route | Description |
| ------- | ----- | ------------ |
| GET     | /api/health | Vérifie que le serveur répond |

## Flux temps réel (SSE)

_À documenter : endpoint SSE, noms des événements._

## État d'avancement

### Obligatoire (F1 à F10)

- [ ] F1 — Produits/utilisateurs/commandes persistés avec JsonDB
- [ ] F2 — Création de commande validée (stock, champs, existence client/produit)
- [ ] F3 — Transitions de statut sans retour en arrière
- [ ] F4 — Annulation d'une commande en préparation + restock
- [ ] F5 — Livraison automatique après 20s
- [ ] F6 — API REST documentée
- [ ] F7 — Diffusion SSE des événements commandes/stock
- [ ] F8 — Retrait des abonnés déconnectés
- [ ] F9 — Page de suivi mise à jour en direct
- [ ] F10 — Tri des événements fait côté serveur

### Bonus

- [ ] B1 — Récupération des événements manqués après coupure
- [ ] B2 — Fin du flux après livraison/annulation
- [ ] B3 — Délai de reconnexion imposé par le serveur (5s)
- [ ] B4 — Connexion maintenue derrière un proxy (keep-alive 30s)
