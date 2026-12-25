import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Bell, Check, ChevronDown, Search, SlidersHorizontal, Sparkles } from "lucide-react";
import { Badge, Button, Card, Input, Progress, Switch } from "@chakra-ui/react";
import { useStudio } from "../../context/useStudio";
import styles from "./styles.module.css";

const groups = ["All components", "Actions", "Forms", "Feedback", "Data display"];
const examples = [
    { name: "Primary button", category: "Actions", description: "High emphasis action", icon: "button" },
    { name: "Secondary button", category: "Actions", description: "Supporting action", icon: "secondary" },
    { name: "Status badge", category: "Feedback", description: "Compact state indicator", icon: "badge" },
    { name: "Text input", category: "Forms", description: "Single-line text field", icon: "input" },
    { name: "Notification", category: "Feedback", description: "Contextual feedback message", icon: "notice" },
    { name: "Progress bar", category: "Data display", description: "Task completion status", icon: "progress" },
    { name: "Profile card", category: "Data display", description: "People and team summary", icon: "card" },
    { name: "Preference switch", category: "Forms", description: "Toggle a binary setting", icon: "switch" },
    { name: "Dropdown control", category: "Forms", description: "Select one available option", icon: "select" },
];

const ComponentPreview = ({ type, brand }) => {
    if (type === "button") return <Button className={styles.demoPrimary} style={{ background: brand }}>Create project <Sparkles size={14} /></Button>;
    if (type === "secondary") return <Button variant="outline" className={styles.demoSecondary}>View details <ArrowRight size={14} /></Button>;
    if (type === "badge") return <div className={styles.badgeRow}><Badge colorPalette="green" variant="subtle">Active</Badge><Badge colorPalette="orange" variant="subtle">In review</Badge></div>;
    if (type === "input") return <Input placeholder="Enter a project name" className={styles.demoInput} />;
    if (type === "notice") return <div className={styles.notice} style={{ borderColor: `${brand}40`, background: `${brand}0d` }}><Bell size={16} style={{ color: brand }} /><span><strong>Changes saved</strong><small>Your preferences are up to date.</small></span><Check size={15} style={{ color: "#19a777" }} /></div>;
    if (type === "progress") return <div className={styles.progressDemo}><div><span>Design system</span><strong>72%</strong></div><Progress.Root value={72} size="sm" colorPalette="purple"><Progress.Track><Progress.Range style={{ background: brand }} /></Progress.Track></Progress.Root></div>;
    if (type === "card") return <Card.Root className={styles.profileCard}><Card.Body><span className={styles.profileAvatar} style={{ background: `${brand}20`, color: brand }}>MC</span><span><strong>Mia Chen</strong><small>Product designer</small></span><button aria-label="More profile actions"><ChevronDown size={15} /></button></Card.Body></Card.Root>;
    if (type === "switch") return <div className={styles.switchDemo}><span><strong>Product updates</strong><small>Get occasional release notes</small></span><Switch.Root defaultChecked colorPalette="purple"><Switch.HiddenInput /><Switch.Control style={{ background: brand }}><Switch.Thumb /></Switch.Control></Switch.Root></div>;
    return <button className={styles.selectDemo}>Choose a workspace <ChevronDown size={15} /></button>;
};

const ComponentsPage = () => {
    const { brand } = useStudio();
    const [category, setCategory] = useState("All components");
    const [query, setQuery] = useState("");
    const [page, setPage] = useState(1);
    const pageSize = 6;
    const filtered = useMemo(() => examples.filter((item) => (category === "All components" || item.category === category) && `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(query.toLowerCase())), [category, query]);
    const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
    const visible = filtered.slice((page - 1) * pageSize, page * pageSize);

    return (
        <div className={styles.page}>
            <div className={styles.heading}><div><div className={styles.eyebrow}>COMPONENT LIBRARY</div><h1>Component gallery</h1><p>Explore common interface patterns with your active brand theme.</p></div><div className={styles.total}><strong>{filtered.length}</strong><span>components</span></div></div>
            <div className={styles.toolbar}><div className={styles.search}><Search size={16} /><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Search components..." aria-label="Search components" /></div><div className={styles.filters} aria-label="Filter components">{groups.map((item) => <button type="button" key={item} className={category === item ? styles.filterActive : ""} onClick={() => { setCategory(item); setPage(1); }}><SlidersHorizontal size={13} />{item}</button>)}</div></div>
            {visible.length ? <div className={styles.grid}>{visible.map((item) => <Card.Root className={styles.componentCard} key={item.name}><Card.Body><div className={styles.cardMeta}><Badge variant="subtle" colorPalette="gray">{item.category}</Badge><button className={styles.moreButton} aria-label={`More about ${item.name}`}>•••</button></div><div className={styles.demoStage}><ComponentPreview type={item.icon} brand={brand} /></div><div className={styles.cardInfo}><strong>{item.name}</strong><span>{item.description}</span></div></Card.Body></Card.Root>)}</div> : <div className={styles.empty}><Search size={20} /><strong>No matching components</strong><span>Try another name or category.</span><Button size="sm" variant="outline" onClick={() => { setQuery(""); setCategory("All components"); }}>Clear filters</Button></div>}
            <div className={styles.pagination}><span>Showing {filtered.length ? (page - 1) * pageSize + 1 : 0}-{Math.min(page * pageSize, filtered.length)} of {filtered.length} components</span><div><button aria-label="Previous page" disabled={page === 1} onClick={() => setPage((current) => current - 1)}><ArrowLeft size={15} /></button>{Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button key={number} aria-current={page === number ? "page" : undefined} className={page === number ? styles.pageActive : ""} onClick={() => setPage(number)}>{number}</button>)}<button aria-label="Next page" disabled={page === pageCount} onClick={() => setPage((current) => current + 1)}><ArrowRight size={15} /></button></div></div>
        </div>
    );
};

export default ComponentsPage;
