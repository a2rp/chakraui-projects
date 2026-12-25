import { useState } from "react";
import { ColorPicker as ChakraColorPicker, Portal, parseColor } from "@chakra-ui/react";
import { Pipette } from "lucide-react";
import { normalizeBrandColor } from "../data/tokens";
import styles from "./ColorControl.module.css";

const ColorControl = ({ value, onChange }) => {
    const [draft, setDraft] = useState(value);
    const [previousValue, setPreviousValue] = useState(value);
    const normalized = /^#[\da-f]{6}$/i.test(draft) ? draft : value;

    if (previousValue !== value) {
        setPreviousValue(value);
        setDraft(value);
    }

    return (
        <div className={styles.wrap}>
            <label className={styles.label} htmlFor="brand-hex">Brand color</label>
            <div className={styles.control}>
                <ChakraColorPicker.Root value={parseColor(value)} onValueChange={({ valueAsString }) => { const hex = normalizeBrandColor(valueAsString, value); onChange(hex); setDraft(hex); }}>
                    <ChakraColorPicker.HiddenInput />
                    <ChakraColorPicker.Control>
                        <ChakraColorPicker.Trigger className={styles.pickerTrigger} aria-label="Open brand color picker">
                            <ChakraColorPicker.ValueSwatch className={styles.valueSwatch} />
                            <Pipette size={15} />
                        </ChakraColorPicker.Trigger>
                    </ChakraColorPicker.Control>
                    <Portal>
                        <ChakraColorPicker.Positioner>
                            <ChakraColorPicker.Content className={styles.pickerContent}>
                                <ChakraColorPicker.Area className={styles.area}><ChakraColorPicker.AreaBackground /><ChakraColorPicker.AreaThumb /></ChakraColorPicker.Area>
                                <ChakraColorPicker.ChannelSlider channel="hue" className={styles.hueSlider}><ChakraColorPicker.ChannelSliderTrack /><ChakraColorPicker.ChannelSliderThumb /></ChakraColorPicker.ChannelSlider>
                                <ChakraColorPicker.ChannelInput channel="hex" className={styles.channelInput} />
                            </ChakraColorPicker.Content>
                        </ChakraColorPicker.Positioner>
                    </Portal>
                </ChakraColorPicker.Root>
                <input id="brand-hex" className={styles.hexInput} value={draft} onChange={(event) => { const next = event.target.value; setDraft(next); if (/^#[\da-f]{6}$/i.test(next)) onChange(next); }} aria-label="Brand hex color" spellCheck="false" />
                <span className={styles.colorSample} style={{ backgroundColor: normalized }} />
            </div>
        </div>
    );
};

export default ColorControl;
