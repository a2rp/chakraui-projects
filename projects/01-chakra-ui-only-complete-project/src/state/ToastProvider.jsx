import { useCallback, useMemo, useState } from "react";
import { Box, Button, HStack, Text, VStack } from "@chakra-ui/react";
import { Check, Info, X } from "lucide-react";
import { ToastContext } from "./toastContext";

export function ToastProvider({ children }) {
    const [items, setItems] = useState([]);
    const dismiss = useCallback((id) => setItems((current) => current.filter((item) => item.id !== id)), []);
    const notify = useCallback((message, type = "success") => {
        const id = `${Date.now()}-${Math.random()}`;
        setItems((current) => [...current, { id, message, type }]);
        window.setTimeout(() => dismiss(id), 4200);
    }, [dismiss]);
    const value = useMemo(() => ({ notify }), [notify]);
    return <ToastContext.Provider value={value}>{children}<VStack aria-live="polite" aria-relevant="additions text" position="fixed" right="4" bottom="4" zIndex="50" align="stretch" maxW="sm" w="calc(100vw - 32px)" pointerEvents="none">{items.map((item) => <HStack key={item.id} role="status" p="4" bg="bg" borderWidth="1px" borderColor="border" borderLeftWidth="4px" borderLeftColor={item.type === "error" ? "red.500" : "green.500"} borderRadius="lg" shadow="lg" pointerEvents="auto"><Box color={item.type === "error" ? "red.600" : "green.600"}>{item.type === "error" ? <Info size={18} /> : <Check size={18} />}</Box><Text flex="1" fontSize="sm">{item.message}</Text><Button aria-label="Dismiss notification" variant="ghost" size="xs" onClick={() => dismiss(item.id)}><X size={15} /></Button></HStack>)}</VStack></ToastContext.Provider>;
}
