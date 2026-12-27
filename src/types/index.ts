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
 * Niveau de luminosité ou d'arrosage.
 */
export type CareLevel = 1 | 2 | 3;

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
