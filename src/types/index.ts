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
 * Données nécessaires pour ajouter une plante au panier.
 */
export type CartItemInput = Pick<Plant, 'name' | 'price'>;

/**
 * Représente une ligne du panier avec sa quantité.
 */
export interface CartItem extends CartItemInput {
    amount: number;
}

/**
 * Données saisies dans le formulaire de paiement.
 */
export interface PaymentFormData {
    cardNumber: string;
    expiryDate: string;
    cvv: string;
    cardholderName: string;
}

/**
 * Noms des champs autorisés du formulaire.
 */
export type PaymentField = keyof PaymentFormData;

/**
 * Erreurs de validation associées aux champs.
 */
export type PaymentErrors =
    Partial<Record<PaymentField, string | null>>;

/**
 * Données transmises au service de paiement.
 */
export interface PaymentData extends PaymentFormData {
    amount: number;
}

/**
 * Résultat d'un paiement réussi.
 */
export interface PaymentResult {
    success: true;
    transactionId: string;
    amount: number;
    currency: 'EUR';
    status: 'succeeded';
    timestamp: string;
}