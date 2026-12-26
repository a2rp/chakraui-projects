import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Spinner, Text, VStack } from "@chakra-ui/react";
import { routes } from "./config";

const NotFound = lazy(() => import("./pages/notFound"));
const pageRoutes = routes.map(({ path, load }) => ({ path, Page: lazy(load) }));

function LoadingState() {
    return (
        <VStack role="status" aria-live="polite" aria-label="Loading page" py="20" gap="3">
            <Spinner colorPalette="teal" />
            <Text color="fg.muted">Loading interaction patterns</Text>
        </VStack>
    );
}

export default function AppRoutes() {
    const { pathname } = useLocation();
    return (
        <Suspense key={pathname} fallback={<LoadingState />}>
            <Routes>
                {pageRoutes.map(({ path, Page }) => <Route key={path} path={path} element={<Page />} />)}
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Suspense>
    );
}
