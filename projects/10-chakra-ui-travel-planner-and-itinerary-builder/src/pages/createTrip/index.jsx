import { useState } from "react";
import { Box, Button, Container, Field, Heading, HStack, Input, Stack, Text, Textarea } from "@chakra-ui/react";
import { Link as RouterLink, useNavigate, useSearchParams } from "react-router-dom";
import { TbArrowLeft, TbCalendar, TbMapPin } from "react-icons/tb";
import { useTrips } from "../../data/useTrips";

const blankTrip = { destination: "", startDate: "", endDate: "", notes: "" };

export default function CreateTripPage() {
    const { trips, createTrip, updateTrip } = useTrips();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const editingId = searchParams.get("edit");
    const editingTrip = trips.find((trip) => trip.id === editingId);
    const [form, setForm] = useState(() => editingTrip
        ? { destination: editingTrip.destination, startDate: editingTrip.startDate, endDate: editingTrip.endDate, notes: editingTrip.notes || "" }
        : blankTrip);
    const [error, setError] = useState("");

    const change = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));

    const submit = (event) => {
        event.preventDefault();
        if (!form.destination.trim()) return setError("Add a destination to continue.");
        if (!form.startDate || !form.endDate) return setError("Choose your travel dates.");
        if (form.endDate < form.startDate) return setError("Your return date must be on or after your start date.");
        const details = { ...form, destination: form.destination.trim(), notes: form.notes.trim() };
        if (editingTrip) {
            updateTrip(editingTrip.id, details);
            navigate(`/trips/${editingTrip.id}`);
        } else {
            const trip = createTrip(details);
            navigate(`/trips/${trip.id}`);
        }
    };

    if (editingId && !editingTrip) {
        return <Container maxW="2xl" px="4" py="16"><Heading size="lg">This trip is no longer here.</Heading><Button asChild mt="5" variant="outline"><RouterLink to="/">Back to My trips</RouterLink></Button></Container>;
    }

    return (
        <Container maxW="3xl" px={{ base: "4", md: "6" }} py={{ base: "7", md: "10" }}>
            <Button asChild variant="ghost" size="sm" color="fg.muted" mb="5"><RouterLink to={editingTrip ? `/trips/${editingTrip.id}` : "/"}><TbArrowLeft /> {editingTrip ? "Back to trip" : "Back to My trips"}</RouterLink></Button>
            <Box borderWidth="1px" borderColor="border" borderRadius="2xl" bg="bg.panel" p={{ base: "5", md: "8" }}>
                <HStack gap="2" color="teal.600" fontWeight="700" fontSize="sm"><TbMapPin /><Text>START WITH THE DESTINATION</Text></HStack>
                <Heading mt="3" size={{ base: "xl", md: "2xl" }} letterSpacing="-0.04em">{editingTrip ? "Edit your trip" : "Where are you headed?"}</Heading>
                <Text mt="2" color="fg.muted">Add the basics. You can fill in the day-by-day plans later.</Text>

                <Stack as="form" mt="7" gap="5" onSubmit={submit}>
                    <Field.Root required>
                        <Field.Label>Destination</Field.Label>
                        <Input autoFocus value={form.destination} onChange={change("destination")} placeholder="City, country" maxLength={80} />
                        <Field.HelperText>For example, Kyoto, Japan.</Field.HelperText>
                    </Field.Root>
                    <HStack align="start" gap="4" flexDirection={{ base: "column", sm: "row" }}>
                        <Field.Root required>
                            <Field.Label><HStack gap="1.5"><TbCalendar /> Start date</HStack></Field.Label>
                            <Input type="date" value={form.startDate} onChange={change("startDate")} />
                        </Field.Root>
                        <Field.Root required>
                            <Field.Label><HStack gap="1.5"><TbCalendar /> Return date</HStack></Field.Label>
                            <Input type="date" value={form.endDate} min={form.startDate || undefined} onChange={change("endDate")} />
                        </Field.Root>
                    </HStack>
                    <Field.Root>
                        <Field.Label>Trip note <Text as="span" color="fg.muted" fontWeight="400">(optional)</Text></Field.Label>
                        <Textarea value={form.notes} onChange={change("notes")} placeholder="What are you hoping to make time for?" maxLength={300} rows={3} />
                    </Field.Root>
                    {error && <Text role="alert" color="red.500" fontSize="sm">{error}</Text>}
                    <HStack justify="space-between" pt="2" flexWrap="wrap" gap="3">
                        <Text color="fg.muted" fontSize="sm">Your plans stay in this browser.</Text>
                        <Button type="submit" colorPalette="teal">{editingTrip ? "Save trip" : "Create trip"}</Button>
                    </HStack>
                </Stack>
            </Box>
        </Container>
    );
}
