// Lien « Ressources » du menu : en français, la page /ressources/ (comparatif + articles du blog) ;
// dans les autres langues, la page comparative.
import { routes, type Lang } from "./routes";

export const RESOURCES_FR = "/ressources/";
export const resourcesHref = (lang: Lang) => (lang === "fr" ? RESOURCES_FR : routes[lang].compare);
