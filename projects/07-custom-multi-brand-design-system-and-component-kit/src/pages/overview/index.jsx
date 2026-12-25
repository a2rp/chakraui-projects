import { Link } from "react-router-dom";
import { Badge, Box, Button, Card, Flex, Grid, Heading, HStack, Text } from "@chakra-ui/react";
import { ArrowRight, Blocks, Braces, Contrast, Layers3, SwatchBook } from "lucide-react";
import { useBrandTheme } from "../../theme/useBrandTheme";
import { createScale } from "../../theme/palette";
import BrandPanel from "../../components/BrandPanel";
import styles from "./styles.module.css";

const featureCards = [
    { icon: SwatchBook, title: "Token foundation", detail: "A shared token language for color, type, spacing, shape, and motion." },
    { icon: Blocks, title: "Recipes", detail: "Component variants built with Chakra's recipe and slot recipe APIs." },
    { icon: Contrast, title: "Semantic modes", detail: "Meaningful colors adapt across light and dark without changing components." },
];

const OverviewPage = () => {
    const { activeBrand } = useBrandTheme();
    const scale = createScale(activeBrand.color);

    return (
        <div className={styles.page}>
            <section className={styles.hero}>
                <div className={styles.heroText}>
                    <div className={styles.eyebrow}><span /> DESIGN SYSTEM / v1.0</div>
                    <Heading as="h1" className={styles.title}>A system built around <em>your brand.</em></Heading>
                    <Text className={styles.subtitle}>A practical component kit with multi-brand tokens, adaptive color modes, and reusable recipes powered by Chakra UI v3.</Text>
                    <HStack gap="3" className={styles.heroActions}>
                        <Button asChild size="lg" color="brand.contrast"><Link to="/brand-studio">Open brand studio <ArrowRight size={16} /></Link></Button>
                        <Button asChild size="lg" variant="outline"><Link to="/component-kit">Explore components</Link></Button>
                    </HStack>
                    <HStack className={styles.heroMeta} gap="5">
                        <span><i /> Chakra UI v3</span><span>3 brand presets</span><span>Light and dark</span>
                    </HStack>
                </div>
                <BrandPanel className={styles.heroPanel}>
                    <Flex justify="space-between" align="flex-start" mb="7">
                        <Box><Text className={styles.panelKicker}>ACTIVE BRAND</Text><Heading as="h2" className={styles.brandName}>{activeBrand.name}</Heading></Box>
                        <Badge variant="subtle" colorPalette="green">Ready to use</Badge>
                    </Flex>
                    <div className={styles.tokenStrip}>
                        {Object.entries(scale).map(([step, color]) => <div className={styles.token} key={step}><span style={{ background: color }} /><small>{step}</small></div>)}
                    </div>
                    <Flex className={styles.paletteCaption} justify="space-between" mt="4"><Text>Brand color scale</Text><code>{activeBrand.color.toUpperCase()}</code></Flex>
                    <div className={styles.previewRule} />
                    <div className={styles.previewControls}><Button size="sm">Primary action</Button><Button size="sm" variant="outline">Secondary</Button><Badge variant="subtle">New tokens</Badge></div>
                </BrandPanel>
            </section>

            <BrandPanel className={styles.foundation}>
                <div className={styles.sectionHeading}><div><Text className={styles.eyebrow}>THE FOUNDATION</Text><Heading as="h2">One language. Three layers.</Heading></div><Text>Tokens set the rules. Recipes shape components. Semantic modes keep the system consistent.</Text></div>
                <Grid className={styles.featureGrid}>
                    {featureCards.map(({ icon: Icon, title, detail }, index) => <Card.Root key={title} className={styles.featureCard}>
                        <Card.Body>
                            <div className={styles.featureTop}><span className={styles.featureIcon}><Icon size={17} /></span><code>0{index + 1}</code></div>
                            <Heading as="h3">{title}</Heading><Text>{detail}</Text>
                        </Card.Body>
                    </Card.Root>)}
                </Grid>
            </BrandPanel>

            <Grid className={styles.bottomGrid}>
                <Card.Root className={styles.smallCard}><Card.Body><span className={styles.smallIcon}><Braces size={18} /></span><Heading as="h3">Designed to scale</Heading><Text>Use `createSystem` to share decisions across every screen and brand.</Text><Button asChild variant="ghost" size="sm"><Link to="/brand-studio">Explore tokens <ArrowRight size={14} /></Link></Button></Card.Body></Card.Root>
                <Card.Root className={styles.smallCard}><Card.Body><span className={styles.smallIcon}><Layers3 size={18} /></span><Heading as="h3">Ready to compose</Heading><Text>See button recipes, slot recipes, and custom Chakra factory primitives together.</Text><Button asChild variant="ghost" size="sm"><Link to="/component-kit">View component kit <ArrowRight size={14} /></Link></Button></Card.Body></Card.Root>
            </Grid>
        </div>
    );
};

export default OverviewPage;
