import { Badge, Box, HStack, Link, Stack, Text } from "@chakra-ui/react";
import { TbArrowUpRight, TbCalendar, TbMapPin } from "react-icons/tb";
import { Link as RouterLink } from "react-router-dom";
import { tripDateRange, tripDays } from "../data/trip-utils";

export default function TripCard({ trip }) {
    const packed = trip.packingItems.filter((item) => item.packed).length;

    return (
        <Link asChild display="block" _hover={{ textDecoration: "none", transform: "translateY(-2px)" }} transition="transform 160ms ease">
            <RouterLink to={`/trips/${trip.id}`}>
                <Box h="full" borderWidth="1px" borderColor="border" borderRadius="2xl" bg="bg.panel" p={{ base: "5", md: "6" }}>
                    <HStack justify="space-between" align="start">
                        <Box p="3" borderRadius="xl" bg="teal.subtle" color="teal.fg"><TbMapPin size="21" /></Box>
                        <Badge colorPalette="teal" variant="subtle">{tripDays(trip.startDate, trip.endDate)} days</Badge>
                    </HStack>
                    <HeadingBlock destination={trip.destination} />
                    <HStack mt="4" gap="2" color="fg.muted" fontSize="sm"><TbCalendar /><Text>{tripDateRange(trip)}</Text></HStack>
                    <HStack mt="6" justify="space-between" borderTopWidth="1px" borderColor="border" pt="4">
                        <Text color="fg.muted" fontSize="sm">{trip.activities.length} {trip.activities.length === 1 ? "plan" : "plans"}</Text>
                        <Text color="fg.muted" fontSize="sm">{packed}/{trip.packingItems.length} packed</Text>
                    </HStack>
                    <HStack mt="3" color="teal.600" fontWeight="600" fontSize="sm"><Text>Open trip</Text><TbArrowUpRight /></HStack>
                </Box>
            </RouterLink>
        </Link>
    );
}

function HeadingBlock({ destination }) {
    return <Stack mt="5" gap="1"><Text fontSize="xl" fontWeight="700" letterSpacing="-0.025em">{destination}</Text><Text color="fg.muted" fontSize="sm">A little more room to explore.</Text></Stack>;
}
