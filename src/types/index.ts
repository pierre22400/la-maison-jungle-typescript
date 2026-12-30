/**
 * LA MAISON JUNGLE
 *
 * Types métier communs de l'application.
 * Centralise les contrats de données du catalogue
 * et du panier pour la migration vers TypeScript.
 */

/**
 * Catégories disponibles dans le catalogue.
 */
export type PlantCategory = "classique" | "extérieur" | "plante grasse";

/**
 * Sélection active du filtre du catalogue.
 * Une chaîne vide représente toutes les catégories.
 */
export type ActiveCategory = PlantCategory | "";

/**
 * Niveaux de luminosité et d'arrosage.
 */
export const CareLevel = {
  Low: 1,
  Medium: 2,
  High: 3,
} as const;

/**
 * Déduit les niveaux autorisés à partir
 * des valeurs de l'objet CareLevel.
 */
export type CareLevel = (typeof CareLevel)[keyof typeof CareLevel];

/**
 * Représente une plante du catalogue.
 */
export interface Plant {
  id: string;
  name: string;
  category: PlantCategory;
  light: CareLevel;
  water: CareLevel;
  cover: string;
  price: number;
  description: string;
}

/**
 * Représente une ligne du panier.
 * Réutilise les propriétés de Plant nécessaires
 * à la gestion des achats.
 */
export interface CartItem extends Pick<Plant, "name" | "price"> {
  amount: number;
}
