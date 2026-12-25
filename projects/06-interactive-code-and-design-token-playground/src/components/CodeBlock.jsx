import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { ScrollArea } from "@chakra-ui/react";
import styles from "./CodeBlock.module.css";

const CodeBlock = ({ code, compact = false, language = "tsx" }) => {
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1600);
        } catch {
            const area = document.createElement("textarea");
            area.value = code;
            area.style.position = "fixed";
            area.style.opacity = "0";
            document.body.append(area);
            area.select();
            document.execCommand("copy");
            area.remove();
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1600);
        }
    };

    return (
        <div className={`${styles.block} ${compact ? styles.compact : ""}`}>
            <div className={styles.toolbar}><div className={styles.language}><span />{language}</div><button type="button" onClick={copy} aria-label="Copy code"><span>{copied ? "Copied" : "Copy code"}</span>{copied ? <Check size={14} /> : <Copy size={14} />}</button></div>
            <ScrollArea.Root className={styles.scrollRoot} type="always" scrollbars="both">
                <ScrollArea.Viewport className={styles.viewport}>
                    <pre className={styles.pre} aria-label={`${language} code`}><code>{code.split("\n").map((line, index) => <span className={styles.line} key={`${index}-${line}`}><i>{index + 1}</i><span>{line || " "}</span></span>)}</code></pre>
                </ScrollArea.Viewport>
                <ScrollArea.Scrollbar orientation="horizontal" className={styles.scrollbar}><ScrollArea.Thumb className={styles.thumb} /></ScrollArea.Scrollbar>
                <ScrollArea.Scrollbar orientation="vertical" className={styles.scrollbarVertical}><ScrollArea.Thumb className={styles.thumb} /></ScrollArea.Scrollbar>
            </ScrollArea.Root>
        </div>
    );
};

export default CodeBlock;
