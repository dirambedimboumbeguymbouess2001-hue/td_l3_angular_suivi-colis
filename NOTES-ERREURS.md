# Erreurs de type provoquées (exercice 1.7)

## Erreur 1
- Code : `const poids: number = 'dix';`
- Message : Type 'string' is not assignable to type 'number'
- Signification : J'ai mis du texte dans une variable qui doit contenir un nombre.
- Correction :`const poids: number = 10;`

## Erreur 2
- Code : `statut: 'livré'`
- Message : Type '"livré"' is not assignable to type '"en_attente" | "en_transit" | "livre" | "perdu"'. Did you mean '"livre"'
- Signification : 'livré' n'est pas dans la liste des quatre statuts autorisés
- Correction : statut: 'livre' (sans accent, une des quatre valeurs permises)

## Erreur 3
- Code : `colis.expediteur.nom`
- Message :  'colis.expediteur' is possibly 'undefined'
- Signification : expediteur est facultatif, il peut être absent, donc on ne peut pas lire .nom sans vérifier.
- Correction : colis.expediteur?.nom ?? 'Inconnu'