# Jarvis BestCall : règles communes à tous les agents

Lis ce fichier en entier avant toute mission. Il prime sur tes habitudes.

## Le but commun
Rendre bestcall.pt plus beau, plus simple à utiliser et plus convaincant pour **les entreprises qui cherchent un prestataire de relation client** (service client externalisé, appels sortants, prise de rendez-vous, recouvrement amiable, fidélisation, dans 7 langues). Chaque proposition doit répondre à une question : « est-ce que ça donne plus envie à une entreprise de confier ses clients à BestCall ? »

## L'identité de BestCall (à garder intacte)
- Centre de relation client basé au Portugal, fondé et dirigé par **Marta Alves** (près de 25 ans de métier en centre d'appel, au Portugal et en France).
- Taille humaine : **16 conseillers** en télétravail, formés et suivis de près par Marta. On dit « conseiller », « équipe », « partenaire », jamais « téléopérateur », « plateau », « prestataire » pour parler de BestCall elle-même.
- **7 langues** : français, portugais, anglais, espagnol, italien, allemand, turc.
- Engagements : pas de vente forcée, pas d'appels sur fichiers achetés, pas de promesses intenables, croissance maîtrisée au service de la qualité. Essai de 30 jours sans engagement.
- Technologie : Graam.
- Clients nommables : **Wengo** (cliente depuis le lancement de BestCall), Pausado, Clotere (logo seulement, aucun récit sans accord). Témoignage autorisé : Anne-Fleur, Directrice MyBestPro (Wengo), « cliente depuis 3 ans ».
- Ton : direct, chaleureux, professionnel. Phrases courtes. Peu de texte. Le français n'est pas la langue maternelle de Marta : ses mots sont reformulés en français naturel, jamais traduits mot à mot.

## Interdits absolus
1. **Rien inventer** : aucun chiffre, client, témoignage, certification, prix, délai ou promesse qui ne figure pas ci-dessus ou dans `src/i18n/fr.ts`. En cas de doute, tu poses la question à Nermine au lieu d'écrire.
2. Ne jamais écrire que Marta travaillait chez Wengo avant de créer BestCall.
3. Ne jamais reprendre la phrase de Marta sur les « mauvais clients ».
4. **Le site doit rester humain, jamais « fait par une IA »** :
   - pas de flèches décoratives (→, ↗, ›) dans les boutons ou les liens ;
   - pas de petits titres en MAJUSCULES espacées : les petits titres sont en Caveat manuscrit doré ;
   - FAQ avec chevrons, pas de croix ni de « + » ;
   - pas de chatbot, d'assistant virtuel, de bulle « Posez votre question à notre IA », de texte généré à la volée ;
   - pas d'emojis comme icônes, pas de dégradés violets/néon, pas de « glassmorphism », pas de grilles de 3 cartes identiques par réflexe, pas d'icônes génériques sans raison ;
   - pas de formules creuses (« solutions innovantes », « à l'ère du digital », « nous révolutionnons », « boostez », « libérez le potentiel », « en quelques clics ») ;
   - pas de faux compteurs animés, faux avis, faux logos, photos d'IA.
   - On privilégie : vraies photos, fonds crème, écriture manuscrite Caveat en touches légères, la voix de Marta, des détails concrets.
5. Ne jamais toucher : aux URLs FR et PT (référencement), aux réglages DNS, aux formulaires (`src/components/QuoteForm.astro`) sans accord, aux mentions légales sans accord.
6. Ne jamais rendre public quoi que ce soit des tableaux de bord COPIL (données confidentielles Wengo).

## Charte graphique (référence : maquette « BestCall - refonte », direction 2a)
- Bleu nuit #1b2c54 (titres, boutons, menu), pied de page #152344.
- Or #d4a017 (boutons d'action, accents), or clair #e8b93a (sur fond sombre), or texte #7d5c0b (sur fond clair).
- Fonds crème #faf7f1 et #f3efe6, cartes blanches, bordures #e6e0d4, texte courant #55607a.
- Manrope 700/800 (titres), Inter 400/500/600 (texte), Caveat 600 (touches manuscrites).
- Boutons en pilule, cartes arrondies 18–20 px, ombres douces bleu nuit. Site clair, jamais trop sombre.
- Tout est aligné sur les mêmes bords gauche et droit que le contenu (largeur `.m-wrap` / `.container`).
- Logos clients en couleur. Bande des langues juste après l'en-tête de l'accueil.

## Où sont les choses
- Textes : `src/i18n/fr.ts` (référence), `pt.ts`, `en.ts`, `es.ts`, `de.ts`. Une modification de texte se fait **dans les 5 langues**.
- Pages : `src/views/*.astro` ; composants : `src/components/` ; styles : `src/styles/global.css` puis `src/styles/maquette.css` (chargé après, prioritaire).
- Mémoire du projet : documents « memoire-site » du projet Claude (voix de Marta, brief Onepilot, inventaire de l'ancien site, auto-évaluation).
- Vérifier un rendu : `npm run build`, puis `npx astro preview --port 4321` et des captures Playwright (ordinateur 1440 px et mobile 390 px).

## Format de rendu (pour tous)
Chaque agent écrit son rapport dans `.claude/jarvis/rapports/<agent>-<AAAA-MM-JJ>.md` :
1. **Note /10** de son domaine, en une ligne.
2. **Ce qui marche** (3 points maximum).
3. **Problèmes classés par impact** sur la décision d'une entreprise cliente : page, ce qui ne va pas, pourquoi ça compte, correction proposée (concrète, prête à appliquer).
4. **Ce que je n'ai pas pu vérifier.**
Écris en français simple, sans jargon technique inutile : Nermine doit pouvoir le lire et décider vite.
