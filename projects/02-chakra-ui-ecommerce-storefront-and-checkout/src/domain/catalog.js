export const filterProducts = (items, { category = "all", query = "", priceCap = "all", topRated = false, sort = "featured" } = {}) => {
    let result = items.filter((product) => {
        const matchesCategory = category === "all" || product.category === category;
        const matchesQuery = `${product.name} ${product.categoryLabel} ${product.description}`.toLowerCase().includes(query.trim().toLowerCase());
        const matchesPrice = priceCap === "all" || product.price <= Number(priceCap);
        const matchesRating = !topRated || product.rating >= 4.8;
        return matchesCategory && matchesQuery && matchesPrice && matchesRating;
    });
    if (sort === "price-low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "price-high") result = [...result].sort((a, b) => b.price - a.price);
    if (sort === "popular") result = [...result].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    return result;
};
