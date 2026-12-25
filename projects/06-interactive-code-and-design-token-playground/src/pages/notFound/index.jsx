import { Link } from "react-router-dom";
import { Button } from "@chakra-ui/react";
import { ArrowLeft } from "lucide-react";

const NotFoundPage = () => <div style={{ display: "grid", minHeight: "55vh", placeContent: "center", justifyItems: "center", gap: 12, textAlign: "center" }}><span style={{ color: "var(--brand)", fontSize: 12, fontWeight: 700 }}>404 · NOT FOUND</span><h1 style={{ margin: 0, fontFamily: "Manrope, sans-serif" }}>That workspace page isn’t here.</h1><p style={{ margin: 0, color: "var(--muted)", fontSize: 13 }}>Use the navigation to return to your theme studio.</p><Button asChild size="sm" style={{ background: "var(--brand)", color: "white", marginTop: 8 }}><Link to="/"><ArrowLeft size={14} /> Back to Studio</Link></Button></div>;

export default NotFoundPage;
