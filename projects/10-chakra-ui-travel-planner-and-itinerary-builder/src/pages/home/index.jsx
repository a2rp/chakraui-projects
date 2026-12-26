import { Box, Button, Container, Heading, HStack, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { TbArrowUpRight, TbCalendar, TbMapPin, TbPlus, TbSparkles } from "react-icons/tb";
import TripCard from "../../components/TripCard";
import { useTrips } from "../../data/useTrips";

export default function HomePage() {
    const { trips } = useTrips();
    const activityCount = trips.reduce((sum, trip) => sum + trip.activities.length, 0);
    const packedCount = trips.reduce((sum, trip) => sum + trip.packingItems.filter((item) => item.packed).length, 0);

    return (
        <Container maxW="6xl" px={{ base: "4", md: "6" }} py={{ base: "8", md: "12" }}>
            <Box position="relative" overflow="hidden" borderRadius="3xl" borderWidth="1px" borderColor="teal.200" bg="teal.subtle" px={{ base: "6", md: "10" }} py={{ base: "8", md: "12" }}>
                <Box position="absolute" w="64" h="64" borderRadius="full" bg="teal.200" opacity="0.2" filter="blur(32px)" right="-12" top="-20" />
                <Stack position="relative" maxW="680px" gap="4">
                    <HStack gap="2" color="teal.fg" fontSize="sm" fontWeight="700"><TbSparkles /><Text>Make the most of getting there</Text></HStack>
                    <Heading fontSize={{ base: "3xl", md: "5xl" }} lineHeight="1.08" letterSpacing="-0.045em">Good trips start with a little room to wander.</Heading>
                    <Text maxW="560px" color="fg.muted" fontSize={{ base: "md", md: "lg" }}>Keep your plans, places, and packing list together, then leave space for the unexpected.</Text>
                    <HStack mt="2" gap="3" flexWrap="wrap">
                        <Button asChild colorPalette="teal"><RouterLink to="/trips/new"><TbPlus /> Plan a trip</RouterLink></Button>
                        <Button asChild variant="outline"><RouterLink to="#your-trips">View your trips <TbArrowUpRight /></RouterLink></Button>
                    </HStack>
                </Stack>
            </Box>

            <SimpleGrid columns={{ base: 1, sm: 3 }} gap="4" mt={{ base: "7", md: "9" }}>
                <SummaryCard icon={<TbMapPin />} label="Trips planned" value={trips.length} />
                <SummaryCard icon={<TbCalendar />} label="Moments saved" value={activityCount} />
                <SummaryCard icon={<TbSparkles />} label="Items packed" value={packedCount} />
            </SimpleGrid>

            <Box id="your-trips" mt={{ base: "10", md: "14" }} scrollMarginTop="96px">
                <HStack justify="space-between" align="end" gap="4" mb="5">
                    <Box>
                        <Text color="teal.600" fontSize="sm" fontWeight="700">YOUR TRAVEL NOTES</Text>
                        <Heading mt="1" size={{ base: "xl", md: "2xl" }} letterSpacing="-0.035em">Your trips</Heading>
                        <Text mt="1" color="fg.muted">Plans in progress, all in one place.</Text>
                    </Box>
                    <Button asChild variant="outline" size="sm" display={{ base: "none", sm: "inline-flex" }}><RouterLink to="/trips/new"><TbPlus /> New trip</RouterLink></Button>
                </HStack>

                {trips.length ? (
                    <SimpleGrid columns={{ base: 1, md: 2 }} gap="4">
                        {trips.map((trip) => <TripCard key={trip.id} trip={trip} />)}
                    </SimpleGrid>
                ) : (
                    <Box textAlign="center" borderWidth="1px" borderStyle="dashed" borderColor="border" borderRadius="2xl" py="14" px="5">
                        <Heading size="md">No trips yet</Heading>
                        <Text mt="2" color="fg.muted">Start with a destination and a few dates. You can plan the rest as you go.</Text>
                        <Button asChild mt="5" colorPalette="teal"><RouterLink to="/trips/new">Create your first trip</RouterLink></Button>
                    </Box>
                )}
            </Box>
        </Container>
    );
}

function SummaryCard({ icon, label, value }) {
    return (
        <HStack gap="3" borderWidth="1px" borderColor="border" borderRadius="xl" p="4" bg="bg.panel">
            <Box p="2.5" borderRadius="lg" bg="bg.subtle" color="teal.600">{icon}</Box>
            <Stack gap="0"><Text fontSize="sm" color="fg.muted">{label}</Text><Text fontSize="xl" fontWeight="700">{value}</Text></Stack>
        </HStack>
    );
}
