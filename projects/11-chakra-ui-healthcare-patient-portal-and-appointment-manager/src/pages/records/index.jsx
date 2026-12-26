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
import { TbCalendar, TbFileText, TbSearch, TbShieldCheck, TbVaccine, TbX } from "react-icons/tb";
import { healthRecords } from "../../data/records";
import { formatDate } from "../../data/format";

const filters = ["All records", "Visit summary", "Lab result", "Immunization"];
const recordIcons = {
    "Visit summary": TbFileText,
    "Lab result": TbCalendar,
    Immunization: TbVaccine,
};

export default function RecordsPage() {
    const [filter, setFilter] = useState("All records");
    const [query, setQuery] = useState("");
    const [selectedId, setSelectedId] = useState("");

    const visibleRecords = useMemo(() => {
        const normalized = query.trim().toLowerCase();
        return healthRecords.filter((record) => {
            const matchesType = filter === "All records" || record.type === filter;
            const matchesQuery = !normalized || `${record.title} ${record.type} ${record.provider} ${record.summary}`.toLowerCase().includes(normalized);
            return matchesType && matchesQuery;
        });
    }, [filter, query]);

    const selectedRecord = healthRecords.find((record) => record.id === selectedId);

    return (
        <Container maxW="7xl" px={{ base: "4", lg: "8" }} py={{ base: "7", md: "10" }}>
            <HStack justify="space-between" align="start" gap="4" flexWrap="wrap" mb="7">
                <Box>
                    <HStack color="teal.700" _dark={{ color: "teal.200" }} fontSize="sm" fontWeight="750"><TbFileText /><Text>YOUR CARE HISTORY</Text></HStack>
                    <Heading mt="2" fontSize={{ base: "3xl", md: "4xl" }} letterSpacing="-0.04em">Health records</Heading>
                    <Text mt="2" color="fg.muted">Visit notes, lab updates, and immunization records in one place.</Text>
                </Box>
                <HStack borderWidth="1px" borderColor="border" borderRadius="lg" bg="bg.panel" px="3" w={{ base: "full", sm: "280px" }}>
                    <TbSearch color="var(--chakra-colors-fg-muted)" />
                    <Input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search records..." aria-label="Search health records" border="0" px="1" _focusVisible={{ outline: "none", boxShadow: "none" }} />
                </HStack>
            </HStack>

            <HStack gap="2" mb="5" flexWrap="wrap" aria-label="Filter records by type">
                {filters.map((item) => <Button key={item} size="sm" variant={filter === item ? "solid" : "outline"} colorPalette={filter === item ? "teal" : "gray"} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</Button>)}
            </HStack>

            <SimpleGrid columns={{ base: 1, lg: selectedRecord ? 2 : 1 }} gap="5" alignItems="start">
                <Stack gap="3">
                    <Text color="fg.muted" fontSize="sm">{visibleRecords.length} {visibleRecords.length === 1 ? "record" : "records"}</Text>
                    {visibleRecords.map((record) => {
                        const Icon = recordIcons[record.type] || TbFileText;
                        const selected = selectedId === record.id;
                        return (
                            <Box key={record.id} borderWidth="1px" borderColor={selected ? "teal.400" : "border"} borderRadius="2xl" bg="bg.panel" overflow="hidden">
                                <HStack align="start" gap="4" p={{ base: "4", md: "5" }}>
                                    <Box p="2.5" borderRadius="xl" bg="teal.subtle" color="teal.fg"><Icon size="21" /></Box>
                                    <Stack gap="1" flex="1" minW="0">
                                        <HStack justify="space-between" gap="3" flexWrap="wrap">
                                            <Heading size="sm">{record.title}</Heading>
                                            <Text px="2.5" py="1" borderRadius="full" bg="bg.subtle" color="fg.muted" fontSize="xs">{record.status}</Text>
                                        </HStack>
                                        <Text color="fg.muted" fontSize="sm">{record.type} · {formatDate(record.date)} · {record.provider}</Text>
                                        <Text color="fg.muted" fontSize="sm" lineClamp="2">{record.summary}</Text>
                                        <Button size="xs" variant="ghost" alignSelf="start" px="0" color="teal.700" _dark={{ color: "teal.200" }} onClick={() => setSelectedId(selected ? "" : record.id)} aria-expanded={selected}>
                                            {selected ? "Close details" : "View record"}
                                        </Button>
                                    </Stack>
                                </HStack>
                            </Box>
                        );
                    })}
                    {visibleRecords.length === 0 && (
                        <Box borderWidth="1px" borderStyle="dashed" borderColor="border" borderRadius="2xl" p="9" textAlign="center">
                            <TbSearch size="26" style={{ margin: "0 auto" }} />
                            <Heading mt="3" size="sm">No matching records</Heading>
                            <Text mt="1" color="fg.muted" fontSize="sm">Try a different name or record type.</Text>
                            <Button mt="4" size="sm" variant="outline" onClick={() => { setQuery(""); setFilter("All records"); }}>Clear filters</Button>
                        </Box>
                    )}
                </Stack>

                {selectedRecord && (
                    <Box position={{ lg: "sticky" }} top={{ lg: "24" }} borderWidth="1px" borderColor="border" borderRadius="2xl" bg="bg.panel" p={{ base: "5", md: "6" }}>
                        <HStack justify="space-between" align="start" gap="3">
                            <Stack gap="1">
                                <Text color="teal.700" _dark={{ color: "teal.200" }} fontSize="xs" fontWeight="750" letterSpacing="0.06em">RECORD DETAILS</Text>
                                <Heading size="md">{selectedRecord.title}</Heading>
                            </Stack>
                            <Button size="xs" variant="ghost" aria-label="Close record details" onClick={() => setSelectedId("")}><TbX /></Button>
                        </HStack>
                        <Stack mt="5" gap="4">
                            <HStack justify="space-between" borderBottomWidth="1px" borderColor="border" pb="3"><Text color="fg.muted" fontSize="sm">Type</Text><Text fontSize="sm" fontWeight="600">{selectedRecord.type}</Text></HStack>
                            <HStack justify="space-between" borderBottomWidth="1px" borderColor="border" pb="3"><Text color="fg.muted" fontSize="sm">Date</Text><Text fontSize="sm" fontWeight="600">{formatDate(selectedRecord.date)}</Text></HStack>
                            <HStack justify="space-between" borderBottomWidth="1px" borderColor="border" pb="3"><Text color="fg.muted" fontSize="sm">Added by</Text><Text fontSize="sm" fontWeight="600" textAlign="right">{selectedRecord.provider}</Text></HStack>
                            <Box><Text color="fg.muted" fontSize="sm">Summary</Text><Text mt="2" lineHeight="1.7">{selectedRecord.summary}</Text></Box>
                        </Stack>
                        <HStack mt="5" p="3" borderRadius="lg" bg="bg.subtle" align="start" gap="2">
                            <TbShieldCheck style={{ flexShrink: 0, marginTop: 2 }} />
                            <Text color="fg.muted" fontSize="xs">Fictional demo record. It is not a medical result and should not guide care.</Text>
                        </HStack>
                    </Box>
                )}
            </SimpleGrid>
        </Container>
    );
}
