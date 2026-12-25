import { Link as RouterLink } from "react-router-dom";
import { Box, Button, Container, Heading, Link, Text } from "@chakra-ui/react";
import { ArrowRight, Check, PackageCheck, Truck } from "lucide-react";
import { useStore } from "../../context/StoreContext";
import { formatPrice, products } from "../../data/products";

const OrderConfirmation = () => {
    const { lastOrder } = useStore();
    if (!lastOrder) return <Container maxW="900px" py={{ base: 15, md: 24 }}><Box className="empty-state"><span className="empty-icon"><PackageCheck size={20} /></span><Heading as="h1" size="lg">No recent order to show.</Heading><Text>Your next favorite thing might still be waiting in the collection.</Text><Button asChild className="primary-button"><RouterLink to="/shop">Browse the collection <ArrowRight size={16} /></RouterLink></Button></Box></Container>;
    const orderDate = new Intl.DateTimeFormat("en-US", { dateStyle: "long" }).format(new Date(lastOrder.placedAt));
    return (
        <Container maxW="900px" px={{ base: 4, md: 8 }} py={{ base: 9, md: 15 }}>
            <Box className="confirmation-card">
                <span className="confirmation-check"><Check size={24} /></span>
                <Text className="eyebrow">THAT’S A WRAP</Text>
                <Heading as="h1">Thanks, {lastOrder.customer.name.split(" ")[0]}.</Heading>
                <Text className="confirmation-lede">Your demo order is in. We’ve saved the details right here in this browser.</Text>
                <div className="order-meta"><div><span>Order number</span><strong>{lastOrder.number}</strong></div><div><span>Placed</span><strong>{orderDate}</strong></div><div><span>Email</span><strong>{lastOrder.customer.email}</strong></div></div>
                <div className="confirmation-progress"><span><PackageCheck size={19} /></span><div><strong>Order received</strong><small>Your demo order is confirmed</small></div><span className="progress-line" /><span><Truck size={19} /></span><div><strong>On its way</strong><small>{lastOrder.delivery === "express" ? "Express · 1-2 business days" : "Standard · 3-5 business days"}</small></div></div>
                <section className="confirmation-items"><Heading as="h2" size="sm">Your order</Heading>{lastOrder.items.map((item) => { const product = products.find((entry) => entry.id === item.productId); return product && <div className="confirmation-item" key={item.productId}><img src={product.image} alt="" /><span><strong>{product.name}</strong><small>{item.color} · {item.size} · Qty {item.quantity}</small></span><b>{formatPrice(product.price * item.quantity)}</b></div>; })}<div className="summary-row"><span>Subtotal</span><strong>{formatPrice(lastOrder.subtotal)}</strong></div><div className="summary-row"><span>Shipping</span><strong>{lastOrder.shipping ? formatPrice(lastOrder.shipping) : "Complimentary"}</strong></div><div className="summary-total"><span>Total</span><strong>{formatPrice(lastOrder.total)}</strong></div></section>
                <Text className="confirmation-address">Delivery address · {lastOrder.address}</Text>
                <Text className="confirmation-demo">This is a frontend-only demonstration. No payment was collected and no physical parcel will be sent.</Text>
                <div className="confirmation-actions"><Button asChild className="primary-button"><RouterLink to="/shop">Keep exploring <ArrowRight size={16} /></RouterLink></Button><Link as={RouterLink} to="/">Back to the home page</Link></div>
            </Box>
        </Container>
    );
};

export default OrderConfirmation;
