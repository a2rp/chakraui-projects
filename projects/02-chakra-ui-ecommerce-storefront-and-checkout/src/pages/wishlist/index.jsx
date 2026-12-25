import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Container, Heading, Link, SimpleGrid, Text } from "@chakra-ui/react";
import { ArrowRight, Heart } from "lucide-react";
import ProductCard from "../../components/productCard";
import { useStore } from "../../context/StoreContext";
import { products } from "../../data/products";

const Wishlist = () => {
    const { wishlist } = useStore();
    const savedProducts = products.filter((product) => wishlist.includes(product.id));
    return (
        <Container maxW="1280px" px={{ base: 4, md: 8 }} py={{ base: 9, md: 14 }}>
            <Text className="eyebrow">KEEP THE GOOD ONES CLOSE</Text>
            <div className="wishlist-heading"><div><Heading as="h1">Your saved things</Heading><Text>{savedProducts.length} {savedProducts.length === 1 ? "piece" : "pieces"} you’ve had your eye on.</Text></div><Link as={RouterLink} to="/shop" className="section-link">Back to shopping <ArrowRight size={15} /></Link></div>
            {savedProducts.length ? <SimpleGrid columns={{ base: 2, md: 3, lg: 4 }} gap={{ base: 3, md: 5 }}>{savedProducts.map((product) => <ProductCard key={product.id} product={product} />)}</SimpleGrid> : <Box className="empty-state wishlist-empty"><span className="empty-icon"><Heart size={20} /></span><Heading as="h2" size="md">Your wishlist is still open.</Heading><Text>Tap the little heart on anything you like, and we’ll keep it here for you.</Text><Button asChild className="primary-button"><RouterLink to="/shop">Find something lovely <ArrowRight size={16} /></RouterLink></Button></Box>}
        </Container>
    );
};

export default Wishlist;
