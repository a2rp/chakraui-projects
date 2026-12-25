import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Heading, HStack, Link, Text } from "@chakra-ui/react";
import { ArrowUpRight, Star } from "lucide-react";
import { formatPrice } from "../../data/products";

const ProductCard = ({ product, compact = false }) => (
    <Box className={`product-card${compact ? " product-card-compact" : ""}`}>
        <Link as={RouterLink} to={`/product/${product.slug}`} className="product-image-link" aria-label={`View ${product.name}`}>
            <Box className="product-image-wrap">
                <img src={product.image} alt={product.name} loading="lazy" />
                <span className="product-badge">{product.badge}</span>
            </Box>
        </Link>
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
    </Box>
);

export default ProductCard;
