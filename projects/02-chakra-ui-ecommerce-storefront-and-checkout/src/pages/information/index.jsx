import { Link as RouterLink, useLocation } from "react-router-dom";
import { Box, Button, Container, Heading, Link, SimpleGrid, Text } from "@chakra-ui/react";
import { ArrowRight, Check, CircleHelp, Leaf, Mail, PackageCheck, RotateCcw, ShieldCheck, Truck } from "lucide-react";

const pageCopy = {
    "/about": { eyebrow: "OUR POINT OF VIEW", title: "Useful things. Chosen with care.", intro: "Northstar is a small demo shop built around a simple idea: the things we reach for every day should feel good to use and make sense to keep." },
    "/help": { eyebrow: "HERE IF YOU NEED US", title: "A little help, right here.", intro: "This is a learning storefront, so the answers below explain how the demo behaves. For project questions, you can reach Ashish through his portfolio." },
    "/shipping": { eyebrow: "THE JOURNEY HOME", title: "Shipping & returns.", intro: "Explore the sample delivery choices and return notes used in this storefront demo. No real shipment is created." },
    "/privacy": { eyebrow: "YOUR DATA, EXPLAINED", title: "Privacy, kept simple.", intro: "Northstar Market is a frontend-only project. Your demo choices stay in this browser and are not sent to a server." },
};

const values = [
    { icon: Leaf, title: "Materials with a point of view", copy: "We favor natural, recycled, repairable, and responsibly sourced materials when a product story calls for them." },
    { icon: Check, title: "Useful before everything", copy: "Good design earns its place by making an everyday task feel easier, calmer, or more enjoyable." },
    { icon: PackageCheck, title: "Made to come back to", copy: "We look for thoughtful details and lasting usefulness over one-season novelty." },
];

const faqs = [
    ["Is checkout real?", "No. Checkout is a local interaction demo. It does not collect payment details or create a real order."],
    ["Where are my cart and wishlist saved?", "They are stored in localStorage in this browser profile. They do not sync to another device."],
    ["How do I clear the demo?", "Choose Reset demo data in the footer to clear the cart, wishlist, and last demo order."],
    ["Can I get help with this project?", "For questions about the project, visit Ashish Ranjan’s portfolio using the link below."],
];

const Information = () => {
    const { pathname } = useLocation();
    const page = pageCopy[pathname] ?? pageCopy["/help"];

    return <Container maxW="1080px" px={{ base: 4, md: 8 }} py={{ base: 9, md: 15 }}>
        <Box className="info-hero"><Text className="eyebrow">{page.eyebrow}</Text><Heading as="h1">{page.title}</Heading><Text>{page.intro}</Text></Box>
        {pathname === "/about" && <><div className="info-story"><div><Text className="eyebrow">A SMALLER KIND OF SHOP</Text><Heading as="h2">A collection for the life you’re already living.</Heading></div><Text>Northstar Market is an imagined independent shop for considered home goods, easy layers, and useful everyday carry. The catalog is sample content, but the experience is built to show how a real storefront can feel clear, human, and easy to use.</Text></div><SimpleGrid columns={{ base: 1, md: 3 }} gap={4} className="value-grid">{values.map(({ icon: Icon, title, copy }) => <Box className="value-card" key={title}><span><Icon size={19} /></span><Heading as="h2" size="sm">{title}</Heading><Text>{copy}</Text></Box>)}</SimpleGrid><Box className="info-cta"><Text>Curious what made the cut?</Text><Button asChild className="primary-button"><RouterLink to="/shop">Explore the collection <ArrowRight size={15} /></RouterLink></Button></Box></>}
        {pathname === "/help" && <><div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary><CircleHelp size={16} />{question}</summary><Text>{answer}</Text></details>)}</div><Box className="info-contact"><span><Mail size={19} /></span><div><Heading as="h2" size="sm">Questions about the project?</Heading><Text>Reach Ashish through his portfolio site.</Text></div><Link href="https://www.ashishranjan.net" target="_blank" rel="noreferrer">Visit portfolio <ArrowRight size={14} /></Link></Box></>}
        {pathname === "/shipping" && <><SimpleGrid columns={{ base: 1, md: 2 }} gap={4} className="shipping-cards"><Box className="value-card"><span><PackageCheck size={19} /></span><Heading as="h2" size="sm">Standard delivery</Heading><Text>Three to five business days in this demo. Orders of $75 or more show complimentary shipping; otherwise the estimate is $7.</Text></Box><Box className="value-card"><span><Truck size={19} /></span><Heading as="h2" size="sm">Express delivery</Heading><Text>One to two business days for a sample $14 estimate. Delivery choices are shown in checkout but no carrier is contacted.</Text></Box><Box className="value-card"><span><RotateCcw size={19} /></span><Heading as="h2" size="sm">Easy returns</Heading><Text>The interface describes a 30-day return window as an example policy. There is no return-processing service behind this demo.</Text></Box><Box className="value-card"><span><ShieldCheck size={19} /></span><Heading as="h2" size="sm">Order updates</Heading><Text>Order details remain in the current browser only. No shipping email or tracking number is sent.</Text></Box></SimpleGrid></>}
        {pathname === "/privacy" && <><div className="privacy-card"><Heading as="h2" size="md">What this demo stores</Heading><Text>To make the storefront feel complete across route changes and refreshes, Northstar saves your cart, wishlist, most recent demo order, and theme preference in this browser’s localStorage.</Text><Heading as="h2" size="md">What it does not do</Heading><Text>There is no server or account system. The site does not send this demo data to a backend, process payments, or create a real shipment. Checkout asks for sample contact and delivery details only so the confirmation screen can show a realistic flow; the order record stays on this device.</Text><Heading as="h2" size="md">Clear your demo data</Heading><Text>Use <strong>Reset demo data</strong> in the footer to clear the cart, wishlist, and most recent order. Your theme preference remains available in this browser.</Text><Button asChild variant="outline" className="outline-button"><RouterLink to="/shop">Back to the shop <ArrowRight size={15} /></RouterLink></Button></div></>}
    </Container>;
};

export default Information;
