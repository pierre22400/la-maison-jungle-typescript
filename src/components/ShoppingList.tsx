import { useState } from "react";
import { plantList } from "../datas/plantList";
import PlantItem from "./ui/PlantItem";
import Categories from "./Categories";
import "../styles/ShoppingList.css";
import type {
  PlantCategory,
  ActiveCategory,
  CartItem,
  CartItemInput,
} from "../types";

/**
 * LA MAISON JUNGLE
 *
 * Composant principal du catalogue.
 * Gère les filtres par catégorie, l'affichage des plantes
 * et la transmission des demandes d'ajout au panier.
 */

interface ShoppingListProps {
  cart: CartItem[];
  addToCart: (plant: CartItemInput) => void;
}

/**
 * Affiche le catalogue selon la catégorie sélectionnée
 * et transmet les ajouts au panier au composant parent.
 */
function ShoppingList({ addToCart }: ShoppingListProps) {
  const [activeCategory, setActiveCategory] = useState<ActiveCategory>("");

  const categories = plantList.reduce<PlantCategory[]>(
    (acc, plant) =>
      acc.includes(plant.category) ? acc : acc.concat(plant.category),
    [],
  );

  /**
   * Transmet le nom et le prix de la plante
   * à la fonction de gestion du panier.
   */
  const handleAddToCart = (
    name: CartItemInput["name"],
    price: CartItemInput["price"],
  ): void => {
    addToCart({ name, price });
  };

  return (
    <div className="lmj-shopping-list">
      <Categories
        categories={categories}
        setActiveCategory={setActiveCategory}
        activeCategory={activeCategory}
      />

      <ul className="lmj-plant-list">
        {plantList.map(({ id, cover, name, price, category }) =>
          !activeCategory || activeCategory === category ? (
            <li key={id}>
              <PlantItem
                id={id}
                cover={cover}
                name={name}
                price={price}
                onAddToCart={() => handleAddToCart(name, price)}
              />
            </li>
          ) : null,
        )}
      </ul>
    </div>
  );
}

export default ShoppingList;
