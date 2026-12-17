# Contexte projet — BestCall

Refonte du site bestcall.pt (centre d'appel multilingue au Portugal, fondatrice et directrice : Marta).
Objectif : site moderne, dynamique et authentique ; tout ce qui est affiché doit être 100 % vrai.

- Stack : Astro 5 statique, CSS maison, Cloudflare Workers (site statique + worker/index.js) ; formulaires envoyés par le Worker via Resend (devis → Marta, candidatures → contacto@), clé RESEND_API_KEY en secret Cloudflare. Voir README.md.
- Textes : `src/i18n/<langue>.ts` uniquement. FR = référence ; PT au plus près des mots portugais de Marta ; EN/ES/DE traduits du FR.
- Textes réécrits en décembre 2026 avec le verbatim de Marta (documents « memoire-site » du projet Claude). Ne rien inventer (chiffres, clients, témoignages, promesses). Chiffres validés : 16 conseillers, 7 langues, Wengo nommable. Clotaire : logo seulement, pas de récit sans accord.
- URLs FR et PT identiques au site actuel (référencement) : ne pas les changer sans redirections.
- Design : bleu nuit #1B2C54, or #D4A017, crème #FAF7F1 ; Manrope (titres), Inter (texte), Caveat (accent). Signature : onde sonore + bande des langues.
- Pousser chaque modification sur `main` du repo nerminekh4/Bestcall.

Points ouverts : photos HD/authentiques. Hébergement : migration Netlify → Cloudflare Pages en cours (déc. 2026) ; domaine chez Gandi (ne modifier que les enregistrements @ et www ; ne jamais toucher aux MX, TXT, SRV, DKIM, NS).

Agents Jarvis (amélioration continue du site) : voir `.claude/jarvis/README.md`. Leurs règles communes (`.claude/jarvis/regles-communes.md`) s'appliquent à toute modification du site.
