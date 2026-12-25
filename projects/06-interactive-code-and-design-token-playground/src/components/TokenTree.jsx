import { useState } from "react";
import { ChevronDown, ChevronRight, FileCode2, Folder, Hash, Palette, Radius } from "lucide-react";
import styles from "./TokenTree.module.css";

const TokenTree = () => {
    const [open, setOpen] = useState({ colors: true, brand: true });
    const [selected, setSelected] = useState("brand.500");
    const toggle = (name) => setOpen((current) => ({ ...current, [name]: !current[name] }));

    return (
        <nav className={styles.tree} aria-label="Theme code sections">
            <div className={styles.treeHeader}><span>EXPLORER</span><FileCode2 size={13} /></div>
            <div className={styles.fileRoot}><FileCode2 size={14} /> theme.ts</div>
            <button className={styles.branch} onClick={() => toggle("colors")} aria-expanded={open.colors}>{open.colors ? <ChevronDown size={13} /> : <ChevronRight size={13} />}<Folder size={14} />colors</button>
            {open.colors && <div className={styles.children}>
                <button className={styles.branch} onClick={() => toggle("brand")} aria-expanded={open.brand}>{open.brand ? <ChevronDown size={13} /> : <ChevronRight size={13} />}<Folder size={14} />brand</button>
                {open.brand && <div className={styles.shades}>{[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((shade) => <button type="button" key={shade} className={`${styles.leaf} ${selected === `brand.${shade}` ? styles.selected : ""}`} onClick={() => setSelected(`brand.${shade}`)}><Hash size={12} />{shade}</button>)}</div>}
            </div>}
            <button type="button" className={`${styles.file} ${selected === "radii.card" ? styles.selected : ""}`} onClick={() => setSelected("radii.card")}><Radius size={14} />radii.card</button>
            <button type="button" className={`${styles.file} ${selected === "semanticTokens" ? styles.selected : ""}`} onClick={() => setSelected("semanticTokens")}><Palette size={14} />semanticTokens</button>
            <div className={styles.treeFooter}>theme.ts <span>UTF-8</span></div>
        </nav>
    );
};

export default TokenTree;
