# Jarvis Expérience : rapport du 16/12/2026

Site testé : version construite (`dist/`), servie en local, en 1440 px et 390 px, dans les 5 langues (fr, pt, en, es, de).
Captures : `/home/claude/jarvis-shots/ux/` (pages complètes découpées dans `parts/`).

## 1. Note

**7/10.** Le site est solide (aucun lien mort, 5 langues complètes, bonne accessibilité au clavier). Le parcours vers le devis perd encore des entreprises aux mauvais endroits : après l'envoi du formulaire, sur le comparatif en mobile et sur la page devis.

## 2. Ce qui marche

- **Aucun lien cassé** sur les 50 pages : menus, pied de page, sélecteur de langue, ancres et hreflang. Le sitemap (49 adresses) et toutes les cibles de `_redirects` existent. Les 5 langues ont exactement la même structure : mêmes sections, mêmes titres, mêmes liens. Aucune phrase française n'est restée dans les pages étrangères (sauf un texte alternatif, point 13).
- **Bonne base d'accessibilité.** Le lien « Aller au contenu » est présent, le contour de focus doré est visible partout, et une seule H1 par page. Le contenu reste visible sans JavaScript. Le réglage « réduire les animations » est respecté : la bande des langues et les halos s'arrêtent. Aucune page ne déborde en largeur sur mobile.
- **Le chemin vers le devis est court.** « Demander un devis » est présent dans l'en-tête sur ordinateur, dans le menu mobile et dans le bandeau de fin de page. Le formulaire est court (3 champs obligatoires) et l'encadré « La suite » (Marta répond sous 48 h, proposition, essai 30 jours) rassure bien.

## 3. Problèmes, du plus risqué au moins risqué pour une entreprise cliente

### Risque fort

**1. Après l'envoi du devis, le visiteur arrive sur une page Netlify en anglais (toutes langues, devis et candidature)**
- Ce qui ne va pas : le formulaire n'a pas d'attribut `action`. Après l'envoi, Netlify affiche sa page par défaut : « Thank you! Your form submission has been received », en anglais, sans logo BestCall ni suite.
- Pourquoi ça compte : c'est le moment où l'entreprise vient de faire confiance. Une page froide en anglais fait douter que la demande soit bien arrivée chez Marta.
- Correction (touche `QuoteForm.astro`, donc à valider par toi) : créer une page de remerciement par langue, par exemple `/merci/`, `/pt/obrigado/`, `/en/thank-you/`, `/es/gracias/` et `/de/danke/`. Elle reprend la charte, avec la photo de Marta, « Merci, Marta vous répond sous 48 h », un rappel de l'essai de 30 jours et un lien vers les services. Ajouter ensuite `action="/merci/"` (selon la langue) aux formulaires `devis` et `candidature`. Pour les candidats, prévoir une variante « Merci, nous lisons chaque candidature ». À reprendre aussi lors de la migration vers FormSubmit (qui a sa propre page par défaut).

**2. Sur mobile, le comparatif « interne ou externalisé » cache la colonne BestCall (5 langues)**
- Page : `/bestcall-vs-centre-dappel-traditionnel/` et ses équivalents (capture `mobile_comparatif_tableau.png`).
- Ce qui ne va pas : le tableau fait 741 px de large dans un écran de 390 px. On voit seulement « Critère » et « Équipe interne ». La colonne BestCall est hors de l'écran, et rien n'indique qu'il faut faire glisser. Même chose pour le tableau de l'article `/blog/cout-centre-appel-externalise/`.
- Pourquoi ça compte : le dirigeant de PME qui compare sur son téléphone voit les défauts de l'équipe interne, mais jamais la réponse BestCall.
- Correction : sous 700 px, transformer chaque ligne en petite carte : le critère en titre, puis « Équipe interne : … » et « BestCall : … », avec la ligne BestCall sur fond `#fbf3df`. Plus simple : figer la première colonne (`position: sticky; left: 0`) et ajouter sous le titre une note en Caveat, « Faites glisser pour voir BestCall ».

**3. La page devis montre une photo de cubes en bois sur fond bleu, et le formulaire ne demande pas ce qu'il annonce**
- Page : `/demander-un-devis/` et ses équivalents (capture `demander-un-devis_d_full_0.png`).
- Ce qui ne va pas : (a) l'image `hero-devis.jpg` est une photo de banque d'images froide, hors charte (bleu vif). C'est le seul endroit du parcours sans visage humain. (b) Le texte dit « Quelques informations suffisent : vos volumes, vos langues et vos horaires », mais aucun champ ne les demande : tout passe par le texte libre.
- Pourquoi ça compte : c'est la page où l'on décide. Un visage (Marta, qui répond elle-même) rassure plus qu'un objet. Des champs guidés évitent une page blanche et donnent à Marta de quoi répondre vite.
- Correction : (a) remplacer l'image par `marta.jpg` (déjà sur le site), avec la légende en Caveat « Marta vous répond sous 48 h ». (b) Proposition (`QuoteForm.astro`, accord requis) : ajouter deux champs facultatifs, « Langues souhaitées » (7 cases à cocher) et « Type de besoin » (service client, appels sortants et rendez-vous, recouvrement amiable, fidélisation). Sinon, a minima, changer la phrase en « Dites-nous vos volumes, vos langues et vos horaires » et l'utiliser comme texte d'exemple du champ « Votre projet ».

### Risque moyen

**4. Le premier écran de l'accueil ne dit pas en clair ce que fait BestCall**
- Ce qui ne va pas : le titre visible est « Votre voix, portée par BestCall. Des conseillers dédiés, dans 7 langues ». La phrase « BestCall, centre d'appel francophone au Portugal » existe, mais elle est masquée (lue seulement par Google et les lecteurs d'écran). Un responsable service client comprend « conseillers », mais pas tout de suite « service client externalisé pour entreprises ».
- Correction : afficher cette phrase (déjà dans `fr.ts`, `h1Seo`) en petit titre Caveat doré au-dessus du H1, dans les 5 langues. Aucun texte nouveau à inventer.

**5. Les preuves sont difficiles à trouver pour la PME qui compare**
- Ce qui ne va pas : sur ordinateur, « Pourquoi nous » et « Notre méthode » ne sont pas dans le menu (seulement dans le pied de page et le menu mobile). Sur l'accueil, le bloc « Propulsés par Graam » arrive avant le bloc « Nos services ». Le brief d'Anne-Fleur demande de ne pas mettre un outil tiers au centre.
- Correction : (a) dans le menu ordinateur, remplacer « Ressources » par « Pourquoi BestCall » (Ressources reste dans le pied de page) ou l'ajouter juste avant « Recrutement ». (b) Sur l'accueil, placer « Ce que nous faisons, nous le faisons bien » avant le bloc Graam, ou réduire le bloc Graam à une ligne avec le logo.

**6. Aucun numéro de téléphone visible pour un centre d'appel**
- Ce qui ne va pas : le seul numéro (+33 6…) est dans les mentions légales. Le devis passe uniquement par formulaire ou e-mail.
- Pourquoi ça compte : certains acheteurs veulent entendre une voix avant d'écrire. Pour un métier de la voix, c'est aussi une preuve.
- Correction : **question pour Nermine et Marta**. Peut-on afficher ce numéro, ou un autre, dans l'encadré « La suite » de la page devis et dans le pied de page ? Rien à faire sans accord.

**7. Le lien de consentement des formulaires porte un faux nom**
- Ce qui ne va pas : le texte renvoie aux « Conditions Générales d'Utilisation », mais le lien mène aux mentions légales, et il n'existe pas de CGU. Les mentions légales ne citent pas non plus les champs « société » et « projet » du formulaire de devis.
- Correction : renommer le lien « nos mentions légales (rubrique Données personnelles) » et le faire pointer vers une ancre `#donnees`. Pour compléter la liste des données collectées, il faut l'accord de Marta (mentions légales).

**8. La page Recrutement donne une impression d'abandon au candidat**
- Ce qui ne va pas : l'offre est « Publiée le 13 octobre 2025 » (il y a 14 mois). Elle s'intitule « Opérateur/opératrice de centre d'appels », un mot à éviter, et elle passe au tutoiement (« Si tu as un profil… ») alors que le reste du site vouvoie. Il n'y a aucun bouton « Postuler » dans le premier écran (l'offre commence vers 1 100 px), et le bouton de l'en-tête reste « Demander un devis ».
- Correction : ajouter dans le premier écran un bouton pilule « Voir l'offre et postuler » qui mène à `#postuler`. Mettre à jour la date ou la retirer. Renommer l'offre « Conseiller / conseillère clientèle (appels entrants et sortants) » et passer le texte au vouvoiement, dans les 5 langues. Les conditions (prestation de services, matériel prêté) sont à garder telles quelles.

**9. Pied de page mobile : le logo chevauche l'adresse**
- Ce qui ne va pas : en 390 px, la baseline du logo (« Votre voix, notre force ») passe sous « Unipessoal, Lda. Portugal / contacto@… » (capture `mobile_footer.png`). Il manque aussi « BestCall » devant « Unipessoal, Lda. ».
- Correction : sous 600 px, empiler le logo puis l'adresse (`.m-footer-brand { flex-direction: column; align-items: flex-start; gap: 12px }`) et écrire « BestCall Unipessoal, Lda. · Portugal ».

### Risque faible

**10. Petites zones à toucher et un contraste trop faible**
- Les liens du pied de page font 21 px de haut (minimum conseillé : 32 à 44 px sur mobile). Ajouter `padding: 8px 0` aux liens de `.m-footer-links`.
- La tuile « + Votre logo » a un contraste de 2,6 pour 1, et 4,5 pour 1 est demandé (couleur `rgb(167,156,134)` sur crème). Passer le texte en `#7d5c0b`.

**11. Poids des images (aucune image de plus de 300 Ko)**
- L'accueil pèse environ 870 Ko, dont 643 Ko d'images, ce qui reste correct. Les photos sont envoyées en JPG pleine taille (par exemple `equipe-bestcall.jpg` : 1 224 px affichés en 425 px, 238 Ko). Les convertir en WebP à 900 px de large ferait gagner environ 60 % (via `<Image>` d'Astro ou une conversion unique).
- Cinq fichiers ne sont utilisés nulle part (environ 530 Ko) : `images/equipe-plateau.jpg`, `images/hero-recrutement.jpg`, `images/hero-services.jpg`, `logos/logo-bestcall.png` et `logos/logo-bestcall-blanc.png`. Ils peuvent être supprimés.
- `logo-graam.png` fait 70 Ko pour un affichage de 143 px. Le réduire à 290 px de large (environ 10 Ko).
- La page Services contient environ 110 Ko de données du globe dans le HTML. C'est acceptable, car Netlify compresse.

**12. Restes de français dans les pages étrangères (accessibilité)**
- Le texte alternatif du logo est « BestCall — Votre voix, notre force » dans les 5 langues (`Header.astro`, ligne 22). Le menu a pour libellé « Navigation principale », lui aussi en français partout. Ces deux textes sont à passer dans `src/i18n/*.ts`.

**13. Référencement : petits réglages**
- Sur « Pourquoi nous » (5 langues), on passe du H1 directement à des H3 : mettre « Ce qui nous distingue » en H2.
- Les pages PT et ES ont le même titre (« Aviso legal - BestCall »). Mettre par exemple « Aviso legal | BestCall Portugal » en PT.
- Les titres des mentions légales utilisent un tiret au lieu de « | » comme les autres pages : à harmoniser.
- Le sitemap n'a pas de date `lastmod`. La page 404 déclare des hreflang et une adresse canonique vers l'accueil : ajouter `<meta name="robots" content="noindex">` et retirer les hreflang.

**14. Redirections WordPress à compléter (selon l'inventaire « 06 »)**
- Les règles actuelles fonctionnent. Il manque probablement : `/sitemap_index.xml`, `/page-sitemap.xml` et `/post-sitemap.xml` vers `/sitemap.xml` (anciens sitemaps Yoast que Google relit), `/wp-content/uploads/*` vers `/`, `/category/*` et `/tag/*` vers `/ressources/`. Il faudrait aussi l'ancienne page « Notre technologie » vers `/notre-methode/` et d'éventuelles anciennes pages `/it/` et `/tr/` vers l'accueil, si elles existaient. À confronter à l'inventaire de l'ancien site avant d'ajouter.

**15. Détails**
- Le logo Wengo porte un bonnet de Noël : il sera à remplacer en janvier.
- Le menu mobile ne se ferme pas avec la touche Échap.
- Le bouton « Demander un devis » du menu mobile est rectangulaire, pas en pilule.
- Le badge « 16 conseillers en télétravail » est posé sur une photo de bureau (photos provisoires de banque d'images, à remplacer par les vraies).

## 4. Ce que je n'ai pas pu vérifier

- **L'envoi réel des formulaires** : Netlify Forms ne fonctionne pas en local. J'ai seulement évalué la conception et le balisage (champs obligatoires, champ anti-robot, champ caché « langue », type e-mail : tout est correct).
- **Les anciennes adresses du site WordPress en ligne** : l'accès à bestcall.pt est bloqué depuis cet environnement. La liste du point 14 est donc à recouper avec l'inventaire « 06-inventaire-ancien-site ».
- **La vitesse réelle en ligne** (réseau, cache, compression Netlify) : seuls les poids des fichiers ont été mesurés.
- **Le rendu sur un vrai iPhone ou Android et avec un lecteur d'écran** : simulation Chromium uniquement.
- La migration Cloudflare Pages + FormSubmit n'a pas été traitée, comme demandé.
