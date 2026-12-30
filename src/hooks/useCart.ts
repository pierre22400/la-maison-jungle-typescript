import { useState, useEffect } from "react";
import type { CartItem, CartItemInput } from "../types";

/**
 * LA MAISON JUNGLE
 *
 * Hook personnalisé de gestion du panier.
 * Centralise les opérations métier, le calcul
 * des totaux et la persistance dans localStorage.
 */

interface UseCartReturn {
  cart: CartItem[];
  addToCart: (plant: CartItemInput) => void;
  removeFromCart: (plantName: CartItem["name"]) => void;
  updateQuantity: (
    plantName: CartItem["name"],
    newAmount: CartItem["amount"],
  ) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
  getCartItem: (plantName: CartItem["name"]) => CartItem | undefined;
}

/**
 * Vérifie qu'une valeur possède les propriétés
 * requises d'un article du panier.
 */
function isCartItem(value: unknown): value is CartItem {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    typeof value.name === "string" &&
    "price" in value &&
    typeof value.price === "number" &&
    Number.isFinite(value.price) &&
    "amount" in value &&
    typeof value.amount === "number" &&
    Number.isFinite(value.amount)
  );
}

/**
 * Vérifie la structure de l'ensemble du panier.
 */
function isCartItemArray(value: unknown): value is CartItem[] {
  return Array.isArray(value) && value.every(isCartItem);
}

/**
 * Charge et valide le panier enregistré dans localStorage.
 * Retourne un tableau vide en l'absence de données valides.
 */
function loadCart(): CartItem[] {
  try {
    const savedCart = localStorage.getItem("cart");

    if (!savedCart) {
      return [];
    }

    const parsedCart: unknown = JSON.parse(savedCart);

    if (isCartItemArray(parsedCart)) {
      return parsedCart;
    }

    throw new Error("Format du panier invalide");
  } catch (error) {
    console.error("Erreur lors du chargement du panier:", error);
    return [];
  }
}

/**
 * Fournit l'état du panier et les fonctions
 * permettant de consulter et modifier son contenu.
 */
export const useCart = (): UseCartReturn => {
  const [cart, setCart] = useState<CartItem[]>(loadCart);

  // Sauvegarder le panier dans localStorage à chaque changement
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  /**
   * Ajoute une plante ou augmente sa quantité
   * lorsqu'elle est déjà présente dans le panier.
   */
  const addToCart = (plant: CartItemInput): void => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.name === plant.name);

      if (existingItem) {
        // Augmenter la quantité si l'article existe déjà
        return prevCart.map((item) =>
          item.name === plant.name
            ? { ...item, amount: item.amount + 1 }
            : item,
        );
      } else {
        // Ajouter un nouvel article
        return [...prevCart, { ...plant, amount: 1 }];
      }
    });
  };

  /**
   * Supprime une plante du panier.
   */
  const removeFromCart = (plantName: CartItem["name"]): void => {
    setCart((prevCart) => prevCart.filter((item) => item.name !== plantName));
  };

  /**
   * Modifie la quantité d'une plante.
   * Supprime l'article si sa quantité devient nulle ou négative.
   */
  const updateQuantity = (
    plantName: CartItem["name"],
    newAmount: CartItem["amount"],
  ): void => {
    if (newAmount <= 0) {
      removeFromCart(plantName);
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.name === plantName ? { ...item, amount: newAmount } : item,
      ),
    );
  };

  /**
   * Vide intégralement le panier.
   */
  const clearCart = (): void => {
    setCart([]);
  };

  /**
   * Calcule le montant total du panier.
   */
  const getTotal = (): number => {
    return cart.reduce((total, item) => total + item.price * item.amount, 0);
  };

  /**
   * Calcule le nombre total d'articles.
   */
  const getItemCount = (): number => {
    return cart.reduce((count, item) => count + item.amount, 0);
  };

  /**
   * Recherche un article à partir du nom de la plante.
   */
  const getCartItem = (plantName: CartItem["name"]): CartItem | undefined => {
    return cart.find((item) => item.name === plantName);
  };

  return {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotal,
    getItemCount,
    getCartItem,
  };
};
