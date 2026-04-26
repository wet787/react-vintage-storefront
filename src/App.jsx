import { useState } from "react";
import Hero from "./components/Hero";
import ProductGrid from "./components/ProductGrid";

export default function App() {
    const [cartItems, setCartItems] = useState([]);

    function handleAddToCart(product) {
        const itemAlreadyInCart = cartItems.find((item) => item.id === product.id);

        if (itemAlreadyInCart) {
            return;
        }

        setCartItems([...cartItems, product]);
    }

    function handleRemoveFromCart(productId) {
        setCartItems(cartItems.filter((item) => item.id !== productId));
    }

    const cartTotal = cartItems.reduce((total, item) => total + item.price, 0);

    return (
        <main>
            <Hero cartCount={cartItems.length} />

            <ProductGrid cartItems={cartItems} onAddToCart={handleAddToCart} />

            <section className="cart-section" id="cart">
                <div className="section-heading">
                    <p>Selected items</p>
                    <h2>Shopping Bag Preview</h2>
                    <span>
                        This front-end cart preview shows selected items before checkout
                        integration.
                    </span>
                </div>

                {cartItems.length > 0 ? (
                    <div className="cart-card">
                        <div className="cart-items">
                            {cartItems.map((item) => (
                                <div className="cart-item" key={item.id}>
                                    <img src={item.image} alt={item.name} />

                                    <div>
                                        <h3>{item.name}</h3>
                                        <p>
                                            {item.brand} • {item.size} • {item.color}
                                        </p>
                                    </div>

                                    <strong>${item.price}</strong>

                                    <button
                                        type="button"
                                        onClick={() => handleRemoveFromCart(item.id)}>
                                        Remove
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="cart-total">
                            <span>Total</span>
                            <strong>${cartTotal}</strong>
                        </div>
                    </div>
                ) : (
                    <div className="empty-state">
                        <h3>Your bag is empty</h3>
                        <p>Add an item from the collection to preview it here.</p>
                    </div>
                )}
            </section>
        </main>
    );
}
