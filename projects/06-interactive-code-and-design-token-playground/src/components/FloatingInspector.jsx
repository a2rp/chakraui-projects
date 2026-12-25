import { useState } from "react";
import { FloatingPanel, Portal } from "@chakra-ui/react";
import { Check, Pipette, SlidersHorizontal, X } from "lucide-react";
import { useStudio } from "../context/useStudio";
import { presets } from "../data/tokens";
import styles from "./FloatingInspector.module.css";

const FloatingInspector = () => {
    const { brand, setBrand, radius, setRadius } = useStudio();
    const [saved, setSaved] = useState(false);

    return (
        <FloatingPanel.Root defaultOpen={false} size={{ width: "286px" }}>
            <FloatingPanel.Trigger className={styles.trigger} aria-label="Open theme inspector"><SlidersHorizontal size={17} /><span>Theme inspector</span></FloatingPanel.Trigger>
            <Portal>
                <FloatingPanel.Positioner>
                    <FloatingPanel.Content className={styles.panel}>
                        <FloatingPanel.Header className={styles.header}><FloatingPanel.DragTrigger className={styles.drag}><Pipette size={15} /><FloatingPanel.Title>Quick inspector</FloatingPanel.Title></FloatingPanel.DragTrigger><FloatingPanel.CloseTrigger className={styles.close} aria-label="Close inspector"><X size={15} /></FloatingPanel.CloseTrigger></FloatingPanel.Header>
                        <FloatingPanel.Body className={styles.body}>
                            <p>Adjust the active studio theme.</p>
                            <label className={styles.colorField}>Brand color <span><input aria-label="Quick brand color" type="color" value={brand} onChange={(event) => setBrand(event.target.value)} />{brand.toUpperCase()}</span></label>
                            <div className={styles.presets}>{presets.map((item) => <button key={item.id} type="button" title={item.name} aria-label={`Use ${item.name} preset`} onClick={() => setBrand(item.color)} style={{ background: item.color }}>{brand === item.color && <Check size={13} />}</button>)}</div>
                            <label className={styles.radiusLabel}>Corner radius<select value={radius} onChange={(event) => setRadius(event.target.value)}><option>8px</option><option>12px</option><option>16px</option><option>24px</option></select></label>
                            {saved && <span className={styles.saved}>Saved automatically</span>}
                            <button className={styles.done} onClick={() => { setSaved(true); window.setTimeout(() => setSaved(false), 1300); }}>Done</button>
                        </FloatingPanel.Body>
                        <FloatingPanel.ResizeTriggers axes={["e", "s", "se"]} />
                    </FloatingPanel.Content>
                </FloatingPanel.Positioner>
            </Portal>
        </FloatingPanel.Root>
    );
};

export default FloatingInspector;
