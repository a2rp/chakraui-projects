import { useMemo, useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { Box, Button, Container, Heading, Link, Text } from "@chakra-ui/react";
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { formatPrice, products } from "../../data/products";

const Cart = () => {
    const { cart, setCart } = useStore();
    const [promo, setPromo] = useState("");
    const [promoApplied, setPromoApplied] = useState(false);
    const [promoMessage, setPromoMessage] = useState("");
    const navigate = useNavigate();
    const lines = useMemo(() => cart.map((item) => ({ ...item, product: products.find((product) => product.id === item.productId) })).filter((item) => item.product), [cart]);
    const subtotal = lines.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const discount = promoApplied ? Math.round(subtotal * 0.1 * 100) / 100 : 0;
    const shipping = subtotal - discount >= 75 || subtotal === 0 ? 0 : 7;
    const total = subtotal - discount + shipping;

    const changeQuantity = (key, delta) => setCart((current) => current.map((item) => item.key === key ? { ...item, quantity: Math.max(1, Math.min(20, item.quantity + delta)) } : item));
    const removeItem = (key) => setCart((current) => current.filter((item) => item.key !== key));
    const applyPromo = (event) => {
        event.preventDefault();
        if (promo.trim().toUpperCase() === "WELCOME10") {
            setPromoApplied(true);
            setPromoMessage("Welcome in - 10% has been taken off your items.");
        } else {
            setPromoApplied(false);
            setPromoMessage("Try WELCOME10 for a small welcome treat.");
        }
    };

    return (
        <Container maxW="1120px" px={{ base: 4, md: 8 }} py={{ base: 9, md: 14 }}>
            <Link as={RouterLink} to="/shop" className="back-link"><ArrowLeft size={15} /> Continue browsing</Link>
            <div className="cart-title-row"><div><Text className="eyebrow">YOUR NORTHSTAR FINDS</Text><Heading as="h1">Your bag <span>({lines.reduce((sum, item) => sum + item.quantity, 0)})</span></Heading></div><Text className="cart-title-note">Good things are on their way.</Text></div>
            {lines.length === 0 ? <Box className="empty-state cart-empty"><span className="empty-icon"><ShoppingBag size={20} /></span><Heading as="h2" size="md">Your bag is taking a quiet moment.</Heading><Text>When something catches your eye, it will be right here.</Text><Button asChild className="primary-button"><RouterLink to="/shop">Explore the collection <ArrowRight size={16} /></RouterLink></Button></Box> : (
                <div className="cart-layout">
                    <section className="cart-lines">
                        <div className="cart-table-head"><span>Item</span><span>Quantity</span><span>Total</span></div>
                        {lines.map(({ key, product, quantity, color, size }) => <article className="cart-line" key={key}>
                            <Link as={RouterLink} to={`/product/${product.slug}`} className="cart-item-image"><img src={product.image} alt={product.name} /></Link>
                            <div className="cart-item-info"><Text className="product-category">{product.categoryLabel}</Text><Heading as="h2" size="sm"><Link as={RouterLink} to={`/product/${product.slug}`}>{product.name}</Link></Heading><Text className="cart-variant">{color} · {size}</Text><Text className="cart-mobile-price">{formatPrice(product.price * quantity)}</Text><button className="remove-item" onClick={() => removeItem(key)}><Trash2 size={13} /> Remove</button></div>
                            <div className="cart-line-controls"><div className="quantity-control"><button onClick={() => changeQuantity(key, -1)} aria-label={`Decrease ${product.name} quantity`}><Minus size={13} /></button><span>{quantity}</span><button onClick={() => changeQuantity(key, 1)} aria-label={`Increase ${product.name} quantity`}><Plus size={13} /></button></div></div>
                            <Text className="cart-line-total">{formatPrice(product.price * quantity)}</Text>
                        </article>)}
                        <div className="shipping-progress"><span className="shipping-progress-icon">✳</span><div><Text>{subtotal >= 75 ? "Your order ships free." : `You’re ${formatPrice(Math.max(0, 75 - subtotal))} away from complimentary shipping.`}</Text><div className="progress-track"><span style={{ width: `${Math.min(100, subtotal / 75 * 100)}%` }} /></div></div></div>
                    </section>
                    <aside className="order-summary"><Heading as="h2" size="md">A quick summary</Heading><div className="promo-form"><label htmlFor="promo-code"><Tag size={15} /> Have a welcome code?</label><form onSubmit={applyPromo}><input id="promo-code" value={promo} onChange={(event) => setPromo(event.target.value)} placeholder="Enter code" /><Button type="submit" variant="outline">Apply</Button></form>{promoMessage && <Text className={promoApplied ? "promo-message success" : "promo-message"}>{promoMessage}</Text>}</div><div className="summary-row"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>{discount > 0 && <div className="summary-row discount-row"><span>Welcome treat (10%)</span><strong>−{formatPrice(discount)}</strong></div>}<div className="summary-row"><span>Shipping</span><strong>{shipping === 0 ? "Complimentary" : formatPrice(shipping)}</strong></div><div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div><Text className="tax-note">Taxes are included in this demo estimate.</Text><Button className="primary-button checkout-button" onClick={() => navigate("/checkout")}>Continue to checkout <ArrowRight size={16} /></Button><Text className="safe-note">A demo checkout. No payment details are collected.</Text></aside>
                </div>
            )}
        </Container>
    );
};

export default Cart;
