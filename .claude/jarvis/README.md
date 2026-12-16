# Jarvis BestCall

Une équipe de 5 agents, chacun avec sa mission, tous au service du même but : rendre bestcall.pt plus beau, plus simple et plus convaincant pour les entreprises clientes, en restant humain.

| Agent | Mission | Modifie le site ? |
|---|---|---|
| `jarvis-design` | Évalue le design (charte, alignements, photos, mobile) et corrige | Oui, sur demande |
| `jarvis-ux` | Évalue le parcours visiteur, les formulaires, la vitesse, l'accessibilité, le SEO | Oui, sur demande |
| `jarvis-concurrence` | Compare aux sites concurrents, dégage ce que les clients cherchent | Non |
| `jarvis-redaction` | Réécrit les textes dans les 5 langues, voix de Marta, sans rien inventer | Oui, après validation |
| `jarvis-audit` | Auto-évaluation notée de tout le site + contrôle des faits et du travail des autres | Non |

Règles partagées : `regles-communes.md`. Rapports : `rapports/`.

## Ordre conseillé
1. En parallèle : `jarvis-concurrence`, `jarvis-design`, `jarvis-ux`.
2. Puis `jarvis-redaction` (il s'appuie sur les rapports concurrence et expérience).
3. Enfin `jarvis-audit` (il contrôle tout).
4. Nermine choisit ce qu'on applique.

## Les lancer
- Dans le chat Claude : « Lance Jarvis » (ou « lance seulement Jarvis Design »).
- Dans Claude Code, depuis ce dossier : « Utilise l'agent jarvis-audit pour évaluer le site ».
