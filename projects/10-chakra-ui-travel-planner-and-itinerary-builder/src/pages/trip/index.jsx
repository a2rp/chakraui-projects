import { useState } from "react";
import { Box, Button, Container, Heading, HStack, IconButton, Input, Link, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { Link as RouterLink, useNavigate, useParams } from "react-router-dom";
import { TbArrowLeft, TbCalendar, TbCheck, TbCircle, TbListCheck, TbMapPin, TbPencil, TbPlus, TbRoute, TbTrash, TbX } from "react-icons/tb";
import { useTrips } from "../../data/useTrips";
import { formatDate, tripDateRange, tripDays } from "../../data/trip-utils";

export default function TripPage() {
    const { tripId } = useParams();
    const navigate = useNavigate();
    const { trips, deleteTrip, addPackingItem, togglePackingItem, deletePackingItem } = useTrips();
    const trip = trips.find((item) => item.id === tripId);
    const [newItem, setNewItem] = useState("");

    if (!trip) return <Container maxW="2xl" px="4" py="16"><Heading size="lg">This trip is no longer here.</Heading><Button asChild mt="5" variant="outline"><RouterLink to="/">Back to My trips</RouterLink></Button></Container>;

    const packedCount = trip.packingItems.filter((item) => item.packed).length;
    const progress = trip.packingItems.length ? Math.round((packedCount / trip.packingItems.length) * 100) : 0;

    const removeTrip = () => {
        if (window.confirm(`Delete your trip to ${trip.destination}? This also removes its itinerary and packing list.`)) {
            deleteTrip(trip.id);
            navigate("/");
        }
    };

    const submitPackingItem = (event) => {
        event.preventDefault();
        if (!newItem.trim()) return;
        addPackingItem(trip.id, newItem.trim());
        setNewItem("");
    };

    return (
        <Container maxW="6xl" px={{ base: "4", md: "6" }} py={{ base: "7", md: "10" }}>
            <Button asChild variant="ghost" size="sm" color="fg.muted" mb="5"><RouterLink to="/"><TbArrowLeft /> Back to My trips</RouterLink></Button>
            <Box borderWidth="1px" borderColor="teal.200" borderRadius="3xl" bg="teal.subtle" p={{ base: "6", md: "10" }}>
                <HStack justify="space-between" align="start" gap="4" flexWrap="wrap">
                    <Stack gap="3">
                        <HStack color="teal.fg" fontSize="sm" fontWeight="700"><TbMapPin /><Text>YOUR NEXT CHAPTER</Text></HStack>
                        <Heading fontSize={{ base: "3xl", md: "5xl" }} letterSpacing="-0.045em">{trip.destination}</Heading>
                        <HStack color="fg.muted" gap="2"><TbCalendar /><Text>{tripDateRange(trip)}</Text><Text aria-hidden="true">/</Text><Text>{tripDays(trip.startDate, trip.endDate)} days</Text></HStack>
                        {trip.notes && <Text maxW="650px" color="fg.muted">{trip.notes}</Text>}
                    </Stack>
                    <HStack>
                        <Button asChild variant="outline" colorPalette="teal"><RouterLink to={`/trips/new?edit=${trip.id}`}><TbPencil /> Edit</RouterLink></Button>
                        <IconButton aria-label={`Delete trip to ${trip.destination}`} title="Delete trip" variant="ghost" color="red.500" onClick={removeTrip}><TbTrash /></IconButton>
                    </HStack>
                </HStack>
            </Box>

            <SimpleGrid columns={{ base: 1, md: 2 }} gap="5" mt="6" alignItems="start">
                <Box borderWidth="1px" borderColor="border" borderRadius="2xl" bg="bg.panel" p={{ base: "5", md: "6" }}>
                    <HStack justify="space-between" align="start" gap="3">
                        <HStack gap="3"><Box p="2.5" borderRadius="lg" bg="teal.subtle" color="teal.fg"><TbRoute size="21" /></Box><Stack gap="0"><Heading size="md">Day-by-day plan</Heading><Text color="fg.muted" fontSize="sm">{trip.activities.length} {trip.activities.length === 1 ? "moment" : "moments"} saved</Text></Stack></HStack>
                        <Button asChild size="sm" variant="outline"><RouterLink to={`/trips/${trip.id}/itinerary`}>Open itinerary</RouterLink></Button>
                    </HStack>
                    {trip.activities.length ? (
                        <Stack mt="5" gap="3">
                            {[...trip.activities].sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time)).slice(0, 3).map((activity) => (
                                <HStack key={activity.id} align="start" gap="3" borderTopWidth="1px" borderColor="border" pt="3">
                                    <Text minW="52px" color="teal.600" fontSize="sm" fontWeight="600">{formatDate(activity.date)}</Text>
                                    <Stack gap="0"><Text fontWeight="600">{activity.title}</Text><Text color="fg.muted" fontSize="sm">{activity.time} · {activity.place}</Text></Stack>
                                </HStack>
                            ))}
                            {trip.activities.length > 3 && <Link asChild color="teal.600" fontSize="sm" fontWeight="600"><RouterLink to={`/trips/${trip.id}/itinerary`}>See all {trip.activities.length} moments</RouterLink></Link>}
                        </Stack>
                    ) : <Text mt="5" color="fg.muted" fontSize="sm">Add a few plans when you are ready. Leave plenty of space for wandering.</Text>}
                    <Button asChild mt="5" size="sm" colorPalette="teal"><RouterLink to={`/trips/${trip.id}/itinerary`}><TbPlus /> Add to itinerary</RouterLink></Button>
                </Box>

                <Box borderWidth="1px" borderColor="border" borderRadius="2xl" bg="bg.panel" p={{ base: "5", md: "6" }}>
                    <HStack gap="3"><Box p="2.5" borderRadius="lg" bg="blue.subtle" color="blue.fg"><TbListCheck size="21" /></Box><Stack gap="0"><Heading size="md">Packing list</Heading><Text color="fg.muted" fontSize="sm">{packedCount} of {trip.packingItems.length} items ready</Text></Stack></HStack>
                    <Box mt="5" h="1.5" borderRadius="full" bg="bg.subtle" overflow="hidden"><Box h="full" w={`${progress}%`} bg="teal.500" transition="width 180ms ease" /></Box>
                    <Stack mt="4" gap="1">
                        {trip.packingItems.map((item) => (
                            <HStack key={item.id} justify="space-between" gap="2" py="1">
                                <Button aria-label={`${item.packed ? "Unpack" : "Mark packed"}: ${item.label}`} aria-pressed={item.packed} onClick={() => togglePackingItem(trip.id, item.id)} variant="ghost" justifyContent="flex-start" flex="1" gap="2" px="2" color={item.packed ? "fg.muted" : "fg"}>
                                    {item.packed ? <TbCheck color="var(--chakra-colors-teal-600)" /> : <TbCircle color="var(--chakra-colors-fg-muted)" />}
                                    <Text textDecoration={item.packed ? "line-through" : "none"}>{item.label}</Text>
                                </Button>
                                <IconButton aria-label={`Remove ${item.label}`} size="xs" variant="ghost" onClick={() => deletePackingItem(trip.id, item.id)}><TbX /></IconButton>
                            </HStack>
                        ))}
                        {!trip.packingItems.length && <Text color="fg.muted" fontSize="sm">Your packing list is ready for its first item.</Text>}
                    </Stack>
                    <Stack as="form" mt="4" direction={{ base: "column", sm: "row" }} gap="2" onSubmit={submitPackingItem}>
                        <Input aria-label="Packing list item" value={newItem} onChange={(event) => setNewItem(event.target.value)} placeholder="Add an item" maxLength={60} />
                        <Button type="submit" colorPalette="teal" variant="outline"><TbPlus /> Add</Button>
                    </Stack>
                </Box>
            </SimpleGrid>
        </Container>
    );
}
