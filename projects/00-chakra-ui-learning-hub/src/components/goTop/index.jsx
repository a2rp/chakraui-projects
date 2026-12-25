import { useEffect, useState } from "react";
import { IconButton } from "@chakra-ui/react";
import { ArrowUp } from "lucide-react";

const GoTop = () => {
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const update = () => setVisible(window.scrollY > 360);
        window.addEventListener("scroll", update, { passive: true });
        update();
        return () => window.removeEventListener("scroll", update);
    }, []);
    if (!visible) return null;
    return <IconButton position="fixed" right={{ base: 4, md: 8 }} bottom={{ base: 4, md: 8 }} zIndex="docked" colorPalette="blue" rounded="full" shadow="lg" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><ArrowUp size={19} /></IconButton>;
};
export default GoTop;
