import { useMemo, useState } from "react";
import {
    Box,
    Button,
    Container,
    Field,
    Heading,
    HStack,
    IconButton,
    Input,
    SimpleGrid,
    Stack,
    Text,
} from "@chakra-ui/react";
import {
    TbCalendar,
    TbCheck,
    TbClock,
    TbMapPin,
    TbPencil,
    TbPlus,
    TbShieldCheck,
    TbStethoscope,
    TbX,
} from "react-icons/tb";
import { usePortal } from "../../data/usePortal";
import { formatDate, formatTime } from "../../data/format";

const emptyForm = {
    title: "",
    provider: "Dr. Elena Morris",
    specialty: "Primary care",
    date: "",
    time: "10:00",
    location: "North Clinic, Suite 204",
};

const careTeam = [
    { provider: "Dr. Elena Morris", specialty: "Primary care", location: "North Clinic, Suite 204" },
    { provider: "Dr. Jordan Kim", specialty: "Dermatology", location: "Harbor Medical Center, Floor 3" },
    { provider: "Dr. Samuel Rivera", specialty: "Cardiology", location: "Harbor Medical Center, Floor 2" },
];

function getToday() {
    const now = new Date();
    const offset = now.getTimezoneOffset();
    return new Date(now.getTime() - offset * 60_000).toISOString().slice(0, 10);
}

function AppointmentCard({ appointment, onEdit, onCancel, canceling, onConfirmCancel, onKeep }) {
    const cancelled = appointment.status === "cancelled";
    const completed = appointment.status === "completed";

    return (
        <Box borderWidth="1px" borderColor="border" borderRadius="2xl" bg="bg.panel" p={{ base: "4", md: "5" }}>
            <FlexCard appointment={appointment} />
            {canceling && (
                <HStack mt="4" p="3" borderRadius="lg" bg="orange.subtle" justify="space-between" gap="3" flexWrap="wrap">
                    <Text fontSize="sm">Cancel this appointment?</Text>
                    <HStack>
                        <Button size="xs" variant="ghost" onClick={onKeep}>Keep visit</Button>
                        <Button size="xs" colorPalette="red" onClick={onConfirmCancel}>Confirm cancellation</Button>
                    </HStack>
                </HStack>
            )}
            {!completed && !cancelled && !canceling && (
                <HStack mt="4" gap="2">
                    <Button size="sm" variant="outline" onClick={onEdit}><TbPencil /> Reschedule</Button>
                    <Button size="sm" variant="ghost" colorPalette="red" onClick={onCancel}><TbX /> Cancel</Button>
                </HStack>
            )}
        </Box>
    );
}

function FlexCard({ appointment }) {
    const statusLabel = appointment.status === "cancelled" ? "Cancelled" : appointment.status === "completed" ? "Completed" : "Upcoming";
    return (
        <HStack align="start" gap="4">
            <Stack align="center" gap="0" minW="60px" p="2.5" borderRadius="xl" bg={appointment.status === "upcoming" ? "teal.subtle" : "bg.subtle"} color={appointment.status === "upcoming" ? "teal.fg" : "fg.muted"}>
                <Text fontSize="xs" fontWeight="750">{formatDate(appointment.date, { month: "short" }).toUpperCase()}</Text>
                <Text fontSize="xl" fontWeight="750">{new Date(`${appointment.date}T12:00:00`).getDate()}</Text>
            </Stack>
            <Stack gap="2" flex="1" minW="0">
                <HStack justify="space-between" align="start" gap="3">
                    <Stack gap="0.5">
                        <Heading size="sm">{appointment.title}</Heading>
                        <Text color="fg.muted" fontSize="sm">{appointment.provider} · {appointment.specialty}</Text>
                    </Stack>
                    <Text px="2.5" py="1" borderRadius="full" bg={appointment.status === "upcoming" ? "teal.subtle" : "bg.subtle"} color={appointment.status === "upcoming" ? "teal.fg" : "fg.muted"} fontSize="xs" fontWeight="650" whiteSpace="nowrap">{statusLabel}</Text>
                </HStack>
                <HStack color="fg.muted" gap="4" flexWrap="wrap" fontSize="sm">
                    <HStack gap="1.5"><TbClock /><Text>{formatTime(appointment.time)}</Text></HStack>
                    <HStack gap="1.5"><TbMapPin /><Text>{appointment.location}</Text></HStack>
                </HStack>
            </Stack>
        </HStack>
    );
}

export default function AppointmentsPage() {
    const { appointments, saveAppointment, cancelAppointment } = usePortal();
    const [filter, setFilter] = useState("Upcoming");
    const [formOpen, setFormOpen] = useState(false);
    const [editingId, setEditingId] = useState("");
    const [form, setForm] = useState(emptyForm);
    const [error, setError] = useState("");
    const [cancelingId, setCancelingId] = useState("");

    const visibleAppointments = useMemo(() => {
        const sorted = [...appointments].sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
        if (filter === "All visits") return sorted;
        if (filter === "Upcoming") return sorted.filter((item) => item.status === "upcoming");
        return sorted.filter((item) => item.status !== "upcoming");
    }, [appointments, filter]);

    const openNewForm = () => {
        setForm(emptyForm);
        setEditingId("");
        setError("");
        setFormOpen(true);
    };

    const editAppointment = (appointment) => {
        setEditingId(appointment.id);
        setForm({ title: appointment.title, provider: appointment.provider, specialty: appointment.specialty, date: appointment.date, time: appointment.time, location: appointment.location });
        setError("");
        setFormOpen(true);
    };

    const updateField = (key) => (event) => {
        const value = event.target.value;
        if (key === "provider") {
            const provider = careTeam.find((person) => person.provider === value);
            setForm((current) => ({ ...current, provider: value, specialty: provider?.specialty || current.specialty, location: provider?.location || current.location }));
        } else {
            setForm((current) => ({ ...current, [key]: value }));
        }
        setError("");
    };

    const submitAppointment = (event) => {
        event.preventDefault();
        if (!form.title.trim() || !form.date || !form.time) {
            setError("Add a visit reason, date, and time to continue.");
            return;
        }
        if (form.date < getToday()) {
            setError("Choose today or a future date for your appointment.");
            return;
        }
        saveAppointment({ ...form, title: form.title.trim() }, editingId || undefined);
        setFormOpen(false);
        setEditingId("");
        setForm(emptyForm);
    };

    return (
        <Container maxW="7xl" px={{ base: "4", lg: "8" }} py={{ base: "7", md: "10" }}>
            <HStack justify="space-between" align="start" gap="4" flexWrap="wrap" mb="7">
                <Box>
                    <HStack color="teal.700" _dark={{ color: "teal.200" }} fontSize="sm" fontWeight="750"><TbCalendar /><Text>YOUR CARE SCHEDULE</Text></HStack>
                    <Heading mt="2" fontSize={{ base: "3xl", md: "4xl" }} letterSpacing="-0.04em">Appointments</Heading>
                    <Text mt="2" color="fg.muted">Plan your next visit and keep your schedule up to date.</Text>
                </Box>
                <Button colorPalette="teal" onClick={openNewForm}><TbPlus /> Schedule a visit</Button>
            </HStack>

            <SimpleGrid columns={{ base: 1, lg: 3 }} gap="5" alignItems="start">
                <Box gridColumn={{ lg: "span 2" }}>
                    <HStack gap="2" mb="4" flexWrap="wrap">
                        {["Upcoming", "Past and cancelled", "All visits"].map((item) => (
                            <Button key={item} size="sm" variant={filter === item ? "solid" : "outline"} colorPalette={filter === item ? "teal" : "gray"} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</Button>
                        ))}
                    </HStack>
                    {formOpen && (
                        <Box as="form" onSubmit={submitAppointment} borderWidth="1px" borderColor="teal.200" borderRadius="2xl" bg="bg.panel" p={{ base: "5", md: "6" }} mb="5">
                            <HStack justify="space-between" mb="5" gap="3">
                                <Stack gap="0.5"><Heading size="md">{editingId ? "Reschedule appointment" : "Schedule an appointment"}</Heading><Text color="fg.muted" fontSize="sm">Choose a visit with your Harbor Health care team.</Text></Stack>
                                <IconButton aria-label="Close appointment form" variant="ghost" onClick={() => { setFormOpen(false); setError(""); }}><TbX /></IconButton>
                            </HStack>
                            <SimpleGrid columns={{ base: 1, sm: 2 }} gap="4">
                                <Field.Root required gridColumn={{ sm: "span 2" }}>
                                    <Field.Label>Visit reason</Field.Label>
                                    <Input value={form.title} onChange={updateField("title")} placeholder="Annual check-in" maxLength={80} />
                                </Field.Root>
                                <Field.Root required>
                                    <Field.Label>Care provider</Field.Label>
                                    <select value={form.provider} onChange={updateField("provider")} aria-label="Care provider">
                                        {careTeam.map((person) => <option key={person.provider} value={person.provider}>{person.provider} · {person.specialty}</option>)}
                                    </select>
                                </Field.Root>
                                <Field.Root required>
                                    <Field.Label>Date</Field.Label>
                                    <Input type="date" min={getToday()} value={form.date} onChange={updateField("date")} />
                                </Field.Root>
                                <Field.Root required>
                                    <Field.Label>Time</Field.Label>
                                    <Input type="time" value={form.time} onChange={updateField("time")} />
                                </Field.Root>
                                <Field.Root>
                                    <Field.Label>Clinic</Field.Label>
                                    <Input value={form.location} readOnly aria-label="Clinic location" />
                                </Field.Root>
                            </SimpleGrid>
                            {error && <Text role="alert" mt="3" color="red.600" fontSize="sm">{error}</Text>}
                            <HStack justify="space-between" mt="5" gap="3" flexWrap="wrap">
                                <Text color="fg.muted" fontSize="xs">Demo scheduling only. No appointment is sent to a clinic.</Text>
                                <Button type="submit" colorPalette="teal"><TbCheck /> {editingId ? "Save new time" : "Confirm visit"}</Button>
                            </HStack>
                        </Box>
                    )}
                    <Stack gap="3">
                        {visibleAppointments.map((appointment) => (
                            <AppointmentCard
                                key={appointment.id}
                                appointment={appointment}
                                canceling={cancelingId === appointment.id}
                                onEdit={() => editAppointment(appointment)}
                                onCancel={() => setCancelingId(appointment.id)}
                                onConfirmCancel={() => { cancelAppointment(appointment.id); setCancelingId(""); }}
                                onKeep={() => setCancelingId("")}
                            />
                        ))}
                        {visibleAppointments.length === 0 && (
                            <Box borderWidth="1px" borderStyle="dashed" borderColor="border" borderRadius="2xl" p="8" textAlign="center">
                                <TbCalendar size="28" style={{ margin: "0 auto" }} />
                                <Heading mt="3" size="sm">No visits in this view</Heading>
                                <Text mt="1" color="fg.muted" fontSize="sm">Schedule a visit or choose another filter.</Text>
                                <Button mt="4" size="sm" variant="outline" onClick={openNewForm}><TbPlus /> Schedule a visit</Button>
                            </Box>
                        )}
                    </Stack>
                </Box>

                <Stack gap="4">
                    <Box borderWidth="1px" borderColor="border" borderRadius="2xl" bg="bg.panel" p="5">
                        <HStack gap="3"><Box p="2.5" borderRadius="xl" bg="teal.subtle" color="teal.fg"><TbStethoscope size="20" /></Box><Stack gap="0"><Heading size="sm">Your care team</Heading><Text color="fg.muted" fontSize="xs">Demo provider list</Text></Stack></HStack>
                        <Stack mt="4" gap="3">
                            {careTeam.slice(0, 2).map((person) => <Stack key={person.provider} gap="0.5"><Text fontSize="sm" fontWeight="650">{person.provider}</Text><Text color="fg.muted" fontSize="xs">{person.specialty}</Text></Stack>)}
                        </Stack>
                    </Box>
                    <Box borderWidth="1px" borderColor="border" borderRadius="2xl" bg="bg.subtle" p="5">
                        <HStack gap="2" color="teal.700" _dark={{ color: "teal.200" }}><TbShieldCheck /><Text fontWeight="700" fontSize="sm">Before your visit</Text></HStack>
                        <Text mt="3" color="fg.muted" fontSize="sm">Bring your questions and an up-to-date medication list. This demo does not contact a clinic or confirm real appointments.</Text>
                    </Box>
                </Stack>
            </SimpleGrid>
        </Container>
    );
}
