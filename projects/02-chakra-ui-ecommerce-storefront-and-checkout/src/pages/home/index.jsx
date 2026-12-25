import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Container, Heading, HStack, Link, SimpleGrid, Text } from "@chakra-ui/react";
import { ArrowRight, ArrowUpRight, Leaf, PackageCheck, Sparkles } from "lucide-react";
import ProductCard from "../../components/productCard";
import { products } from "../../data/products";

const collections = [
    { name: "For the home", detail: "Small comforts, considered." , to: "/shop?category=home", image: products[2].image },
    { name: "For the everyday", detail: "Good things to take along.", to: "/shop?category=accessories", image: products[0].image },
    { name: "Easy layers", detail: "Wear well, wear often.", to: "/shop?category=apparel", image: products[1].image },
];

const Home = () => (
    <>
        <Container maxW="1280px" px={{ base: 4, md: 8 }}>
            <section className="home-hero">
                <Box className="hero-copy">
                    <Text className="eyebrow"><Sparkles size={14} /> GOOD THINGS, WELL CHOSEN</Text>
                    <Heading as="h1">Make room for<br /><em>the everyday.</em></Heading>
                    <Text className="hero-description">A thoughtful collection of useful things for your home, your plans, and all the small moments in between.</Text>
                    <HStack gap={3} wrap="wrap" mt={7}>
                        <Button asChild className="primary-button hero-button"><RouterLink to="/shop">Explore the collection <ArrowRight size={17} /></RouterLink></Button>
                        <Link as={RouterLink} to="/about" className="text-link">A little about us <ArrowUpRight size={15} /></Link>
                    </HStack>
                    <HStack className="hero-proof" gap={5} mt={10}>
                        <span><Leaf size={15} /> Considered materials</span><span><PackageCheck size={15} /> Packed with care</span>
                    </HStack>
                </Box>
                <Box className="hero-visual">
                    <img src={products[2].image} alt="Hand-finished ceramic vase in a softly lit home" />
                    <Box className="hero-caption"><Text>THE SLOW HOME EDIT</Text><Text>Pieces for a softer landing.</Text></Box>
                    <span className="hero-stamp">made<br />to stay</span>
                </Box>
            </section>
            <section className="collection-section">
                <div className="section-heading"><div><Text className="eyebrow">SHOP BY MOOD</Text><Heading as="h2">A good place to start</Heading></div><Link as={RouterLink} to="/shop" className="section-link">See everything <ArrowRight size={15} /></Link></div>
                <SimpleGrid columns={{ base: 1, sm: 3 }} gap={4}>
                    {collections.map((collection, index) => (
                        <Link key={collection.name} as={RouterLink} to={collection.to} className={`collection-tile collection-tile-${index + 1}`}>
                            <img src={collection.image} alt="" loading="lazy" />
                            <span className="collection-overlay" />
                            <span className="collection-copy"><strong>{collection.name}</strong><small>{collection.detail}</small><span className="collection-arrow"><ArrowUpRight size={18} /></span></span>
                        </Link>
                    ))}
                </SimpleGrid>
            </section>
            <section className="featured-section">
                <div className="section-heading"><div><Text className="eyebrow">THE LITTLE THINGS, LOVED A LOT</Text><Heading as="h2">Community favorites</Heading></div><Link as={RouterLink} to="/shop?sort=popular" className="section-link">Shop bestsellers <ArrowRight size={15} /></Link></div>
                <SimpleGrid columns={{ base: 2, md: 3, lg: 4 }} gap={{ base: 3, md: 5 }}>
                    {[products[0], products[2], products[3], products[5]].map((product) => <ProductCard key={product.id} product={product} compact />)}
                </SimpleGrid>
            </section>
            <section className="home-note">
                <Text className="eyebrow">A SMALLER, BETTER WAY TO SHOP</Text>
                <Heading as="h2">Keep what you love.<br /><em>Choose what lasts.</em></Heading>
                <Text>We look for useful design, honest materials and pieces that earn their spot in your everyday.</Text>
                <Button asChild variant="outline" className="outline-button"><RouterLink to="/about">Our approach <ArrowRight size={16} /></RouterLink></Button>
            </section>
        </Container>
    </>
);

export default Home;
