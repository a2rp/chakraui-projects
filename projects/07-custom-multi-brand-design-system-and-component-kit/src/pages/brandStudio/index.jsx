import { useState } from "react";
import { Badge, Button, Card, Flex, Grid, Heading, HStack, Text, VStack } from "@chakra-ui/react";
import { Check, Copy, Moon, Palette, Sun } from "lucide-react";
import { useBrandTheme } from "../../theme/useBrandTheme";
import { createScale } from "../../theme/palette";
import styles from "./styles.module.css";

const BrandStudioPage = () => {
    const { brands, activeBrand, setBrand, mode, toggleMode } = useBrandTheme();
    const [copied, setCopied] = useState(false);
    const scale = createScale(activeBrand.color);
    const snippet = `const config = defineConfig({\n  theme: {\n    tokens: {\n      colors: {\n        brand: {\n${Object.entries(scale).map(([step, value]) => `          ${step}: { value: "${value}" },`).join("\n")}\n        },\n      },\n    },\n    semanticTokens: {\n      colors: {\n        "brand.solid": { value: { _light: "{colors.brand.600}", _dark: "{colors.brand.400}" } },\n        "brand.soft": { value: { _light: "{colors.brand.50}", _dark: "{colors.brand.900}" } },\n      },\n    },\n  },\n});`;

    const copyConfig = async () => {
        try {
            await navigator.clipboard.writeText(snippet);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1600);
        } catch {
            setCopied(false);
        }
    };

    return (
        <div className={styles.page}>
            <div className={styles.pageHeading}>
                <div><Text className={styles.eyebrow}><Palette size={13} /> TOKEN WORKSPACE</Text><Heading as="h1">Brand studio</Heading><Text className={styles.subtitle}>Tune the active palette and preview the semantic tokens your components consume.</Text></div>
                <Button variant="outline" onClick={toggleMode}>{mode === "light" ? <Moon size={15} /> : <Sun size={15} />}{mode === "light" ? "Dark mode" : "Light mode"}</Button>
            </div>

            <section className={styles.section} aria-labelledby="brand-presets-title">
                <div className={styles.sectionHead}><div><Heading as="h2" id="brand-presets-title">Brand presets</Heading><Text>Switch the same system across product identities.</Text></div><Badge variant="subtle">{brands.length} brands</Badge></div>
                <Grid className={styles.brandGrid}>
                    {brands.map((brand) => <button key={brand.id} type="button" className={`${styles.brandCard} ${activeBrand.id === brand.id ? styles.brandCardActive : ""}`} onClick={() => setBrand(brand.id)} aria-pressed={activeBrand.id === brand.id}>
                        <span className={styles.brandDot} style={{ background: brand.color }}>{activeBrand.id === brand.id && <Check size={14} />}</span>
                        <span className={styles.brandInfo}><strong>{brand.name}</strong><small>{brand.description} theme</small></span>
                        <code>{brand.color}</code>
                    </button>)}
                </Grid>
            </section>

            <Card.Root className={styles.section}>
                <Card.Body>
                    <div className={styles.sectionHead}><div><Heading as="h2">Brand color scale</Heading><Text>Ten shades generated from the active brand color.</Text></div><code className={styles.activeHex}>{activeBrand.color.toUpperCase()}</code></div>
                    <div className={styles.scaleGrid}>
                        {Object.entries(scale).map(([step, color]) => <div className={styles.scaleToken} key={step}><span className={styles.swatch} style={{ background: color }} /><div><strong>{step}</strong><code>{color.toUpperCase()}</code></div></div>)}
                    </div>
                </Card.Body>
            </Card.Root>

            <Grid className={styles.previewGrid}>
                <Card.Root className={styles.section}><Card.Body>
                    <div className={styles.sectionHead}><div><Heading as="h2">Semantic colors</Heading><Text>Use meaning instead of hard-coded shade numbers.</Text></div></div>
                    <VStack align="stretch" gap="0">
                        {[{ name: "brand.solid", bg: "var(--chakra-colors-brand-solid)", note: "Primary actions" }, { name: "brand.soft", bg: "var(--chakra-colors-brand-soft)", note: "Quiet emphasis" }, { name: "canvas", bg: "var(--chakra-colors-canvas)", note: "App background" }, { name: "panel", bg: "var(--chakra-colors-panel)", note: "Surfaces and cards" }].map((item) => <div key={item.name} className={styles.semanticRow}><span className={styles.semanticSwatch} style={{ background: item.bg }} /><div><strong>{item.name}</strong><small>{item.note}</small></div><code>{item.name.startsWith("brand") ? activeBrand.color.toUpperCase() : mode}</code></div>)}
                    </VStack>
                </Card.Body></Card.Root>
                <Card.Root className={styles.section}><Card.Body>
                    <div className={styles.sectionHead}><div><Heading as="h2">Token configuration</Heading><Text>Copy this active brand scale into a Chakra system.</Text></div><Button size="sm" onClick={copyConfig}>{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? "Copied" : "Copy config"}</Button></div>
                    <pre className={styles.code}><code>{snippet}</code></pre>
                </Card.Body></Card.Root>
            </Grid>

            <Card.Root className={styles.livePreview}><Card.Body>
                <Flex align="center" justify="space-between" gap="4" className={styles.previewHeader}><div><Text className={styles.eyebrow}>LIVE PREVIEW</Text><Heading as="h2">{activeBrand.name} brand in {mode} mode</Heading></div><Badge variant="subtle" colorPalette="green">Synced</Badge></Flex>
                <div className={styles.previewSurface}>
                    <div><Text className={styles.previewOverline}>NORTHSTAR / CONTROL PANEL</Text><Heading as="h3">Your workspace, on brand.</Heading><Text>Tokens and semantic colors update together when you switch identities.</Text></div>
                    <HStack gap="2"><Button>Continue</Button><Button variant="outline">View system</Button></HStack>
                </div>
            </Card.Body></Card.Root>
        </div>
    );
};

export default BrandStudioPage;
