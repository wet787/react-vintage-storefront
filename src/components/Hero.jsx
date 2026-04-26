export default function Hero({ cartCount }) {
    return (
        <section className="hero">
            <nav className="navbar">
                <h1>Vintage & New Finds</h1>

                <div className="nav-actions">
                    <a href="#shop">Shop Collection</a>
                    <a href="#cart" className="cart-link">
                        Bag ({cartCount})
                    </a>
                </div>
            </nav>

            <div className="hero-content">
                <p className="eyebrow">Curated clothing & lifestyle pieces</p>
                <h2>Vintage charm, modern style, and handpicked finds.</h2>
                <p>
                    Browse a collection of new and pre-owned clothing, accessories, and unique
                    pieces selected with care.
                </p>
                <a href="#shop" className="hero-button">
                    View Featured Items
                </a>
            </div>
        </section>
    );
}
