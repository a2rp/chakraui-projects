import {
    Box,
    Button,
    Container,
    Heading,
    HStack,
    Link,
    SimpleGrid,
    Stack,
    Text,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import {
    TbArrowRight,
    TbCalendar,
    TbClipboardHeart,
    TbFileText,
    TbPill,
    TbPlus,
    TbShieldCheck,
} from "react-icons/tb";
import { usePortal } from "../../data/usePortal";
import { healthRecords, prescriptions } from "../../data/records";
import { formatDate, formatTime } from "../../data/format";

const MetricCard = ({ icon: Icon, label, value, detail, color = "teal" }) => (
    <Box borderWidth="1px" borderColor="border" borderRadius="2xl" bg="bg.panel" p="5">
        <HStack align="start" gap="3">
            <Box p="2.5" borderRadius="xl" bg={`${color}.subtle`} color={`${color}.fg`}>
                <Icon size="20" />
            </Box>
            <Stack gap="0.5">
                <Text color="fg.muted" fontSize="sm">{label}</Text>
                <Text fontSize="2xl" fontWeight="750" lineHeight="1.1">{value}</Text>
                <Text color="fg.muted" fontSize="xs">{detail}</Text>
            </Stack>
        </HStack>
    </Box>
);

export default function HomePage() {
    const { appointments, refillRequests } = usePortal();
    const upcoming = appointments
        .filter((appointment) => appointment.status === "upcoming")
        .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
    const nextAppointment = upcoming[0];
    const refillDue = prescriptions.filter((prescription) => prescription.refills === 0).length;
    const completedVisits = appointments.filter((appointment) => appointment.status === "completed").length;

    return (
        <Container maxW="7xl" px={{ base: "4", lg: "8" }} py={{ base: "7", md: "10" }}>
            <HStack justify="space-between" align="start" gap="4" flexWrap="wrap" mb="7">
                <Box>
                    <Text color="teal.700" _dark={{ color: "teal.200" }} fontSize="sm" fontWeight="750" letterSpacing="0.07em">MEMBER PORTAL</Text>
                    <Heading mt="2" fontSize={{ base: "3xl", md: "4xl" }} letterSpacing="-0.04em">Good morning, Maya</Heading>
                    <Text mt="2" color="fg.muted">Your care, clearly organized.</Text>
                </Box>
                <Button asChild colorPalette="teal" size="sm">
                    <RouterLink to="/appointments"><TbPlus /> Book an appointment</RouterLink>
                </Button>
            </HStack>

            <Box borderWidth="1px" borderColor="teal.200" borderRadius="3xl" bg="teal.subtle" p={{ base: "6", md: "9" }} mb="6">
                <SimpleGrid columns={{ base: 1, md: 2 }} gap="7" alignItems="center">
                    <Stack gap="4">
                        <HStack color="teal.fg" fontSize="sm" fontWeight="700"><TbShieldCheck /><Text>YOUR CARE AT A GLANCE</Text></HStack>
                        <Heading maxW="650px" fontSize={{ base: "2xl", md: "4xl" }} letterSpacing="-0.04em">Feel ready for your next visit.</Heading>
                        <Text maxW="580px" color="fg.muted">Keep upcoming appointments, care notes, and medication refills together in one simple place.</Text>
                        <HStack gap="3" flexWrap="wrap">
                            <Button asChild colorPalette="teal"><RouterLink to="/appointments">View appointments <TbArrowRight /></RouterLink></Button>
                            <Button asChild variant="outline"><RouterLink to="/records">Explore health records</RouterLink></Button>
                        </HStack>
                    </Stack>
                    <Box justifySelf={{ md: "end" }} w="full" maxW="390px" borderWidth="1px" borderColor="border" borderRadius="2xl" bg="bg.panel" p="5">
                        <HStack justify="space-between" align="start">
                            <Stack gap="1">
                                <Text color="fg.muted" fontSize="sm">NEXT APPOINTMENT</Text>
                                <Heading size="md">{nextAppointment?.title || "No upcoming visits"}</Heading>
                            </Stack>
                            <Box p="2.5" borderRadius="xl" bg="teal.subtle" color="teal.fg"><TbCalendar size="21" /></Box>
                        </HStack>
                        {nextAppointment ? (
                            <Stack mt="5" gap="1">
                                <Text fontWeight="650">{formatDate(nextAppointment.date, { weekday: "long", month: "long", day: "numeric" })} at {formatTime(nextAppointment.time)}</Text>
                                <Text color="fg.muted" fontSize="sm">{nextAppointment.provider} · {nextAppointment.specialty}</Text>
                                <Text color="fg.muted" fontSize="sm">{nextAppointment.location}</Text>
                            </Stack>
                        ) : <Text mt="4" color="fg.muted" fontSize="sm">Book a visit when you are ready.</Text>}
                    </Box>
                </SimpleGrid>
            </Box>

            <SimpleGrid columns={{ base: 1, sm: 2, xl: 4 }} gap="4">
                <MetricCard icon={TbCalendar} label="Upcoming appointments" value={upcoming.length} detail="Scheduled with your care team" />
                <MetricCard icon={TbPill} label="Active prescriptions" value={prescriptions.filter((item) => item.status === "Active").length} detail="Saved to your demo profile" color="blue" />
                <MetricCard icon={TbFileText} label="Health records" value={healthRecords.length} detail="Visits, labs, and immunizations" color="purple" />
                <MetricCard icon={TbClipboardHeart} label="Refills to review" value={Math.max(0, refillDue - refillRequests.length)} detail={`${completedVisits} completed visit${completedVisits === 1 ? "" : "s"} on file`} color="orange" />
            </SimpleGrid>

            <SimpleGrid columns={{ base: 1, lg: 2 }} gap="5" mt="7" alignItems="start">
                <Box borderWidth="1px" borderColor="border" borderRadius="2xl" bg="bg.panel" overflow="hidden">
                    <HStack justify="space-between" p="5" borderBottomWidth="1px" borderColor="border">
                        <Stack gap="0.5"><Heading size="md">Upcoming appointments</Heading><Text color="fg.muted" fontSize="sm">Your next visits and care check-ins</Text></Stack>
                        <Link asChild color="teal.700" _dark={{ color: "teal.200" }} fontSize="sm" fontWeight="650"><RouterLink to="/appointments">All visits <TbArrowRight /></RouterLink></Link>
                    </HStack>
                    <Stack gap="0" divideY="1px" divideColor="border">
                        {upcoming.slice(0, 2).map((appointment) => (
                            <HStack key={appointment.id} align="start" gap="4" p="5">
                                <Stack align="center" gap="0" minW="54px" p="2" borderRadius="lg" bg="bg.subtle">
                                    <Text color="teal.700" _dark={{ color: "teal.200" }} fontSize="xs" fontWeight="700">{formatDate(appointment.date, { month: "short" }).toUpperCase()}</Text>
                                    <Text fontSize="lg" fontWeight="750">{new Date(`${appointment.date}T12:00:00`).getDate()}</Text>
                                </Stack>
                                <Stack gap="1" flex="1" minW="0">
                                    <Text fontWeight="700">{appointment.title}</Text>
                                    <Text color="fg.muted" fontSize="sm">{appointment.provider} · {appointment.specialty}</Text>
                                    <Text color="fg.muted" fontSize="sm">{formatTime(appointment.time)} · {appointment.location}</Text>
                                </Stack>
                            </HStack>
                        ))}
                        {upcoming.length === 0 && <Text p="5" color="fg.muted" fontSize="sm">You do not have a visit scheduled yet.</Text>}
                    </Stack>
                </Box>

                <Box borderWidth="1px" borderColor="border" borderRadius="2xl" bg="bg.panel" overflow="hidden">
                    <HStack justify="space-between" p="5" borderBottomWidth="1px" borderColor="border">
                        <Stack gap="0.5"><Heading size="md">Recent health records</Heading><Text color="fg.muted" fontSize="sm">Your latest care updates</Text></Stack>
                        <Link asChild color="teal.700" _dark={{ color: "teal.200" }} fontSize="sm" fontWeight="650"><RouterLink to="/records">Open records <TbArrowRight /></RouterLink></Link>
                    </HStack>
                    <Stack gap="0" divideY="1px" divideColor="border">
                        {healthRecords.slice(0, 2).map((record) => (
                            <HStack key={record.id} gap="3" p="5">
                                <Box p="2.5" borderRadius="lg" bg="bg.subtle" color="teal.700" _dark={{ color: "teal.200" }}><TbFileText size="19" /></Box>
                                <Stack gap="0.5" flex="1"><Text fontWeight="650">{record.title}</Text><Text color="fg.muted" fontSize="sm">{record.type} · {formatDate(record.date)}</Text></Stack>
                                <Text color="fg.muted" fontSize="xs">{record.status}</Text>
                            </HStack>
                        ))}
                    </Stack>
                </Box>
            </SimpleGrid>
        </Container>
    );
}
