import { useMemo, useState } from "react";
import { Box, Button, Container, Field, Heading, HStack, IconButton, Input, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { Link as RouterLink, useParams } from "react-router-dom";
import { TbArrowLeft, TbCalendar, TbClock, TbMapPin, TbPencil, TbPlus, TbTrash, TbX } from "react-icons/tb";
import { useTrips } from "../../data/useTrips";
import { formatDate } from "../../data/trip-utils";

const blankActivity = { title: "", time: "09:00", place: "" };

function tripDates(startDate, endDate) {
    const dates = [];
    const current = new Date(`${startDate}T12:00:00`);
    const end = new Date(`${endDate}T12:00:00`);
    while (current <= end && dates.length < 60) {
        dates.push(current.toISOString().slice(0, 10));
        current.setDate(current.getDate() + 1);
    }
    return dates;
}

export default function ItineraryPage() {
    const { tripId } = useParams();
    const { trips, addActivity, updateActivity, deleteActivity } = useTrips();
    const trip = trips.find((item) => item.id === tripId);
    const [selectedDate, setSelectedDate] = useState(() => trip?.startDate || "");
    const [form, setForm] = useState(blankActivity);
    const [editingId, setEditingId] = useState("");
    const [error, setError] = useState("");
    const dates = useMemo(() => trip ? tripDates(trip.startDate, trip.endDate) : [], [trip]);

    if (!trip) return <Container maxW="2xl" px="4" py="16"><Heading size="lg">This trip is no longer here.</Heading><Button asChild mt="5" variant="outline"><RouterLink to="/">Back to My trips</RouterLink></Button></Container>;

    const dayActivities = [...trip.activities].filter((activity) => activity.date === selectedDate).sort((a, b) => a.time.localeCompare(b.time));
    const change = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));

    const startEdit = (activity) => {
        setSelectedDate(activity.date);
        setEditingId(activity.id);
        setForm({ title: activity.title, time: activity.time, place: activity.place });
        setError("");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const resetForm = () => {
        setForm(blankActivity);
        setEditingId("");
        setError("");
    };

    const submit = (event) => {
        event.preventDefault();
        if (!form.title.trim() || !form.place.trim()) return setError("Add both a plan and a place.");
        const activity = { date: selectedDate, time: form.time, title: form.title.trim(), place: form.place.trim() };
        if (editingId) updateActivity(trip.id, editingId, activity);
        else addActivity(trip.id, activity);
        resetForm();
    };

    return (
        <Container maxW="6xl" px={{ base: "4", md: "6" }} py={{ base: "7", md: "10" }}>
            <Button asChild variant="ghost" size="sm" color="fg.muted" mb="5"><RouterLink to={`/trips/${trip.id}`}><TbArrowLeft /> Back to {trip.destination}</RouterLink></Button>
            <HStack justify="space-between" align="end" gap="4" flexWrap="wrap" mb="6">
                <Box>
                    <HStack gap="2" color="teal.600" fontSize="sm" fontWeight="700"><TbCalendar /><Text>YOUR DAYS, YOUR PACE</Text></HStack>
                    <Heading mt="2" size={{ base: "2xl", md: "3xl" }} letterSpacing="-0.04em">Trip itinerary</Heading>
                    <Text mt="1" color="fg.muted">{trip.destination}. Keep a plan for the day and room to explore.</Text>
                </Box>
                <Button asChild variant="outline"><RouterLink to={`/trips/${trip.id}`}>Trip overview</RouterLink></Button>
            </HStack>

            <HStack gap="2" overflowX="auto" pb="2" aria-label="Choose itinerary day">
                {dates.map((date, index) => (
                    <Button key={date} flexShrink="0" variant={selectedDate === date ? "solid" : "outline"} colorPalette={selectedDate === date ? "teal" : "gray"} onClick={() => { setSelectedDate(date); resetForm(); }} aria-pressed={selectedDate === date}>
                        <Stack gap="0" align="center"><Text fontSize="xs" opacity="0.8">DAY {index + 1}</Text><Text>{formatDate(date, { weekday: "short", day: "numeric" })}</Text></Stack>
                    </Button>
                ))}
            </HStack>

            <SimpleGrid columns={{ base: 1, lg: 2 }} gap="5" mt="5" alignItems="start">
                <Box borderWidth="1px" borderColor="border" borderRadius="2xl" bg="bg.panel" p={{ base: "5", md: "6" }}>
                    <HStack justify="space-between" gap="3" mb="5">
                        <Box><Text color="teal.600" fontSize="sm" fontWeight="700">DAY PLAN</Text><Heading mt="1" size="lg">{formatDate(selectedDate, { weekday: "long", month: "long", day: "numeric" })}</Heading></Box>
                        <Text color="fg.muted" fontSize="sm">{dayActivities.length} {dayActivities.length === 1 ? "plan" : "plans"}</Text>
                    </HStack>
                    {dayActivities.length ? (
                        <Stack gap="3">
                            {dayActivities.map((activity) => (
                                <HStack key={activity.id} align="start" gap="3" borderWidth="1px" borderColor="border" borderRadius="xl" p="4">
                                    <Text minW="48px" color="teal.600" fontSize="sm" fontWeight="700">{activity.time}</Text>
                                    <Stack gap="1" flex="1" minW="0">
                                        <Text fontWeight="700">{activity.title}</Text>
                                        <HStack color="fg.muted" fontSize="sm"><TbMapPin /><Text>{activity.place}</Text></HStack>
                                    </Stack>
                                    <IconButton aria-label={`Edit ${activity.title}`} size="xs" variant="ghost" onClick={() => startEdit(activity)}><TbPencil /></IconButton>
                                    <IconButton aria-label={`Delete ${activity.title}`} size="xs" variant="ghost" color="red.500" onClick={() => { deleteActivity(trip.id, activity.id); if (editingId === activity.id) resetForm(); }}><TbTrash /></IconButton>
                                </HStack>
                            ))}
                        </Stack>
                    ) : (
                        <Box textAlign="center" borderWidth="1px" borderStyle="dashed" borderColor="border" borderRadius="xl" py="10" px="4">
                            <TbCalendar size="24" color="var(--chakra-colors-teal-600)" />
                            <Heading mt="3" size="sm">A day with room to discover</Heading>
                            <Text mt="1" color="fg.muted" fontSize="sm">Save a meal, a place, or one thing you do not want to miss.</Text>
                        </Box>
                    )}
                </Box>

                <Box borderWidth="1px" borderColor="border" borderRadius="2xl" bg="bg.panel" p={{ base: "5", md: "6" }}>
                    <HStack gap="3"><Box p="2.5" borderRadius="lg" bg="teal.subtle" color="teal.fg">{editingId ? <TbPencil size="20" /> : <TbPlus size="20" />}</Box><Stack gap="0"><Heading size="md">{editingId ? "Edit this plan" : "Add a plan"}</Heading><Text color="fg.muted" fontSize="sm">For {formatDate(selectedDate, { month: "long", day: "numeric" })}</Text></Stack></HStack>
                    <Stack as="form" mt="5" gap="4" onSubmit={submit}>
                        <Field.Root required><Field.Label>Plan</Field.Label><Input autoFocus={Boolean(editingId)} value={form.title} onChange={change("title")} placeholder="Morning market walk" maxLength={80} /></Field.Root>
                        <HStack align="start" gap="3" flexDirection={{ base: "column", sm: "row" }}>
                            <Field.Root required><Field.Label><HStack gap="1"><TbClock /> Time</HStack></Field.Label><Input type="time" value={form.time} onChange={change("time")} /></Field.Root>
                            <Field.Root required><Field.Label><HStack gap="1"><TbMapPin /> Place</HStack></Field.Label><Input value={form.place} onChange={change("place")} placeholder="Neighborhood or address" maxLength={100} /></Field.Root>
                        </HStack>
                        {error && <Text role="alert" color="red.500" fontSize="sm">{error}</Text>}
                        <HStack justify="space-between" gap="3">
                            {editingId ? <Button type="button" variant="ghost" onClick={resetForm}><TbX /> Cancel</Button> : <Text color="fg.muted" fontSize="sm">You can change this later.</Text>}
                            <Button type="submit" colorPalette="teal">{editingId ? "Save changes" : "Add to day"}</Button>
                        </HStack>
                    </Stack>
                </Box>
            </SimpleGrid>
        </Container>
    );
}
