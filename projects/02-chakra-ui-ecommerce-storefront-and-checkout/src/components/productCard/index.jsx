import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Heading, HStack, Link, Text } from "@chakra-ui/react";
import { ArrowUpRight, Heart, Star } from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { formatPrice } from "../../data/products";

const ProductCard = ({ product, compact = false }) => (
    <ProductCardContent product={product} compact={compact} />
);

const ProductCardContent = ({ product, compact }) => {
    const { wishlist, toggleWishlist } = useStore();
    const saved = wishlist.includes(product.id);
    return <Box className={`product-card${compact ? " product-card-compact" : ""}`}>
        <Box className="product-image-wrap">
            <Link as={RouterLink} to={`/product/${product.slug}`} className="product-image-link" aria-label={`View ${product.name}`}>
                <img src={product.image} alt={product.name} loading="lazy" />
                <span className="product-badge">{product.badge}</span>
            </Link>
            <button className={saved ? "wishlist-heart saved" : "wishlist-heart"} onClick={() => toggleWishlist(product.id)} aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`} aria-pressed={saved}><Heart size={17} fill={saved ? "currentColor" : "none"} /></button>
        </Box>
        <Box className="product-card-content">
            <HStack justify="space-between" align="start" gap={2}>
                <Box minW={0}>
                    <Text className="product-category">{product.categoryLabel}</Text>
                    <Heading as="h3" size="sm" className="product-name"><Link as={RouterLink} to={`/product/${product.slug}`}>{product.name}</Link></Heading>
                </Box>
                <Text className="product-price">{formatPrice(product.price)}</Text>
            </HStack>
            <HStack className="product-rating" gap={1} mt={2}>
                <Star size={13} fill="currentColor" /><Text>{product.rating}</Text><Text className="rating-count">({product.reviews})</Text>
            </HStack>
            {!compact && <Button asChild className="card-quick-link" variant="outline" size="sm"><RouterLink to={`/product/${product.slug}`}>Explore item <ArrowUpRight size={14} /></RouterLink></Button>}
        </Box>
    </Box>;
};

export default ProductCard;
