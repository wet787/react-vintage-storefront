export default function ProductCard({ product, isInCart, onAddToCart }) {
    return (
        <article className="product-card">
            <div className="product-image-wrap">
                <img src={product.image} alt={product.name} className="product-image" />
                <span className="condition-badge">{product.condition}</span>
            </div>

            <div className="product-info">
                <p className="product-category">{product.category}</p>
                <h3>{product.name}</h3>
                <p className="product-brand">{product.brand}</p>
                <p className="product-description">{product.description}</p>

                <div className="product-details">
                    <span>Size: {product.size}</span>
                    <span>Color: {product.color}</span>
                </div>

                <div className="product-footer">
                    <strong>${product.price}</strong>
                    <button type="button" onClick={() => onAddToCart(product)} disabled={isInCart}>
                        {isInCart ? "Added" : "Add to Bag"}
                    </button>
                </div>
            </div>
        </article>
    );
}
