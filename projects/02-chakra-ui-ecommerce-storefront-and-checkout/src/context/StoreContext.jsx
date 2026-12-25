import { createContext, useContext, useMemo, useState } from "react";

const StoreContext = createContext(null);

export const StoreProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [wishlist, setWishlist] = useState([]);
    const [lastOrder, setLastOrder] = useState(null);
    const addToCart = (product, selection) => {
        const key = `${product.id}:${selection.color}:${selection.size || "one-size"}`;
        setCart((current) => {
            const existing = current.find((item) => item.key === key);
            if (existing) return current.map((item) => item.key === key ? { ...item, quantity: Math.min(item.quantity + selection.quantity, product.stock) } : item);
            return [...current, { key, productId: product.id, quantity: Math.min(selection.quantity, product.stock), color: selection.color, size: selection.size || "One size" }];
        });
    };
    const toggleWishlist = (productId) => setWishlist((current) => current.includes(productId) ? current.filter((id) => id !== productId) : [...current, productId]);
    const value = useMemo(() => ({ cart, setCart, addToCart, wishlist, toggleWishlist, lastOrder, setLastOrder, cartCount: cart.reduce((sum, item) => sum + item.quantity, 0) }), [cart, wishlist, lastOrder]);
    return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useStore = () => {
    const value = useContext(StoreContext);
    if (!value) throw new Error("useStore must be used inside StoreProvider");
    return value;
};
