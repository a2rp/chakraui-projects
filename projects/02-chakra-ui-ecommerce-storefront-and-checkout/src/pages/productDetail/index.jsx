import { useState } from "react";
import { Link as RouterLink, useParams } from "react-router-dom";
import { Box, Button, Container, Heading, HStack, Link, SimpleGrid, Text } from "@chakra-ui/react";
import { ArrowLeft, ArrowRight, Check, Heart, Minus, Plus, ShieldCheck, Star, Truck } from "lucide-react";
import ProductCard from "../../components/productCard";
import { useStore } from "../../context/StoreContext";
import { formatPrice, getProduct, products } from "../../data/products";

const ProductDetail = () => {
    const { slug } = useParams();
    const product = getProduct(slug);
    const { addToCart, wishlist, toggleWishlist } = useStore();
    const [color, setColor] = useState(product?.colors[0] ?? "");
    const [size, setSize] = useState(product?.sizes[0] ?? "");
    const [quantity, setQuantity] = useState(1);
    const [added, setAdded] = useState(false);
    const saved = product ? wishlist.includes(product.id) : false;

    if (!product) return <Container maxW="1280px" py={20}><Box className="empty-state"><Heading as="h1" size="lg">We couldn’t find that piece.</Heading><Link as={RouterLink} to="/shop" className="section-link">Back to the collection <ArrowRight size={15} /></Link></Box></Container>;

    const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);

    const handleAdd = () => {
        addToCart(product, { color, size, quantity });
        setAdded(true);
        window.setTimeout(() => setAdded(false), 2200);
    };

    return (
        <Container maxW="1280px" px={{ base: 4, md: 8 }} py={{ base: 7, md: 11 }}>
            <Link as={RouterLink} to="/shop" className="back-link"><ArrowLeft size={15} /> Back to the collection</Link>
            <div className="product-detail-grid">
                <Box className="detail-gallery"><div className="detail-main-image"><img src={product.image} alt={product.name} /></div><div className="detail-image-caption"><Text>{product.material}</Text><Text>Thoughtfully selected by Northstar</Text></div></Box>
                <Box className="detail-info">
                    <Text className="eyebrow">{product.categoryLabel.toUpperCase()} · {product.badge.toUpperCase()}</Text>
                    <Heading as="h1">{product.name}</Heading>
                    <HStack className="detail-rating" gap={1}><Star size={14} fill="currentColor" /><Text>{product.rating}</Text><Text>·</Text><Text>{product.reviews} notes</Text></HStack>
                    <div className="detail-price-row"><Text className="detail-price">{formatPrice(product.price)}</Text>{product.compareAt && <Text className="compare-price">{formatPrice(product.compareAt)}</Text>}{product.compareAt && <span className="save-label">A little less today</span>}</div>
                    <Text className="detail-description">{product.description}</Text>
                    <div className="detail-option"><Text className="detail-label">Color <strong>{color}</strong></Text><div className="color-options">{product.colors.map((option, index) => <button key={option} className={color === option ? "color-chip selected" : "color-chip"} onClick={() => setColor(option)} aria-label={`Choose ${option}`}><span style={{ "--swatch": ["#c7b99e", "#73836d", "#303632", "#ddd6c8", "#a7654d"][index % 5] }} />{option}</button>)}</div></div>
                    {product.sizes.length > 0 && <div className="detail-option"><Text className="detail-label">Size <strong>{size}</strong></Text><div className="size-options">{product.sizes.map((option) => <button key={option} className={size === option ? "size-chip selected" : "size-chip"} onClick={() => setSize(option)}>{option}</button>)}</div></div>}
                    <div className="detail-buy-row"><div className="quantity-control"><button onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity"><Minus size={14} /></button><span>{quantity}</span><button onClick={() => setQuantity((value) => Math.min(product.stock, value + 1))} aria-label="Increase quantity"><Plus size={14} /></button></div><Button onClick={handleAdd} className="primary-button add-to-bag">{added ? <><Check size={17} /> Added to your bag</> : "Add to bag"}</Button><Button className={saved ? "wishlist-detail saved" : "wishlist-detail"} variant="outline" onClick={() => toggleWishlist(product.id)} aria-pressed={saved} aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}><Heart size={18} fill={saved ? "currentColor" : "none"} /></Button></div>
                    <Text className="stock-note"><span className={product.stock < 10 ? "stock-dot low" : "stock-dot"} />{product.stock < 10 ? `Only ${product.stock} left in this small batch` : "In stock and ready to find a home"}</Text>
                    <div className="detail-promises"><span><Truck size={17} /> Free shipping over $75</span><span><ShieldCheck size={17} /> 30-day easy returns</span></div>
                    <div className="detail-accordions"><details open><summary>What makes it special</summary><ul>{product.details.map((detail) => <li key={detail}>{detail}</li>)}</ul></details><details><summary>Care & materials</summary><p>Made with {product.material.toLowerCase()}. Please refer to the care label and product notes for the best way to keep it in good shape.</p></details></div>
                </Box>
            </div>
            {related.length > 0 && <section className="detail-related"><div className="section-heading"><div><Text className="eyebrow">GOOD COMPANY</Text><Heading as="h2">You may also like</Heading></div><Link as={RouterLink} to={`/shop?category=${product.category}`} className="section-link">More in {product.categoryLabel} <ArrowRight size={15} /></Link></div><SimpleGrid columns={{ base: 2, md: 4 }} gap={{ base: 3, md: 5 }}>{related.map((item) => <ProductCard key={item.id} product={item} compact />)}</SimpleGrid></section>}
        </Container>
    );
};

export default ProductDetail;
