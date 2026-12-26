import { lazy, Suspense } from "react";
import { Box, Center, Spinner, Text } from "@chakra-ui/react";
import { Route, Routes, useLocation } from "react-router-dom";
import { config } from "./config";

const routes = config.routes.map(({ path, load }) => ({ path, Component: lazy(load) }));
const NotFound = lazy(() => import("./pages/notFound"));

export default function AppRoutes() {
    const location = useLocation();

    return (
        <Suspense key={location.pathname} fallback={<Center py="24"><Box textAlign="center"><Spinner color="teal.500" /><Text mt="3" color="fg.muted">Loading your trips...</Text></Box></Center>}>
            <Routes>
                {routes.map(({ path, Component }) => <Route key={path} path={path} element={<Component />} />)}
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Suspense>
    );
}
