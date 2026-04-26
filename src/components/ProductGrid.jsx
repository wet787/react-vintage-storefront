import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import FilterBar from "./FilterBar";
import { products } from "../data/products";

export default function ProductGrid({ cartItems = [], onAddToCart }) {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedCondition, setSelectedCondition] = useState("All");
    const [sortOption, setSortOption] = useState("featured");

    const categories = useMemo(() => {
        const uniqueCategories = products.map((product) => product.category);
        return ["All", ...new Set(uniqueCategories)];
    }, []);

    const conditions = useMemo(() => {
        const uniqueConditions = products.map((product) => product.condition);
        return ["All", ...new Set(uniqueConditions)];
    }, []);

    const filteredProducts = useMemo(() => {
        const searchValue = searchTerm.toLowerCase();

        const matchingProducts = products.filter((product) => {
            const matchesSearch =
                product.name.toLowerCase().includes(searchValue) ||
                product.brand.toLowerCase().includes(searchValue) ||
                product.description.toLowerCase().includes(searchValue);

            const matchesCategory =
                selectedCategory === "All" || product.category === selectedCategory;

            const matchesCondition =
                selectedCondition === "All" || product.condition === selectedCondition;

            return matchesSearch && matchesCategory && matchesCondition;
        });

        const sortedProducts = [...matchingProducts];

        if (sortOption === "price-low-high") {
            sortedProducts.sort((a, b) => a.price - b.price);
        }

        if (sortOption === "price-high-low") {
            sortedProducts.sort((a, b) => b.price - a.price);
        }

        if (sortOption === "name-a-z") {
            sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
        }

        return sortedProducts;
    }, [searchTerm, selectedCategory, selectedCondition, sortOption]);

    return (
        <section className="products-section" id="shop">
            <div className="section-heading">
                <p>Curated finds</p>
                <h2>Featured Items</h2>
                <span>Vintage pieces, new arrivals, and everyday favorites.</span>
            </div>

            <FilterBar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                selectedCondition={selectedCondition}
                setSelectedCondition={setSelectedCondition}
                sortOption={sortOption}
                setSortOption={setSortOption}
                categories={categories}
                conditions={conditions}
                totalResults={filteredProducts.length}
            />

            {filteredProducts.length > 0 ? (
                <div className="product-grid">
                    {filteredProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            isInCart={cartItems.some((item) => item.id === product.id)}
                            onAddToCart={onAddToCart}
                        />
                    ))}
                </div>
            ) : (
                <div className="empty-state">
                    <h3>No items found</h3>
                    <p>Try a different search term, category, condition, or sort option.</p>
                </div>
            )}
        </section>
    );
}
