# Jarvis Rédaction : rapport du 16/12/2026

**Note des textes actuels : 7/10.** Le ton est juste (court, chaleureux, sans jargon) et rien n'est inventé. Mais l'accueil ne dit pas en clair « service client externalisé ». Les meilleurs arguments sont rangés trop bas : « dès un conseiller », Marta qui forme et répond elle-même, le RGPD. Et le parcours devis se termine sur une page Netlify en anglais.

Phase de proposition : **aucun fichier du site n'a été modifié**. Textes lus dans `src/i18n/fr.ts` et `src/views/*.astro`. Propositions en français seulement : les traductions (PT, EN, ES, DE) se feront à l'application, avec les mêmes clés dans les 5 fichiers.

---

## 1. Ce qui marche

1. **Le ton est déjà celui de BestCall.** Les phrases sont courtes et parlent au client (« Pour vos clients, ils font partie de votre entreprise »). On ne trouve aucune formule creuse de la liste des interdits, et le site dit « conseiller », jamais « téléopérateur ».
2. **Les phrases fortes de Marta sont bien placées** : « qui répondra à vos clients dans six mois ? », « Un appel mal géré coûte bien plus cher que la différence de prix », « La qualité ne part pas avec un conseiller ». Aucun concurrent consulté n'a cette voix (rapport Concurrence).
3. **Les faits sont sobres et vérifiables** : 25 ans de métier, 16 conseillers, 7 langues, essai de 30 jours, réponse sous 48 h, un témoignage nommé. Aucun superlatif ni chiffre gonflé.

---

## 2. Les 15 changements proposés, classés par impact

Légende de la colonne « Où » : **texte** = une simple modification dans `fr.ts` (puis les 4 autres langues) ; **texte + vue** = il faut aussi afficher le texte dans un fichier `.astro` ; **accord requis** = touche le formulaire ou les mentions légales (règle commune n° 5).

### Impact fort

| # | Page | Texte actuel (FR) | Texte proposé (FR) | Pourquoi | Où |
|---|---|---|---|---|---|
| 1 | Accueil, haut de page | Le titre est « Votre voix, portée par BestCall. » La phrase « BestCall, centre d'appel francophone au Portugal : » existe, mais elle est **masquée** (`h1Seo`, réservée à Google et aux lecteurs d'écran). | Ajouter au-dessus du titre un petit titre visible, en Caveat doré : **« Votre service client externalisé, depuis le Portugal »** | En 3 secondes, une entreprise doit comprendre ce qu'on lui vend. « Votre voix » est une belle promesse, mais elle ne dit pas le métier. C'est aussi l'expression que tapent les clients sur Google. (Expérience n° 4, Concurrence) | texte + vue (`Home.astro`, ligne 30) |
| 2 | Accueil, chiffres du bloc « Une équipe à taille humaine » | `16` / « conseillers » | **`Dès 1`** / **« conseiller pour démarrer »** | Face aux minimums de 5 000 $ et de 250 000 $ des acteurs de Lisbonne, c'est l'argument le plus fort pour une PME. Il n'apparaît aujourd'hui que dans la description Google. Le 16 reste dans le badge du haut de page, donc chaque chiffre n'apparaît qu'une fois. (Concurrence n° 5) | texte |
| 3 | Devis, en-tête et introduction | Sous-titre : « Une réponse personnelle sous 48 h. » Introduction : « Quelques informations suffisent : vos volumes, vos langues et vos horaires. » | Sous-titre : **« Dès un conseiller, dans 7 langues. »** Introduction : **« Dites-nous en quelques lignes vos volumes, vos langues et vos horaires. C'est Marta qui lit votre demande. »** | Le « 48 h » apparaît deux fois sur la page (sous-titre et « La suite ») : on le garde une seule fois, à l'endroit où il rassure. L'introduction promettait des champs qui n'existent pas, elle guide maintenant la saisie du champ libre. Elle met aussi en avant l'argument que personne ne peut copier, la fondatrice. (Expérience n° 3, Concurrence n° 2) | texte |
| 4 | Devis, bloc « La suite » | 1. « Marta vous répond sous 48 h. » 2. « Vous recevez une proposition personnalisée. » 3. « Vous démarrez avec un essai de 30 jours. » | 1. **« Marta, la fondatrice, vous répond elle-même sous 48 h. »** 2. **« Vous recevez une proposition adaptée à vos volumes et à vos horaires. »** 3. **« Vous démarrez par un essai de 30 jours, sans engagement. »** | « Marta » seul ne dit rien à un nouveau visiteur : on précise qui elle est. « Personnalisée » est vague, on dit sur quoi porte la proposition. « Sans engagement » est la réassurance attendue au moment de signer. À coupler avec la photo de Marta proposée par Jarvis Design. | texte |
| 5 | **Nouvelle page de remerciement** (devis), une par langue | Aucune page : la page Netlify par défaut s'affiche, en anglais (« Thank you! Your form submission has been received »). | Titre : **« Merci, votre demande est bien arrivée. »** Texte : **« Marta la lit et vous répond sous 48 h. En attendant, découvrez comment nous formons et suivons nos conseillers. »** Bouton : **« Découvrir notre méthode »**. Lien discret : « Retour à l'accueil ». | C'est le moment où l'entreprise vient de faire confiance. Une page froide en anglais fait douter que la demande soit arrivée. On répète la seule promesse déjà faite (48 h), sans en ajouter. (Expérience n° 1) | texte + nouvelle page + **accord requis** (`action` du formulaire dans `QuoteForm.astro`) |
| 5 bis | Même chose, après une candidature | Page Netlify en anglais | Titre : **« Merci pour votre candidature. »** Texte : **« Nous vous recontactons dès qu'un projet s'ouvre dans votre langue. »** Bouton : **« Retour à l'accueil »** | La phrase vient mot pour mot de la page Recrutement (« Candidature spontanée »). Rien de nouveau n'est promis. | idem |
| 6 | Services, FAQ « Comment le service est-il facturé ? » | « À l'heure de production, ou à l'acte lorsque la mission s'y prête. Chaque devis est personnalisé. » | Nouvelle question : **« Combien coûte un conseiller ? »** Réponse : **« Vous payez les heures de production, ou à l'acte lorsque la mission s'y prête. Le prix dépend de vos volumes, de vos langues et de vos horaires. [Exemple chiffré à ajouter dès que Marta l'a validé.] »** | « Combien ça coûte » est la question que pose un acheteur. « Chaque devis est personnalisé » se lit comme « on ne vous dira pas ». Sans chiffre, on dit au moins ce qui fait le prix (ces 3 éléments sont déjà cités sur la page devis). Onepilot, Eufonie et Absys affichent un prix. (Concurrence n° 3) | texte (exemple : **question pour Marta**) |
| 7 | Services et Devis : réassurance sur les données | Ces informations existent, mais elles sont dispersées : « poste fourni et sécurisé par BestCall » (FAQ Services) et « Entreprise établie dans l'UE, soumise au RGPD » (tableau et FAQ du Comparatif). | Un bloc de 2 lignes sous la FAQ Services et sous « La suite » sur la page devis. Titre Caveat **« Vos données »**. **« BestCall est une société portugaise, établie dans l'Union européenne et soumise au RGPD. »** **« Nos conseillers travaillent sur un poste fourni et sécurisé par BestCall. »** | La sécurité des données est le 4e critère des acheteurs. Les concurrents affichent RGPD et ISO partout ; chez BestCall, le RGPD n'apparaît que sur une page secondaire. On ne reprend **que** des faits déjà publiés : pas de certification, pas de « données hébergées dans l'UE » tant que ce n'est pas vérifié. (Concurrence n° 4) | texte + vue (`Services.astro`, `Quote.astro`) |

### Impact moyen

| # | Page | Texte actuel (FR) | Texte proposé (FR) | Pourquoi | Où |
|---|---|---|---|---|---|
| 8 | Pourquoi nous, sous-titre | « Comparer est légitime. Posez simplement cette question : qui répondra à vos clients dans six mois ? » | **« Vous avez raison de comparer. Posez simplement cette question : qui répondra à vos clients dans six mois ? Chez BestCall, les conseillers restent sur votre projet. »** | La meilleure question du marché n'a pas de réponse sur la page. On répond avec un fait déjà écrit sur l'accueil (« puis restent sur votre projet ») en attendant un chiffre de stabilité. « Vous avez raison de comparer » est plus proche des mots de Marta et plus chaleureux que « légitime ». (Concurrence n° 1) | texte |
| 9 | Accueil, bloc « Une équipe à taille humaine » | « Fondé par Marta Alves, BestCall fait le choix de la qualité plutôt que du volume : chaque conseiller est formé avec soin, puis accompagné semaine après semaine. » | **« Fondé par Marta Alves, BestCall choisit la qualité plutôt que le volume. Marta forme elle-même chaque nouveau conseiller, puis l'accompagne semaine après semaine. »** | « Formé avec soin » ne dit pas par qui. Que ce soit la fondatrice est un fait (page Qui sommes-nous : « elle forme elle-même chaque nouveau conseiller ») et aucun grand groupe ne peut le dire. Les phrases sont aussi plus courtes. | texte |
| 10 | Accueil, bloc technologie | Petit titre « Notre technologie », titre **« Propulsés par Graam »**, puis « Nos appels passent par Graam, une solution de téléphonie cloud qui enregistre chaque interaction. Nous analysons rapidement, nous ajustons rapidement, et l'humain reste au cœur de chaque échange. » | Petit titre **« Notre méthode »**, titre **« Chaque appel fait progresser l'équipe »**, texte : **« Nos appels passent par Graam, qui les enregistre. Nous les réécoutons, nous ajustons vite, et c'est toujours un conseiller qui vous répond. »** | Le brief d'Anne-Fleur demande de ne pas mettre un outil tiers au centre. « Propulsés par » sonne comme une formule de start-up, et « l'humain au cœur » est une formule toute faite. Le client veut savoir ce que l'outil lui apporte : une équipe qui progresse. (Expérience n° 5, brief Onepilot) | texte |
| 11 | Services, sous-titre | « Une équipe formée à vos méthodes de travail, qui parle à vos clients comme vous le feriez. » | **« Externalisez votre service client, vos appels sortants et votre recouvrement amiable auprès d'une équipe formée à vos méthodes, qui parle à vos clients comme vous le feriez. »** | Le titre « Services & solutions » ne contient aucun mot que les clients tapent. Le sous-titre dit maintenant le service en clair (externaliser son service client, recouvrement amiable) sans bourrage de mots-clés. | texte |
| 12 | Services : « 30 jours d'essai » apparaît 3 fois | Étape 4 : « 30 jours, sans engagement. » / En bref : « 30 jours d'essai, sans engagement. » / FAQ : « Non. Vous commencez par un essai de 30 jours, sans engagement. » | On garde l'étape 4. Dans « En bref », on remplace la 3e case par **« 2 à 4 / semaines pour démarrer / Recrutement et formation compris. »** (repris du Comparatif). FAQ : **« Non. Vous commencez par la période d'essai, sans engagement. »** | Règle du brief : un chiffre n'apparaît qu'une fois. La répétition affaiblit l'argument au lieu de le renforcer. Et le délai de démarrage, absent de « En bref », est la 2e question d'un acheteur. (Design, à transmettre) | texte (attention : le délai « 2 à 4 semaines » figure aussi dans l'étape 3, à reformuler en « Une équipe prête à répondre à vos clients. ») |
| 13 | Témoignage d'Anne-Fleur, signature | Accueil : « Directrice, MyBestPro (Wengo), cliente depuis 3 ans ». Pourquoi nous : « Anne-Fleur, directrice, MyBestPro (Wengo) ». | Accueil : **« Directrice de MyBestPro (Wengo), cliente depuis 3 ans »**. Pourquoi nous : **« Anne-Fleur, directrice de MyBestPro (Wengo) »** (la durée est déjà dans la citation). | Une même personne doit être présentée de la même façon partout : un détail, mais c'est ce qui rend une preuve crédible. (Design n° 11) | texte |

### Impact plus faible (mais visible)

| # | Page | Texte actuel (FR) | Texte proposé (FR) | Pourquoi | Où |
|---|---|---|---|---|---|
| 14 | Formulaires, phrase de consentement (devis et candidature) | « …reportez-vous aux <a>Conditions Générales d'Utilisation</a>. » | « …reportez-vous à nos **<a>mentions légales (rubrique « Collecte des données »)</a>**. » | Il n'existe pas de CGU : un lien qui porte un faux nom, juste avant l'envoi, entame la confiance d'un acheteur attentif au RGPD. (Expérience n° 7) | texte (`form.consent`) + **accord requis** (texte du formulaire) |
| 15 | Recrutement, l'offre | Titre : « Opérateur/opératrice de centre d'appels (entrants/sortants) ». Introduction : « BestCall recherche des opérateurs de centre d'appels… ». Profil : « Si tu as un profil commercial / communicatif et que tu maîtrises plusieurs langues, cette opportunité est faite pour toi ! » Conclusion : « …rejoindre une équipe dynamique… ». | Titre : **« Conseiller / conseillère clientèle (appels entrants et sortants) »**. Introduction : **« BestCall recherche des conseillers pour renforcer son équipe, en appels entrants et sortants. »** Profil : **« Vous aimez le contact et vous parlez plusieurs langues ? Cette offre est pour vous. »** Conclusion : **« …rejoindre notre équipe… »** | Les entreprises clientes lisent aussi cette page : « opérateur » contredit le vocabulaire défendu sur Qui sommes-nous, le tutoiement tranche avec le reste du site, et « équipe dynamique » est une formule creuse. Les conditions (prestation de services, matériel prêté) ne changent pas. (Expérience n° 8) | texte (la date : **question pour Marta**) |
| 16 | Méthode, sous-titre | « Recruter, former, accompagner, analyser : quatre étapes pour une qualité constante. » (la section suivante s'intitule « Six étapes clés ») | **« Recruter, former, accompagner, analyser : la même exigence à chaque étape. »** | « Quatre » puis « six » : une incohérence qu'un lecteur attentif remarque, sur la page même qui parle de rigueur. (Design, à transmettre) | texte |

*Le n° 5 bis va avec le n° 5, et le n° 16 est une correction d'une ligne : il y a donc bien 15 changements sur le fond.*

---

## 3. Questions pour Marta

Rien de ce qui suit n'est écrit sur le site tant qu'il n'y a pas de réponse.

1. **Exemple de prix** : peut-on afficher un exemple, par exemple « 1 conseiller francophone, X h par semaine, à partir de … € HT par mois » ? Une fourchette suffit. Sinon, la FAQ n° 6 reste sans chiffre.
2. **Stabilité des équipes** : un chiffre publiable pour répondre à « qui répondra à vos clients dans six mois ? ». Par exemple l'ancienneté moyenne d'un conseiller sur son projet, ou la part des conseillers présents depuis le début d'une mission. Si le chiffre concerne Wengo, il faut aussi l'accord de Wengo.
3. **Hébergement des données** : où sont stockés les enregistrements Graam et les données clients ? Dans l'Union européenne ? Si oui, on ajoute une 3e ligne au bloc « Vos données » (n° 7).
4. **Téléphone** : peut-on afficher un numéro sur la page devis et dans le pied de page ? Si oui, lequel : le +33 6 des mentions légales ou un autre ? Pour un métier de la voix, c'est aussi une preuve.
5. **Cas client Wengo** : Wengo est-elle d'accord pour un court encadré « Avec Wengo depuis le lancement » (le besoin, ce que fait l'équipe, la citation d'Anne-Fleur), sans chiffres ?
6. **Fin de l'essai** : confirmez-vous qu'un bilan est fait avec le client à la fin des 30 jours ? Si oui, on peut écrire « puis nous faisons le bilan ensemble » (étape 4 de Services et FAQ).
7. **Recouvrement** : est-ce que ce sont, en général, les mêmes conseillers qui connaissent déjà les clients de l'entreprise qui font le recouvrement amiable (comme pour Wengo) ? Si oui, c'est un vrai avantage à écrire sous « Recouvrement amiable ».
8. **Offre de recrutement** : est-elle toujours ouverte ? Quelle date afficher, ou faut-il retirer la date ? Le vouvoiement vous convient-il ?
9. **Mentions légales** : peut-on ajouter « nom de la société » et « description du projet » à la liste des données collectées par le formulaire de devis ? Ces champs existent, mais ils ne sont pas déclarés.

---

## 4. Idées écartées ou reportées

- **Citer « Un client qui appelle BestCall ne doit pas se rendre compte qu'il appelle un prestataire »** : la phrase est déjà reformulée sur Pourquoi nous. La répéter ailleurs ferait doublon.
- **Mettre en avant une même équipe pour plusieurs métiers** (acquisition, fidélisation, service, recouvrement) : c'est un avantage réel (brief Onepilot), mais il est aujourd'hui porté par le témoignage. Il deviendra un argument à part entière avec le cas client (question n° 5).
- **Petits titres Caveat des pages intérieures** (Design n° 7) : je les rédigerai à l'application, page par page. Ils sont faciles à écrire mais doivent être vus en place.

## 5. Ce que je n'ai pas pu vérifier

- Le rendu des textes proposés en place, en particulier la longueur du petit titre de l'accueil (n° 1) et la 3e case d'« En bref » (n° 12) sur mobile et en allemand. À contrôler par capture lors de l'application.
- Les textes PT, EN, ES et DE : non relus à ce stade. Il faudra vérifier qu'ils ne gardent pas les mêmes défauts (tutoiement, « opérateur », « quatre étapes », CGU).
- Les articles de la rubrique Ressources (blog), non relus.
- La faisabilité technique de la page de remerciement avec Netlify, puis avec FormSubmit après la migration : c'est à Nermine de décider, car cela touche `QuoteForm.astro`.
