import { lazy, Suspense } from "react";
import { Box, Container, Text } from "@chakra-ui/react";
import { Route, Routes } from "react-router-dom";

const Overview = lazy(() => import("./pages/home"));
const Transitions = lazy(() => import("./pages/transitions"));
const MotionPatterns = lazy(() => import("./pages/patterns"));
const ReducedMotion = lazy(() => import("./pages/reducedMotion"));
const NotFound = lazy(() => import("./pages/notFound"));

export default function AppRoutes() {
    return <Suspense fallback={<Container maxW="6xl" py="12"><Box aria-live="polite" p="5" rounded="xl" bg="white" borderWidth="1px" borderColor="gray.200" _dark={{ bg: "gray.900", borderColor: "gray.700" }}><Text color="gray.600" _dark={{ color: "gray.300" }}>Loading this motion lab...</Text></Box></Container>}><Routes><Route path="/" element={<Overview />} /><Route path="/transitions" element={<Transitions />} /><Route path="/patterns" element={<MotionPatterns />} /><Route path="/reduced-motion" element={<ReducedMotion />} /><Route path="*" element={<NotFound />} /></Routes></Suspense>;
}
