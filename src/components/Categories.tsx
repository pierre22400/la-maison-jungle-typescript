import "../styles/Categories.css";
import type { Dispatch, SetStateAction } from "react";
import type { PlantCategory, ActiveCategory } from "../types";

/**
 * LA MAISON JUNGLE
 *
 * Composant de sélection des catégories du catalogue.
 * Transmet les changements du filtre au composant parent.
 */

interface CategoriesProps {
  categories: PlantCategory[];
  activeCategory: ActiveCategory;
  setActiveCategory: Dispatch<SetStateAction<ActiveCategory>>;
}

/**
 * Affiche les boutons de catégories et met à jour
 * la sélection active lors d'un clic.
 */
function Categories({
  setActiveCategory,
  categories,
  activeCategory,
}: CategoriesProps) {
  return (
    <div className="lmj-categories">
      <div className="lmj-categories-tags">
        <button
          className={`lmj-category-tag ${activeCategory === "" ? "active" : ""}`}
          onClick={() => setActiveCategory("")}
        >
          Toutes
        </button>

        {categories.map((cat) => (
          <button
            key={cat}
            className={`lmj-category-tag ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Categories;
