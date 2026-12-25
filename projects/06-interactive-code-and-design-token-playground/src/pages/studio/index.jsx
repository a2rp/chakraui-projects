import { useMemo } from "react";
import { ArrowUpRight, Check, ChevronDown, RotateCcw, Sparkles } from "lucide-react";
import { Badge, Button, Card, Input, Text } from "@chakra-ui/react";
import { useStudio } from "../../context/useStudio";
import { buildThemeCode, presets } from "../../data/tokens";
import ColorControl from "../../components/ColorControl";
import CodeBlock from "../../components/CodeBlock";
import FloatingInspector from "../../components/FloatingInspector";
import TokenTree from "../../components/TokenTree";
import styles from "./styles.module.css";

const StudioPage = () => {
    const { brand, preset, radius, setBrand, setPreset, setRadius, reset } = useStudio();
    const code = useMemo(() => buildThemeCode(brand, radius), [brand, radius]);

    return (
        <div className={styles.page}>
            <div className={styles.heading}>
                <div><div className={styles.eyebrow}><Sparkles size={13} /> DESIGN SYSTEM WORKSPACE</div><h1>Theme Studio</h1><p>Shape your brand tokens and see them come alive across real components.</p></div>
                <Button className={styles.resetButton} variant="outline" size="sm" onClick={reset}><RotateCcw size={14} /> Reset theme</Button>
            </div>
            <div className={styles.studioGrid}>
                <section className={styles.panel} aria-labelledby="theme-controls-title">
                    <div className={styles.panelHeading}><div><h2 id="theme-controls-title">Theme controls</h2><p>Fine-tune your visual foundation</p></div><span className={styles.step}>01</span></div>
                    <div className={styles.panelBody}>
                        <ColorControl value={brand} onChange={setBrand} />
                        <div className={styles.sectionDivider} />
                        <div className={styles.fieldHeading}><span>Color presets</span><span className={styles.muted}>4 palettes</span></div>
                        <div className={styles.presetGrid}>
                            {presets.map((item) => <button type="button" key={item.id} onClick={() => setPreset(item.id, item.color)} className={`${styles.preset} ${preset === item.id ? styles.presetActive : ""}`} aria-pressed={preset === item.id}>
                                <span className={styles.presetSwatch} style={{ background: item.color }}>{preset === item.id && <Check size={14} />}</span><span>{item.name}</span>
                            </button>)}
                        </div>
                        <div className={styles.sectionDivider} />
                        <div className={styles.fieldHeading}><span>Corner radius</span><span className={styles.muted}>Card & controls</span></div>
                        <div className={styles.radiusOptions}>
                            {["8px", "12px", "16px", "24px"].map((item) => <button type="button" key={item} className={`${styles.radiusOption} ${radius === item ? styles.radiusActive : ""}`} onClick={() => setRadius(item)} aria-pressed={radius === item}><span style={{ borderRadius: item }} />{item}</button>)}
                        </div>
                        <div className={styles.controlNote}><span className={styles.noteDot} />Your theme is saved automatically in this browser.</div>
                    </div>
                </section>
                <section className={styles.previewPanel} aria-labelledby="live-preview-title">
                    <div className={styles.previewTop}><div><h2 id="live-preview-title">Live component preview</h2><p>Updates as you edit tokens</p></div><Badge colorPalette="green" variant="subtle" className={styles.liveBadge}><span /> Live</Badge></div>
                    <div className={styles.canvas}>
                        <div className={styles.previewWindow}>
                            <div className={styles.previewNav}><div className={styles.previewLogo} style={{ background: brand }}>N</div><strong>Northstar</strong><span>Dashboard</span><span>Projects</span><span>Team</span><span className={styles.previewAvatar}>AR</span></div>
                            <div className={styles.previewContent}>
                                <div className={styles.previewWelcome}><div><span className={styles.previewOverline}>MONDAY, OCTOBER 14</span><h3>Good morning, Alex <span>✦</span></h3><p>Here’s what’s happening with your workspace today.</p></div><Button size="sm" className={styles.primaryPreview} style={{ background: brand, borderRadius: radius }}>+ New project</Button></div>
                                <div className={styles.metricGrid}>
                                    {[{ label: "Active projects", value: "12", delta: "+2 this week" }, { label: "Team members", value: "24", delta: "Across 4 teams" }, { label: "Tasks completed", value: "86%", delta: "+8% this month" }].map((item) => <Card.Root key={item.label} className={styles.metricCard} style={{ borderRadius: radius }}><Card.Body><Text className={styles.metricLabel}>{item.label}</Text><strong className={styles.metricValue}>{item.value}</strong><span className={styles.metricDelta} style={{ color: brand }}>{item.delta}</span></Card.Body></Card.Root>)}
                                </div>
                                <div className={styles.previewLower}>
                                    <Card.Root className={styles.activityCard} style={{ borderRadius: radius }}><Card.Body><div className={styles.cardTitle}><strong>Recent activity</strong><button>View all <ArrowUpRight size={13} /></button></div>{["New brand guidelines shared", "Website refresh moved to review", "You joined Product Launch"].map((item, index) => <div className={styles.activityRow} key={item}><span style={{ background: index === 0 ? brand : `${brand}22`, color: index === 0 ? "white" : brand }}>{["M", "J", "A"][index]}</span><div><strong>{item}</strong><small>{["Mia Chen · 12 min ago", "Jordan Lee · 1 hour ago", "Alex Morgan · Yesterday"][index]}</small></div></div>)}</Card.Body></Card.Root>
                                    <Card.Root className={styles.taskCard} style={{ borderRadius: radius }}><Card.Body><div className={styles.cardTitle}><strong>Quick start</strong><ChevronDown size={15} /></div><label className={styles.taskInput}><input type="checkbox" defaultChecked /> Set up your design tokens</label><label className={styles.taskInput}><input type="checkbox" /> Share a component with your team</label><label className={styles.taskInput}><input type="checkbox" /> Publish your first theme</label><Input size="sm" placeholder="Add a task..." className={styles.previewInput} /></Card.Body></Card.Root>
                                </div>
                            </div>
                        </div>
                        <div className={styles.canvasFoot}><span><i /> Preview canvas</span><span>Desktop · 1440 px</span></div>
                    </div>
                </section>
                <section className={styles.codePanel} aria-labelledby="code-title">
                    <div className={styles.codeHeader}><div><h2 id="code-title">Generated theme</h2><p>Ready to add to your Chakra system</p></div><div className={styles.fileType}>JS</div></div>
                    <div className={styles.codeLayout}><TokenTree /><CodeBlock code={code} compact /></div>
                </section>
            </div>
            <FloatingInspector />
        </div>
    );
};

export default StudioPage;
