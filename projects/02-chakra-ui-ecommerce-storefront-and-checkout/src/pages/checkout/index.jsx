import { useId, useState } from "react";
import { Link as RouterLink, Navigate, useNavigate } from "react-router-dom";
import { Box, Button, Container, Heading, Input, Link, Text } from "@chakra-ui/react";
import { ArrowLeft, ArrowRight, Check, LockKeyhole, Truck } from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { formatPrice, products } from "../../data/products";

const steps = ["Your details", "Delivery", "Review"];
const initialForm = { firstName: "", lastName: "", email: "", address: "", city: "", postal: "", country: "United States", delivery: "standard" };

const Checkout = () => {
    const { cart, setCart, lastOrder, setLastOrder } = useStore();
    const navigate = useNavigate();
    const orderId = useId().replaceAll(":", "").slice(-7).toUpperCase();
    const [step, setStep] = useState(0);
    const [form, setForm] = useState(initialForm);
    const [errors, setErrors] = useState({});
    const lines = cart.map((item) => ({ ...item, product: products.find((product) => product.id === item.productId) })).filter((item) => item.product);
    if (!lines.length) return <Navigate to={lastOrder ? "/order-confirmation" : "/cart"} replace />;
    const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
    const shipping = form.delivery === "express" ? 14 : subtotal >= 75 ? 0 : 7;
    const total = subtotal + shipping;

    const update = (event) => {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
        setErrors((current) => ({ ...current, [name]: "" }));
    };
    const validate = () => {
        const next = {};
        if (step === 0) {
            if (!form.firstName.trim()) next.firstName = "Add your first name.";
            if (!form.lastName.trim()) next.lastName = "Add your last name.";
            if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = "Enter a valid email address.";
        }
        if (step === 1) {
            if (!form.address.trim()) next.address = "Add your street address.";
            if (!form.city.trim()) next.city = "Add your city.";
            if (!form.postal.trim()) next.postal = "Add your postal code.";
        }
        setErrors(next);
        return Object.keys(next).length === 0;
    };
    const nextStep = () => { if (validate()) setStep((current) => Math.min(2, current + 1)); };
    const placeOrder = () => {
        const order = { number: `NS-${orderId}`, placedAt: new Date().toISOString(), customer: { name: `${form.firstName} ${form.lastName}`, email: form.email }, address: `${form.address}, ${form.city}, ${form.postal}, ${form.country}`, delivery: form.delivery, items: lines.map(({ product, quantity, color, size }) => ({ productId: product.id, quantity, color, size })), subtotal, shipping, total };
        setLastOrder(order);
        setCart([]);
        navigate("/order-confirmation");
    };

    return (
        <Container maxW="1120px" px={{ base: 4, md: 8 }} py={{ base: 8, md: 13 }}>
            <Link as={RouterLink} to="/cart" className="back-link"><ArrowLeft size={15} /> Back to your bag</Link>
            <div className="checkout-heading"><div><Text className="eyebrow">A FEW LAST DETAILS</Text><Heading as="h1">Checkout</Heading></div><span className="checkout-demo"><LockKeyhole size={14} /> Safe demo checkout</span></div>
            <div className="checkout-steps">{steps.map((label, index) => <button key={label} className={index === step ? "checkout-step active" : index < step ? "checkout-step complete" : "checkout-step"} onClick={() => index < step && setStep(index)}><span>{index < step ? <Check size={14} /> : index + 1}</span>{label}</button>)}</div>
            <div className="checkout-layout">
                <section className="checkout-form-panel">
                    {step === 0 && <><Heading as="h2" size="md">Who’s this order for?</Heading><Text className="form-intro">We’ll send your order notes and updates here.</Text><div className="form-grid"><label>First name <Input name="firstName" autoComplete="given-name" value={form.firstName} onChange={update} aria-invalid={Boolean(errors.firstName)} />{errors.firstName && <small>{errors.firstName}</small>}</label><label>Last name <Input name="lastName" autoComplete="family-name" value={form.lastName} onChange={update} aria-invalid={Boolean(errors.lastName)} />{errors.lastName && <small>{errors.lastName}</small>}</label><label className="wide-field">Email address <Input name="email" type="email" autoComplete="email" value={form.email} onChange={update} aria-invalid={Boolean(errors.email)} />{errors.email && <small>{errors.email}</small>}</label></div></>}
                    {step === 1 && <><Heading as="h2" size="md">Where should we send it?</Heading><Text className="form-intro">Choose a delivery option. You can review everything before placing the demo order.</Text><div className="form-grid"><label className="wide-field">Street address <Input name="address" autoComplete="street-address" value={form.address} onChange={update} aria-invalid={Boolean(errors.address)} />{errors.address && <small>{errors.address}</small>}</label><label>City <Input name="city" autoComplete="address-level2" value={form.city} onChange={update} aria-invalid={Boolean(errors.city)} />{errors.city && <small>{errors.city}</small>}</label><label>Postal code <Input name="postal" autoComplete="postal-code" value={form.postal} onChange={update} aria-invalid={Boolean(errors.postal)} />{errors.postal && <small>{errors.postal}</small>}</label><label className="wide-field">Country <select name="country" value={form.country} onChange={update}><option>United States</option><option>Canada</option><option>United Kingdom</option><option>Australia</option><option>India</option></select></label></div><div className="delivery-options"><Text className="detail-label">Delivery speed</Text><label className={form.delivery === "standard" ? "delivery-option selected" : "delivery-option"}><input type="radio" name="delivery" value="standard" checked={form.delivery === "standard"} onChange={update} /><Truck size={17} /><span><strong>Standard delivery</strong><small>3-5 business days</small></span><b>{subtotal >= 75 ? "Free" : "$7.00"}</b></label><label className={form.delivery === "express" ? "delivery-option selected" : "delivery-option"}><input type="radio" name="delivery" value="express" checked={form.delivery === "express"} onChange={update} /><Truck size={17} /><span><strong>Express delivery</strong><small>1-2 business days</small></span><b>$14.00</b></label></div></>}
                    {step === 2 && <><Heading as="h2" size="md">One last look</Heading><Text className="form-intro">Review your details and items before placing this demo order.</Text><div className="review-block"><Text className="review-label">Delivering to</Text><Text>{form.firstName} {form.lastName}</Text><Text>{form.address}, {form.city} {form.postal}, {form.country}</Text><Text>{form.email}</Text><button onClick={() => setStep(0)}>Edit details</button></div><div className="review-block"><Text className="review-label">Delivery</Text><Text>{form.delivery === "express" ? "Express delivery · 1-2 business days" : "Standard delivery · 3-5 business days"}</Text><button onClick={() => setStep(1)}>Change delivery</button></div><div className="review-items">{lines.map(({ key, product, quantity, color, size }) => <div key={key}><img src={product.image} alt="" /><span><strong>{product.name}</strong><small>{color} · {size} · Qty {quantity}</small></span><b>{formatPrice(product.price * quantity)}</b></div>)}</div><Box className="no-payment-note"><LockKeyhole size={16} /><Text>This is a frontend demo. No card number or payment information is requested or stored.</Text></Box></>}
                    <div className="checkout-actions">{step > 0 && <Button className="checkout-back-button" variant="outline" onClick={() => setStep((current) => current - 1)}><ArrowLeft size={15} /> Back</Button>}{step < 2 ? <Button className="primary-button" onClick={nextStep}>Continue <ArrowRight size={15} /></Button> : <Button className="primary-button" onClick={placeOrder}>Place demo order <ArrowRight size={15} /></Button>}</div>
                </section>
                <aside className="checkout-summary"><Heading as="h2" size="md">Your order</Heading>{lines.map(({ key, product, quantity }) => <div key={key} className="checkout-summary-item"><img src={product.image} alt="" /><span><strong>{product.name}</strong><small>Quantity {quantity}</small></span><b>{formatPrice(product.price * quantity)}</b></div>)}<div className="summary-row"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><div className="summary-row"><span>Shipping</span><strong>{shipping ? formatPrice(shipping) : "Complimentary"}</strong></div><div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div><Text className="safe-note">Demo only · no payment captured</Text></aside>
            </div>
        </Container>
    );
};

export default Checkout;
