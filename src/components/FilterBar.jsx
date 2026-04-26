export default function FilterBar({
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    selectedCondition,
    setSelectedCondition,
    sortOption,
    setSortOption,
    categories = ["All"],
    conditions = ["All"],
    totalResults = 0
}) {
    return (
        <div className="filter-bar">
            <div className="filter-left">
                <label htmlFor="product-search">Search items</label>
                <input
                    id="product-search"
                    type="text"
                    placeholder="Search by name, brand, or description..."
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                />
            </div>

            <div className="filter-right">
                <label htmlFor="category-filter">Category</label>
                <select
                    id="category-filter"
                    value={selectedCategory}
                    onChange={(event) => setSelectedCategory(event.target.value)}>
                    {categories.map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>
            </div>

            <div className="filter-right">
                <label htmlFor="condition-filter">Condition</label>
                <select
                    id="condition-filter"
                    value={selectedCondition}
                    onChange={(event) => setSelectedCondition(event.target.value)}>
                    {conditions.map((condition) => (
                        <option key={condition} value={condition}>
                            {condition}
                        </option>
                    ))}
                </select>
            </div>

            <div className="filter-right">
                <label htmlFor="sort-filter">Sort</label>
                <select
                    id="sort-filter"
                    value={sortOption}
                    onChange={(event) => setSortOption(event.target.value)}>
                    <option value="featured">Featured</option>
                    <option value="price-low-high">Price: Low to High</option>
                    <option value="price-high-low">Price: High to Low</option>
                    <option value="name-a-z">Name: A to Z</option>
                </select>
            </div>

            <p className="result-count">
                Showing <strong>{totalResults}</strong> {totalResults === 1 ? "item" : "items"}
            </p>
        </div>
    );
}
