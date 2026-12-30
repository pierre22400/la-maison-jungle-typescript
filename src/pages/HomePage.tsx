import Footer from "../components/layout/Footer";
import ShoppingList from "../components/ShoppingList";
import "../styles/Layout.css";
import type { CartItem, CartItemInput } from "../types";

/**
 * LA MAISON JUNGLE
 *
 * Page d'accueil de la boutique.
 * Assemble le catalogue et le pied de page,
 * puis transmet les données et les actions du panier.
 */

interface HomePageProps {
  cart: CartItem[];
  addToCart: (plant: CartItemInput) => void;
}

/**
 * Affiche la page d'accueil et transmet
 * les props du panier au composant ShoppingList.
 */
function HomePage({ cart, addToCart }: HomePageProps) {
  return (
    <div>
      <div className="lmj-layout-inner">
        <ShoppingList cart={cart} addToCart={addToCart} />
      </div>
      <Footer />
    </div>
  );
}

export default HomePage;
