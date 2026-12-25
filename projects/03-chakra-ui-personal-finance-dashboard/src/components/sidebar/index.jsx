import { Box, Button, Link, Text } from "@chakra-ui/react";
import { NavLink, useLocation } from "react-router-dom";
import { ArrowLeftRight, ChartNoAxesCombined, LayoutDashboard, Landmark, Settings2, WalletCards, X } from "lucide-react";
import { config } from "../../config";

const iconMap = {
    "/": LayoutDashboard,
    "/transactions": ArrowLeftRight,
    "/budgets": WalletCards,
    "/accounts": Landmark,
    "/reports": ChartNoAxesCombined,
    "/settings": Settings2,
};

const Navigation = ({ onNavigate }) => {
    const { pathname } = useLocation();
    return <nav className="sidebar-nav" aria-label="Main navigation">
        <Text className="sidebar-label">YOUR MONEY</Text>
        {config.navigation.map(({ path, label }) => {
            const Icon = iconMap[path];
            const active = path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);
            return <Link key={path} as={NavLink} to={path} onClick={onNavigate} aria-current={active ? "page" : undefined} className={active ? "sidebar-link active" : "sidebar-link"}>
                <Icon size={18} strokeWidth={1.8} aria-hidden="true" /><span>{label}</span>
            </Link>;
        })}
    </nav>;
};

const Brand = () => <Link as={NavLink} to="/" className="sidebar-brand" aria-label="Northstar Finance overview">
    <span className="brand-mark"><img src={config.assets.logo} alt="" /></span>
    <span><strong>northstar</strong><small>finance</small></span>
</Link>;

const Sidebar = ({ mobileOpen, mobileMenuRef, onNavigate }) => <>
    <Box as="aside" className="desktop-sidebar" aria-label="Sidebar">
        <Brand />
        <Navigation />
        <Box className="sidebar-account"><span className="avatar">AR</span><span><strong>Ashish Ranjan</strong><small>Personal account</small></span></Box>
    </Box>
    {mobileOpen && <Box className="mobile-sidebar-backdrop" onClick={onNavigate}>
        <Box as="aside" ref={mobileMenuRef} id="mobile-navigation" className="mobile-sidebar" role="dialog" aria-modal="true" aria-label="Mobile navigation" tabIndex={-1} onClick={(event) => event.stopPropagation()}>
            <div className="mobile-sidebar-heading"><Brand /><Button className="icon-button" variant="ghost" aria-label="Close navigation menu" onClick={onNavigate}><X size={19} /></Button></div>
            <Navigation onNavigate={onNavigate} />
            <Box className="sidebar-account"><span className="avatar">AR</span><span><strong>Ashish Ranjan</strong><small>Personal account</small></span></Box>
        </Box>
    </Box>}
</>;

export default Sidebar;
