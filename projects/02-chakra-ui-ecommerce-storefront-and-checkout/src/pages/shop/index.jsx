import { useMemo, useState } from "react";
import { Link as RouterLink, useSearchParams } from "react-router-dom";
import { Box, Button, Container, Heading, Input, Link, SimpleGrid, Text } from "@chakra-ui/react";
import { ArrowRight, Search, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "../../components/productCard";
import { categories, products } from "../../data/products";

const Shop = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [query, setQuery] = useState("");
    const [priceCap, setPriceCap] = useState("all");
    const [topRated, setTopRated] = useState(false);
    const activeCategory = searchParams.get("category") || "all";
    const sort = searchParams.get("sort") || "featured";

    const visibleProducts = useMemo(() => {
        let result = products.filter((product) => {
            const matchesCategory = activeCategory === "all" || product.category === activeCategory;
            const matchesQuery = `${product.name} ${product.categoryLabel} ${product.description}`.toLowerCase().includes(query.trim().toLowerCase());
            const matchesPrice = priceCap === "all" || product.price <= Number(priceCap);
            const matchesRating = !topRated || product.rating >= 4.8;
            return matchesCategory && matchesQuery && matchesPrice && matchesRating;
        });
        if (sort === "price-low") result = [...result].sort((a, b) => a.price - b.price);
        if (sort === "price-high") result = [...result].sort((a, b) => b.price - a.price);
        if (sort === "popular") result = [...result].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
        return result;
    }, [activeCategory, priceCap, query, sort, topRated]);

    const updateParam = (key, value, fallback) => {
        const next = new URLSearchParams(searchParams);
        if (value === fallback) next.delete(key);
        else next.set(key, value);
        setSearchParams(next, { replace: true });
    };

    const resetFilters = () => {
        setQuery("");
        setPriceCap("all");
        setTopRated(false);
        setSearchParams({}, { replace: true });
    };

    return (
        <Container maxW="1280px" px={{ base: 4, md: 8 }} py={{ base: 9, md: 14 }}>
            <Box className="shop-intro">
                <Box><Text className="eyebrow">THE NORTHSTAR COLLECTION</Text><Heading as="h1">Good things, <em>found here.</em></Heading><Text>Useful pieces, honest materials, and a little more thought in the details.</Text></Box>
                <Link as={RouterLink} to="/about" className="shop-story-link">How we choose <ArrowRight size={15} /></Link>
            </Box>
            <Box className="shop-toolbar">
                <div className="shop-search"><Search size={17} /><Input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the collection" aria-label="Search products" /></div>
                <label className="shop-select-label"><span>Sort by</span><select value={sort} onChange={(event) => updateParam("sort", event.target.value, "featured")} aria-label="Sort products"><option value="featured">Featured</option><option value="popular">Most loved</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label>
            </Box>
            <div className="shop-layout">
                <aside className="shop-sidebar">
                    <div className="filter-title"><SlidersHorizontal size={16} /><strong>Refine</strong>{(activeCategory !== "all" || priceCap !== "all" || topRated || query) && <button onClick={resetFilters}>Clear</button>}</div>
                    <div className="filter-group"><Text className="filter-label">Category</Text>{categories.map((category) => <button key={category.id} onClick={() => updateParam("category", category.id, "all")} className={activeCategory === category.id ? "filter-category selected" : "filter-category"}><span>{category.label}</span><small>{category.count}</small></button>)}</div>
                    <div className="filter-group"><Text className="filter-label">Price</Text><select className="filter-select" value={priceCap} onChange={(event) => setPriceCap(event.target.value)} aria-label="Maximum price"><option value="all">Any price</option><option value="40">Under $40</option><option value="80">Under $80</option><option value="120">Under $120</option></select></div>
                    <div className="filter-group"><Text className="filter-label">Customer notes</Text><label className="check-filter"><input type="checkbox" checked={topRated} onChange={(event) => setTopRated(event.target.checked)} /> <span>Highly rated (4.8+)</span></label></div>
                </aside>
                <div className="shop-results">
                    <div className="results-heading"><Text><strong>{visibleProducts.length}</strong> thoughtfully chosen {visibleProducts.length === 1 ? "piece" : "pieces"}</Text><Text className="result-note">Small batches. Good materials. Made to be used.</Text></div>
                    {visibleProducts.length ? <SimpleGrid columns={{ base: 2, md: 2, lg: 3 }} gap={{ base: 3, md: 5 }}>{visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}</SimpleGrid> : <Box className="empty-state"><span className="empty-icon"><Search size={20} /></span><Heading as="h2" size="md">Nothing found just yet</Heading><Text>Try a different search or clear a filter to see more of the collection.</Text><Button variant="outline" onClick={resetFilters}><X size={15} /> Clear filters</Button></Box>}
                </div>
            </div>
        </Container>
    );
};

export default Shop;
