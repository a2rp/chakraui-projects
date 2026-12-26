import { useMemo, useState } from "react";
import {
    Box,
    Button,
    Container,
    Heading,
    HStack,
    Input,
    SimpleGrid,
    Stack,
    Text,
} from "@chakra-ui/react";
import { TbCheck, TbClock, TbPill, TbSearch, TbShieldCheck } from "react-icons/tb";
import { prescriptions } from "../../data/records";
import { usePortal } from "../../data/usePortal";
import { formatDate } from "../../data/format";

const filters = ["All prescriptions", "Active", "Refill due"];

export default function PrescriptionsPage() {
    const { refillRequests, requestRefill } = usePortal();
    const [filter, setFilter] = useState("All prescriptions");
    const [query, setQuery] = useState("");

    const visiblePrescriptions = useMemo(() => {
        const normalized = query.trim().toLowerCase();
        return prescriptions.filter((prescription) => {
            const matchesFilter = filter === "All prescriptions"
                || (filter === "Active" && prescription.status === "Active")
                || (filter === "Refill due" && prescription.refills === 0);
            const matchesQuery = !normalized || `${prescription.name} ${prescription.dosage} ${prescription.prescriber} ${prescription.pharmacy}`.toLowerCase().includes(normalized);
            return matchesFilter && matchesQuery;
        });
    }, [filter, query]);

    const dueCount = prescriptions.filter((item) => item.refills === 0).length;
    const requestedCount = refillRequests.filter((id) => prescriptions.some((item) => item.id === id)).length;

    return (
        <Container maxW="7xl" px={{ base: "4", lg: "8" }} py={{ base: "7", md: "10" }}>
            <HStack justify="space-between" align="start" gap="4" flexWrap="wrap" mb="7">
                <Box>
                    <HStack color="teal.700" _dark={{ color: "teal.200" }} fontSize="sm" fontWeight="750"><TbPill /><Text>MEDICATION OVERVIEW</Text></HStack>
                    <Heading mt="2" fontSize={{ base: "3xl", md: "4xl" }} letterSpacing="-0.04em">Prescriptions</Heading>
                    <Text mt="2" color="fg.muted">Review your demo medication list and refill reminders.</Text>
                </Box>
                <HStack borderWidth="1px" borderColor="border" borderRadius="lg" bg="bg.panel" px="3" w={{ base: "full", sm: "280px" }}>
                    <TbSearch color="var(--chakra-colors-fg-muted)" />
                    <Input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search prescriptions..." aria-label="Search prescriptions" border="0" px="1" _focusVisible={{ outline: "none", boxShadow: "none" }} />
                </HStack>
            </HStack>

            <SimpleGrid columns={{ base: 1, sm: 3 }} gap="4" mb="6">
                <SummaryCard label="Listed medications" value={prescriptions.length} detail="Fictional demo list" icon={TbPill} />
                <SummaryCard label="Active" value={prescriptions.filter((item) => item.status === "Active").length} detail="Saved to this browser" icon={TbCheck} />
                <SummaryCard label="Refill reminders" value={Math.max(0, dueCount - requestedCount)} detail="Review with your care team" icon={TbClock} />
            </SimpleGrid>

            <HStack gap="2" mb="5" flexWrap="wrap" aria-label="Filter prescriptions">
                {filters.map((item) => <Button key={item} size="sm" variant={filter === item ? "solid" : "outline"} colorPalette={filter === item ? "teal" : "gray"} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</Button>)}
            </HStack>

            <SimpleGrid columns={{ base: 1, xl: 2 }} gap="4" alignItems="start">
                {visiblePrescriptions.map((prescription) => {
                    const requested = refillRequests.includes(prescription.id);
                    const due = prescription.refills === 0;
                    return (
                        <Box key={prescription.id} borderWidth="1px" borderColor="border" borderRadius="2xl" bg="bg.panel" p={{ base: "5", md: "6" }}>
                            <HStack justify="space-between" align="start" gap="4">
                                <HStack align="start" gap="3">
                                    <Box p="2.5" borderRadius="xl" bg={due ? "orange.subtle" : "teal.subtle"} color={due ? "orange.fg" : "teal.fg"}><TbPill size="21" /></Box>
                                    <Stack gap="1">
                                        <Heading size="md">{prescription.name}</Heading>
                                        <Text color="fg.muted" fontSize="sm">{prescription.dosage}</Text>
                                    </Stack>
                                </HStack>
                                <Text px="2.5" py="1" borderRadius="full" bg={due ? "orange.subtle" : "teal.subtle"} color={due ? "orange.fg" : "teal.fg"} fontSize="xs" fontWeight="650" whiteSpace="nowrap">{due ? "Refill due" : prescription.status}</Text>
                            </HStack>

                            <SimpleGrid columns={{ base: 1, sm: 2 }} gap="3" mt="5" p="4" borderRadius="xl" bg="bg.subtle">
                                <Detail label="Prescribed by" value={prescription.prescriber} />
                                <Detail label="Refills remaining" value={prescription.refills} />
                                <Detail label="Review date" value={formatDate(prescription.refillDate)} />
                                <Detail label="Pharmacy" value={prescription.pharmacy} />
                            </SimpleGrid>

                            <HStack justify="space-between" align="start" mt="5" gap="3" flexWrap="wrap">
                                <Text maxW="340px" color="fg.muted" fontSize="xs">A demo request only. It does not contact a pharmacy or change a real prescription.</Text>
                                {due ? (
                                    <Button size="sm" colorPalette={requested ? "gray" : "teal"} variant={requested ? "outline" : "solid"} disabled={requested} onClick={() => requestRefill(prescription.id)}>
                                        {requested ? <><TbCheck /> Request saved</> : "Request refill"}
                                    </Button>
                                ) : <Text color="teal.700" _dark={{ color: "teal.200" }} fontSize="sm" fontWeight="650">No refill needed yet</Text>}
                            </HStack>
                        </Box>
                    );
                })}
                {visiblePrescriptions.length === 0 && (
                    <Box gridColumn="1 / -1" borderWidth="1px" borderStyle="dashed" borderColor="border" borderRadius="2xl" p="9" textAlign="center">
                        <TbSearch size="26" style={{ margin: "0 auto" }} />
                        <Heading mt="3" size="sm">No prescriptions found</Heading>
                        <Text mt="1" color="fg.muted" fontSize="sm">Try another search or filter.</Text>
                        <Button mt="4" size="sm" variant="outline" onClick={() => { setFilter("All prescriptions"); setQuery(""); }}>Clear filters</Button>
                    </Box>
                )}
            </SimpleGrid>

            <HStack mt="6" p="4" align="start" gap="3" borderRadius="xl" bg="bg.subtle">
                <TbShieldCheck style={{ flexShrink: 0, marginTop: 2 }} />
                <Text color="fg.muted" fontSize="sm">This portal uses fictional medication information for interface demonstration. For prescription questions, contact your clinician or pharmacy directly.</Text>
            </HStack>
        </Container>
    );
}

function SummaryCard({ label, value, detail, icon: Icon }) {
    return (
        <Box borderWidth="1px" borderColor="border" borderRadius="2xl" bg="bg.panel" p="5">
            <HStack gap="3" align="start">
                <Box p="2.5" borderRadius="xl" bg="teal.subtle" color="teal.fg"><Icon size="20" /></Box>
                <Stack gap="0.5"><Text color="fg.muted" fontSize="sm">{label}</Text><Text fontSize="2xl" fontWeight="750" lineHeight="1.1">{value}</Text><Text color="fg.muted" fontSize="xs">{detail}</Text></Stack>
            </HStack>
        </Box>
    );
}

function Detail({ label, value }) {
    return <Stack gap="0.5" minW="0"><Text color="fg.muted" fontSize="xs">{label}</Text><Text fontSize="sm" fontWeight="600" lineClamp="2">{value}</Text></Stack>;
}
