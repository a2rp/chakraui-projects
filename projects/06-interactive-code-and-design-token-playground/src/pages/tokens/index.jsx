import { useMemo, useState } from "react";
import { Check, Clipboard, Search, Sparkles } from "lucide-react";
import { Badge, Button } from "@chakra-ui/react";
import { useStudio } from "../../context/useStudio";
import { buildThemeCode, createPalette } from "../../data/tokens";
import CodeBlock from "../../components/CodeBlock";
import styles from "./styles.module.css";

const TokenRow = ({ label, value, description, onCopy, copied }) => (
    <div className={styles.tokenRow}><span className={styles.tokenSwatch} style={{ background: value }} /><div className={styles.tokenName}><strong>brand.{label}</strong><small>{description}</small></div><code>{value.toUpperCase()}</code><button type="button" onClick={() => onCopy(value)} aria-label={`Copy ${label} color`}>{copied === value ? <Check size={15} /> : <Clipboard size={15} />}</button></div>
);

const TokensPage = () => {
    const { brand, radius } = useStudio();
    const [query, setQuery] = useState("");
    const [copied, setCopied] = useState("");
    const palette = useMemo(() => createPalette(brand), [brand]);
    const code = useMemo(() => buildThemeCode(brand, radius), [brand, radius]);
    const rows = Object.entries(palette).filter(([step]) => `${step} brand.${step}`.includes(query.toLowerCase()));
    const copy = async (value) => {
        try { await navigator.clipboard.writeText(value); } catch { /* Clipboard can be unavailable in restricted contexts. */ }
        setCopied(value);
        window.setTimeout(() => setCopied(""), 1500);
    };

    return (
        <div className={styles.page}>
            <div className={styles.heading}><div><div className={styles.eyebrow}><Sparkles size={13} /> THEME FOUNDATION</div><h1>Token explorer</h1><p>Inspect, search, and copy the values powering your current brand theme.</p></div><Badge variant="subtle" colorPalette="purple" className={styles.currentBadge}><span style={{ background: brand }} />Current theme</Badge></div>
            <section className={styles.palettePanel}>
                <div className={styles.sectionHeading}><div><h2>Brand color scale</h2><p>Ten steps generated from your active brand color</p></div><div className={styles.search}><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Filter token..." aria-label="Filter color tokens" /></div></div>
                <div className={styles.swatchGrid}>{rows.length ? rows.map(([step, color]) => <button className={styles.swatch} key={step} type="button" onClick={() => copy(color)} aria-label={`Copy brand ${step} ${color}`}><span className={styles.swatchColor} style={{ background: color }}><span>{copied === color && <Check size={17} />}</span></span><strong>{step}</strong><code>{color.toUpperCase()}</code></button>) : <div className={styles.noResults}>No color tokens match that filter.</div>}</div>
            </section>
            <div className={styles.contentGrid}>
                <section className={styles.valuesPanel}><div className={styles.sectionHeading}><div><h2>Semantic values</h2><p>Common references used by components</p></div></div><div className={styles.tokenRows}><TokenRow label="solid" value={palette[500]} description="Primary actions and emphasis" onCopy={copy} copied={copied} /><TokenRow label="subtle" value={palette[100]} description="Soft tinted backgrounds" onCopy={copy} copied={copied} /><TokenRow label="muted" value={palette[300]} description="Quiet borders and decoration" onCopy={copy} copied={copied} /><TokenRow label="contrast" value={palette[900]} description="High contrast brand text" onCopy={copy} copied={copied} /></div></section>
                <section className={styles.codePanel}><div className={styles.sectionHeading}><div><h2>Theme configuration</h2><p>Generated from your Studio settings</p></div><Button className={styles.copyButton} size="xs" variant="outline" onClick={() => copy(code)}>{copied === code ? <Check size={13} /> : <Clipboard size={13} />}{copied === code ? "Copied" : "Copy"}</Button></div><CodeBlock code={code} language="tsx" /></section>
            </div>
        </div>
    );
};

export default TokensPage;
