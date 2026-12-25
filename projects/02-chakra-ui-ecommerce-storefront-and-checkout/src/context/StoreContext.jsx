import { createContext, useContext, useEffect, useMemo, useState } from "react";

const StoreContext = createContext(null);
const CART_KEY = "northstar-cart";
const WISHLIST_KEY = "northstar-wishlist";
const ORDER_KEY = "northstar-last-order";

const readStored = (key, fallback) => {
    try {
        const stored = localStorage.getItem(key);
        return stored ? JSON.parse(stored) : fallback;
    } catch {
        return fallback;
    }
};

export const StoreProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        const saved = readStored(CART_KEY, []);
        return Array.isArray(saved) ? saved.filter((item) => item && typeof item.key === "string" && Number.isInteger(item.quantity) && item.quantity > 0) : [];
    });
    const [wishlist, setWishlist] = useState(() => {
        const saved = readStored(WISHLIST_KEY, []);
        return Array.isArray(saved) ? saved.filter((id) => typeof id === "string") : [];
    });
    const [lastOrder, setLastOrder] = useState(() => {
        const saved = readStored(ORDER_KEY, null);
        return saved && typeof saved === "object" && typeof saved.number === "string" ? saved : null;
    });
    const addToCart = (product, selection) => {
        const key = `${product.id}:${selection.color}:${selection.size || "one-size"}`;
        setCart((current) => {
            const existing = current.find((item) => item.key === key);
            if (existing) return current.map((item) => item.key === key ? { ...item, quantity: Math.min(item.quantity + selection.quantity, product.stock) } : item);
            return [...current, { key, productId: product.id, quantity: Math.min(selection.quantity, product.stock), color: selection.color, size: selection.size || "One size" }];
        });
    };
    const toggleWishlist = (productId) => setWishlist((current) => current.includes(productId) ? current.filter((id) => id !== productId) : [...current, productId]);
    const resetDemoData = () => {
        setCart([]);
        setWishlist([]);
        setLastOrder(null);
        try {
            localStorage.removeItem(CART_KEY);
            localStorage.removeItem(WISHLIST_KEY);
            localStorage.removeItem(ORDER_KEY);
        } catch {
            // State is still reset for the current session.
        }
    };
    useEffect(() => {
        try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch { /* Storage may be unavailable. */ }
    }, [cart]);
    useEffect(() => {
        try { localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist)); } catch { /* Storage may be unavailable. */ }
    }, [wishlist]);
    useEffect(() => {
        try {
            if (lastOrder) localStorage.setItem(ORDER_KEY, JSON.stringify(lastOrder));
            else localStorage.removeItem(ORDER_KEY);
        } catch { /* Storage may be unavailable. */ }
    }, [lastOrder]);
    const value = useMemo(() => ({ cart, setCart, addToCart, wishlist, toggleWishlist, lastOrder, setLastOrder, resetDemoData, cartCount: cart.reduce((sum, item) => sum + item.quantity, 0) }), [cart, wishlist, lastOrder]);
    return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useStore = () => {
    const value = useContext(StoreContext);
    if (!value) throw new Error("useStore must be used inside StoreProvider");
    return value;
};
