import { useState } from "react";
import { chakra, Input, Button, Card, Grid, Heading, HStack, Text, useRecipe, VStack } from "@chakra-ui/react";
import { Check, MousePointer2, Sparkles } from "lucide-react";
import { useBrandTheme } from "../../theme/useBrandTheme";
import BrandPanel from "../../components/BrandPanel";
import styles from "./styles.module.css";

const RecipeBadge = ({ tone, children }) => {
    const recipe = useRecipe({ key: "badge" });
    return <chakra.span className={styles.recipeBadge} css={recipe({ tone })}>{children}</chakra.span>;
};

const ComponentKitPage = () => {
    const { activeBrand } = useBrandTheme();
    const [notice, setNotice] = useState("Ready to ship");
    return (
        <div className={styles.page}>
            <div className={styles.pageHeading}>
                <div><Text className={styles.eyebrow}><Sparkles size={13} /> COMPONENT LIBRARY</Text><Heading as="h1">Component kit</Heading><Text className={styles.subtitle}>Reusable variants composed from design tokens, recipes, slot recipes, and custom factory primitives.</Text></div>
                <RecipeBadge tone="brand">Active brand: {activeBrand.name}</RecipeBadge>
            </div>

            <Grid className={styles.topGrid}>
                <Card.Root className={styles.demoCard}><Card.Header><div className={styles.cardTitle}><div><Text className={styles.cardKicker}>01 / DEFINE RECIPE</Text><Heading as="h2">Button variants</Heading></div><code>button.recipe</code></div></Card.Header><Card.Body>
                    <Text className={styles.cardDescription}>Variants share one shape and focus treatment while their intent stays clear.</Text>
                    <div className={styles.variantRow}><Button>Solid</Button><Button variant="subtle">Subtle</Button><Button variant="outline">Outline</Button><Button variant="ghost">Ghost</Button></div>
                    <div className={styles.sizeRow}><Button size="sm">Compact</Button><Button size="md">Regular</Button><Button size="lg">Comfortable</Button></div>
                </Card.Body></Card.Root>
                <Card.Root className={styles.demoCard}><Card.Header><div className={styles.cardTitle}><div><Text className={styles.cardKicker}>02 / SEMANTIC FEEDBACK</Text><Heading as="h2">Status badges</Heading></div><code>badge.recipe</code></div></Card.Header><Card.Body>
                    <Text className={styles.cardDescription}>A semantic tone describes meaning, and the active brand controls emphasis.</Text>
                    <div className={styles.badgeRow}><RecipeBadge tone="brand">In review</RecipeBadge><RecipeBadge tone="success">Approved</RecipeBadge><RecipeBadge tone="warning">Needs attention</RecipeBadge><RecipeBadge tone="danger">Blocked</RecipeBadge></div>
                    <div className={styles.statusMessage}><span />{notice}</div>
                </Card.Body></Card.Root>
            </Grid>

            <Grid className={styles.bottomGrid}>
                <Card.Root className={styles.demoCard}><Card.Header><div className={styles.cardTitle}><div><Text className={styles.cardKicker}>03 / FIELD RECIPE</Text><Heading as="h2">Form controls</Heading></div><code>input.recipe</code></div></Card.Header><Card.Body>
                    <Text className={styles.cardDescription}>Tokens keep labels, surfaces, and focus rings consistent with the selected brand.</Text>
                    <VStack align="stretch" gap="3" className={styles.formDemo}><label htmlFor="kit-name">Workspace name</label><Input id="kit-name" placeholder="Northstar Studio" /><label htmlFor="kit-email">Contact email</label><Input id="kit-email" type="email" placeholder="hello@example.com" /><Button onClick={() => setNotice("Workspace details saved")}>Save workspace</Button></VStack>
                </Card.Body></Card.Root>

                <Card.Root className={styles.demoCard}><Card.Header><div className={styles.cardTitle}><div><Text className={styles.cardKicker}>04 / DEFINE SLOT RECIPE</Text><Heading as="h2">Compound card</Heading></div><code>card.slots</code></div></Card.Header><Card.Body>
                    <Text className={styles.cardDescription}>A slot recipe styles the root, header, body, and footer together.</Text>
                    <Card.Root className={styles.nestedCard}><Card.Header><HStack justify="space-between" width="100%"><strong>Brand guidelines</strong><RecipeBadge tone="success"><Check size={11} /> Published</RecipeBadge></HStack></Card.Header><Card.Body><Text>Shared colors, type, and interaction rules for the Northstar team.</Text></Card.Body><Card.Footer><Button size="sm" variant="outline" onClick={() => setNotice("Guidelines opened")}>Open guidelines <MousePointer2 size={13} /></Button><Text>Updated today</Text></Card.Footer></Card.Root>
                </Card.Body></Card.Root>
            </Grid>

            <BrandPanel className={styles.factoryPanel}>
                <div className={styles.factoryHeading}><span className={styles.factoryIcon}><MousePointer2 size={16} /></span><div><Text className={styles.cardKicker}>05 / CHAKRA FACTORY</Text><Heading as="h2">A branded surface primitive</Heading><Text>Created with <code>chakra("section", baseStyles)</code> and semantic tokens.</Text></div></div>
                <div className={styles.factorySamples}><div><span className={styles.dot} />Extends the shared system</div><div><span className={styles.dot} />Responds to brand and color mode</div><div><span className={styles.dot} />Keeps composition simple</div></div>
            </BrandPanel>
        </div>
    );
};

export default ComponentKitPage;
