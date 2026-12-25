import { useEffect, useState } from "react";
import { Box, Button, ChakraProvider, Text, defaultSystem } from "@chakra-ui/react";
import { ArrowLeft, ArrowRight, BadgeCheck, Check, CheckCircle2, ChevronRight, CircleHelp, CreditCard, LockKeyhole, Sparkles, UsersRound, WandSparkles } from "lucide-react";
import "./index.css";

const KEY = "northstar-onboarding-draft";
const steps = ["Your account", "Workspace", "Plan & payment", "Review"];
const plans = [
    { id: "starter", name: "Starter", about: "A clear start for a small team.", monthly: 0, annual: 0, limit: "Up to 3 members", items: ["Core workspace", "Unlimited projects", "Community support"] },
    { id: "growth", name: "Growth", about: "Room for your team to move faster.", monthly: 24, annual: 19, limit: "Up to 25 members", items: ["Everything in Starter", "Shared team workflows", "Priority support"], popular: true },
    { id: "scale", name: "Scale", about: "More control as your work expands.", monthly: 59, annual: 49, limit: "Unlimited members", items: ["Everything in Growth", "Advanced permissions", "Dedicated onboarding"] },
];
const initialForm = { name: "", email: "", password: "", role: "", workspace: "", slug: "", teamSize: "5-10 people", plan: "growth", billing: "annual", terms: false };
const slugify = (value) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function readDraft() {
    try {
        const value = JSON.parse(localStorage.getItem(KEY) || "null");
        if (!value || typeof value !== "object") return { form: initialForm, step: 0, done: false };
        return { form: { ...initialForm, ...value.form, password: "" }, step: Number.isInteger(value.step) ? Math.min(Math.max(value.step, 0), 3) : 0, done: Boolean(value.done) };
    } catch { return { form: initialForm, step: 0, done: false }; }
}

function Field({ label, hint, error, children }) {
    return <label className="field"><span className="fieldLabel">{label}</span>{children}{error ? <span className="fieldError" role="alert">{error}</span> : hint ? <span className="fieldHint">{hint}</span> : null}</label>;
}

function AppContent() {
    const [state, setState] = useState(readDraft);
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const { form, step, done } = state;
    const selectedPlan = plans.find((plan) => plan.id === form.plan) || plans[1];
    const price = selectedPlan[form.billing];
    const dueToday = form.billing === "annual" ? price * 12 : price;

    useEffect(() => {
        const safeForm = { ...form };
        delete safeForm.password;
        try {
            localStorage.setItem(KEY, JSON.stringify({ form: safeForm, step, done }));
        } catch { /* Storage can be unavailable. */ }
    }, [form, step, done]);

    const setValue = (key, value) => {
        setState((old) => ({ ...old, form: { ...old.form, [key]: value } }));
        setErrors((old) => ({ ...old, [key]: "" }));
    };
    const edit = (next) => { setState((old) => ({ ...old, step: next })); setErrors({}); };
    const validate = () => {
        const invalid = {};
        if (step === 0) {
            if (form.name.trim().length < 2) invalid.name = "Enter your full name.";
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) invalid.email = "Enter a valid work email.";
            if (form.password.length < 8) invalid.password = "Use at least 8 characters.";
            if (!form.role) invalid.role = "Choose your role.";
        }
        if (step === 1) {
            if (form.workspace.trim().length < 2) invalid.workspace = "Workspace name needs at least 2 characters.";
            if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(form.slug)) invalid.slug = "Use lowercase letters, numbers, and hyphens.";
        }
        if (step === 3 && !form.terms) invalid.terms = "Accept the demo terms to finish setup.";
        setErrors(invalid);
        if (Object.keys(invalid).length) { document.querySelector(".fieldError")?.scrollIntoView({ behavior: "smooth", block: "center" }); return false; }
        return true;
    };
    const next = () => { if (validate()) edit(Math.min(step + 1, 3)); };
    const back = () => edit(Math.max(step - 1, 0));
    const reset = () => {
        setState({ form: initialForm, step: 0, done: false }); setErrors({});
        try { localStorage.removeItem(KEY); } catch { /* Storage can be unavailable. */ }
    };
    const changeWorkspace = (value) => {
        const autoSlug = !form.slug || form.slug === slugify(form.workspace);
        setState((old) => ({ ...old, form: { ...old.form, workspace: value, ...(autoSlug ? { slug: slugify(value) } : {}) } }));
        setErrors((old) => ({ ...old, workspace: "" }));
    };

    return <Box className="appShell" id="top">
        <header className="topbar">
            <a className="brand" href="#top" aria-label="Northstar workspace home"><span className="brandLogo"><img src="/logo.png" alt="" /></span><span><strong>northstar</strong><small>workspace</small></span></a>
            <div className="topbarLinks"><span><LockKeyhole size={13} /> Private setup</span><a href="mailto:hello@northstar.example"><CircleHelp size={15} /> Need help?</a></div>
        </header>

        <main className="layout">
            <aside className="storyPanel"><div className="storyGlow" /><div className="storyContent">
                <span className="eyebrow"><Sparkles size={14} /> YOUR TEAM'S NEXT CHAPTER</span>
                <h1>Make room for <em>great work.</em></h1>
                <p>Bring your people, projects, and plans together in a workspace that feels like yours.</p>
                <div className="storyRule" />
                <div className="perks"><div><i><WandSparkles size={16} /></i><span><b>Ready in a few minutes</b><small>Start with the details that matter.</small></span></div><div><i><UsersRound size={16} /></i><span><b>Built for your whole team</b><small>Invite people when you're ready.</small></span></div><div><i><BadgeCheck size={16} /></i><span><b>Change plans any time</b><small>Your setup stays flexible.</small></span></div></div>
            </div><div className="storyNote"><span className="avatarStack"><i>A</i><i>M</i><i>J</i><b>+</b></span><span><b>Teams start here.</b><small>Make your first workspace yours.</small></span></div></aside>

            <section className="wizardPanel" aria-labelledby="wizard-title">
                <div className="wizardTop"><span className="stepCount">STEP {String(step + 1).padStart(2, "0")} <i>OF 04</i></span><span className="saveLabel"><i className="savedDot" />Progress saves on this device</span></div>
                <div className="progress"><span style={{ width: `${(step + 1) * 25}%` }} /></div>
                <nav className="stepNav" aria-label="Setup steps">{steps.map((label, index) => <div key={label} className={`step ${index === step ? "current" : ""} ${index < step || done ? "done" : ""}`} aria-current={index === step ? "step" : undefined}><i>{index < step || done ? <Check size={12} /> : index + 1}</i><span>{label}</span>{index < 3 && <ChevronRight size={12} />}</div>)}</nav>

                <div className="stepBody" key={`${step}-${done}`}>
                    {done ? <div className="successView"><span className="successIcon"><CheckCircle2 size={30} /></span><Text className="eyebrow">YOU'RE ALL SET</Text><h2 id="wizard-title">Welcome to {form.workspace || "your workspace"}.</h2><p>Your demo setup is ready. You can start inviting teammates and shaping the space around your work.</p><div className="successLine"><span>Workspace address</span><b>{form.slug || "your-workspace"}.northstar.local</b></div><div className="successLine"><span>Selected plan</span><b>{selectedPlan.name} · {form.billing === "annual" ? "Annual" : "Monthly"}</b></div><Button className="primaryButton fullButton" onClick={reset}>Start another setup <ArrowRight size={16} /></Button><small className="demoMessage">Demo only. No account or payment was created.</small></div> : <>
                        {step === 0 && <><div className="stepHeading"><Text className="eyebrow">LET'S GET TO KNOW YOU</Text><h2 id="wizard-title">First, your account.</h2><p>Use your work details to create your Northstar profile.</p></div><div className="formGrid">
                            <Field label="Full name" error={errors.name}><input autoComplete="name" placeholder="e.g. Alex Morgan" value={form.name} onChange={(event) => setValue("name", event.target.value)} aria-invalid={Boolean(errors.name)} /></Field>
                            <Field label="Work email" error={errors.email}><input type="email" autoComplete="email" placeholder="you@company.com" value={form.email} onChange={(event) => setValue("email", event.target.value)} aria-invalid={Boolean(errors.email)} /></Field>
                            <Field label="Create a password" hint="At least 8 characters. Not saved in this demo." error={errors.password}><div className="passwordField"><input type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="Create a secure password" value={form.password} onChange={(event) => setValue("password", event.target.value)} aria-invalid={Boolean(errors.password)} /><button type="button" onClick={() => setShowPassword((old) => !old)}>{showPassword ? "Hide" : "Show"}</button></div></Field>
                            <Field label="Your role" error={errors.role}><select value={form.role} onChange={(event) => setValue("role", event.target.value)} aria-invalid={Boolean(errors.role)}><option value="">Select your role</option><option>Founder / owner</option><option>Product</option><option>Design</option><option>Engineering</option><option>Marketing</option><option>Operations</option><option>Other</option></select></Field>
                        </div></>}

                        {step === 1 && <><div className="stepHeading"><Text className="eyebrow">MAKE IT YOURS</Text><h2 id="wizard-title">Set up your workspace.</h2><p>Give your team a home base. You can change these details later.</p></div><div className="formGrid">
                            <Field label="Workspace name" hint="This is how it will appear to your team." error={errors.workspace}><input autoComplete="organization" placeholder="e.g. Northstar Studio" value={form.workspace} onChange={(event) => changeWorkspace(event.target.value)} aria-invalid={Boolean(errors.workspace)} /></Field>
                            <Field label="Workspace URL" hint="Your team's unique address." error={errors.slug}><div className="slugField"><input value={form.slug} onChange={(event) => setValue("slug", slugify(event.target.value))} aria-label="Workspace URL name" aria-invalid={Boolean(errors.slug)} /><span>.northstar.local</span></div></Field>
                            <Field label="How many people will join?" hint="You can invite your team after setup."><select value={form.teamSize} onChange={(event) => setValue("teamSize", event.target.value)}><option>Just me</option><option>2-4 people</option><option>5-10 people</option><option>11-25 people</option><option>26-50 people</option><option>51+ people</option></select></Field>
                            <div className="workspaceTip"><i><WandSparkles size={16} /></i><span><b>A good place to begin</b><small>Start with one project your team already cares about.</small></span></div>
                        </div></>}

                        {step === 2 && <><div className="stepHeading"><Text className="eyebrow">PICK YOUR PACE</Text><h2 id="wizard-title">Choose a plan.</h2><p>Start with what fits today. You can switch whenever you need.</p></div><div className="billingSwitch" role="group" aria-label="Billing cycle"><button type="button" className={form.billing === "monthly" ? "active" : ""} onClick={() => setValue("billing", "monthly")}>Monthly</button><button type="button" className={form.billing === "annual" ? "active" : ""} onClick={() => setValue("billing", "annual")}>Yearly <span>Save up to 20%</span></button></div>
                            <div className="planGrid" role="radiogroup" aria-label="Choose a plan">{plans.map((plan) => <button type="button" key={plan.id} role="radio" aria-checked={form.plan === plan.id} className={`planCard ${form.plan === plan.id ? "selected" : ""}`} onClick={() => setValue("plan", plan.id)}>{plan.popular && <span className="popular">TEAM FAVORITE</span>}<i className="radioDot"><b /></i><strong className="planName">{plan.name}</strong><span className="planAbout">{plan.about}</span><span className="planPrice">${plan[form.billing]}<small> / month</small></span><span className="planLimit"><UsersRound size={13} /> {plan.limit}</span><span className="planItems">{plan.items.map((item) => <i key={item}><Check size={12} /> {item}</i>)}</span></button>)}</div>
                            <div className="payment"><b><CreditCard size={15} /> Demo payment option</b><div className="paymentCard"><span className="radioDot checked"><b /></span><span><strong>Use a demo card</strong><small>Visa ending in 4242 · no real charge</small></span><em>VISA</em></div><p>Checkout is simulated. This demo never asks for real payment details.</p></div>
                        </>}

                        {step === 3 && <><div className="stepHeading"><Text className="eyebrow">ONE LAST LOOK</Text><h2 id="wizard-title">Review your setup.</h2><p>Everything look right? Go back and change any detail.</p></div><div className="reviewCard">
                            <Review title="Your account" number="01" onEdit={() => edit(0)}><b>{form.name || "Your name"}</b><span>{form.email || "Work email"}</span><span>{form.role || "Role not selected"}</span></Review>
                            <Review title="Workspace" number="02" onEdit={() => edit(1)}><b>{form.workspace || "Your workspace"}</b><span>{form.slug || "workspace"}.northstar.local · {form.teamSize}</span></Review>
                            <Review title="Plan & payment" number="03" onEdit={() => edit(2)}><span><b>{selectedPlan.name}</b> plan, billed {form.billing}</span><b>{price === 0 ? "Free" : `$${price} / month`}</b><span>Demo Visa ending in 4242</span></Review>
                        </div><div className="totalRow"><span>Due today <small>{form.billing === "annual" && price > 0 ? "(billed annually)" : ""}</small></span><b>{dueToday === 0 ? "$0" : `$${dueToday.toLocaleString()}`}</b></div><label className={`terms ${errors.terms ? "invalid" : ""}`}><input type="checkbox" checked={form.terms} onChange={(event) => setValue("terms", event.target.checked)} /><span>I agree to proceed with this demo setup and understand no payment will be processed.</span></label>{errors.terms && <span className="fieldError" role="alert">{errors.terms}</span>}</>}
                    </>}</div>

                {!done && <div className="wizardActions">{step === 0 ? <span className="actionHint"><LockKeyhole size={13} /> Your details stay private.</span> : <Button className="backButton" variant="outline" onClick={back}><ArrowLeft size={15} /> Back</Button>}<Button className="primaryButton" onClick={() => step === 3 ? (validate() && setState((old) => ({ ...old, done: true }))) : next()}>{step === 3 ? "Complete demo setup" : "Continue"} <ArrowRight size={15} /></Button></div>}
                <div className="wizardFooter"><span><LockKeyhole size={12} /> Secure setup</span><span><i /> Demo checkout</span><span>Need a hand? <a href="mailto:hello@northstar.example">Talk to us</a></span></div>
            </section>
        </main>
        <footer className="pageFooter"><span>© 2026 Northstar Workspace <i>·</i> Demo experience</span><span>Built by <a href="https://www.ashishranjan.net" target="_blank" rel="noreferrer">Ashish Ranjan</a></span></footer>
    </Box>;
}

function Review({ title, number, onEdit, children }) {
    return <div className="reviewSection"><div className="reviewTitle"><span>{number}</span><strong>{title}</strong><button type="button" onClick={onEdit}>Edit</button></div><div className="reviewValues">{children}</div></div>;
}

export default function App() {
    return <ChakraProvider value={defaultSystem}><AppContent /></ChakraProvider>;
}
