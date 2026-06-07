# Boutique Hélix Roleplay - Installation

## Fichiers ajoutés
- `boutique.html` : page boutique complète
- `assets/shop.js` : panier, total, copie du récapitulatif
- `assets/style.css` : styles boutique ajoutés en bas du fichier

## Modifier les produits
Dans `boutique.html`, cherche les boutons comme :

```html
<button class="btn add-to-cart" data-name="VIP" data-price="4.99">Ajouter au panier</button>
```

- `data-name` = nom du produit
- `data-price` = prix en euros, avec un point, pas une virgule

## Modifier les liens de paiement
Dans `boutique.html`, cherche la zone "Liens de paiement à remplacer" puis remplace les liens PayPal / Stripe / Tebex par tes vrais liens.

Exemple :
```html
<a class="btn" href="TON_LIEN_PAYPAL" target="_blank">Payer avec PayPal</a>
```

## Fonctionnement actuel
Cette boutique est une version statique :
- le joueur ajoute les produits au panier ;
- il copie le récapitulatif ;
- il paie via ton lien ;
- il ouvre un ticket Discord avec son SteamID.

Pour une vraie boutique automatique avec livraison en jeu, il faut passer par Tebex ou créer un backend + intégration serveur GMod.
