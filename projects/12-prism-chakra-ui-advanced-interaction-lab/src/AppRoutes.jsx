import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Loading from "./components/loading";

const Overview = lazy(() => import("./pages/home"));
const Inputs = lazy(() => import("./pages/inputs"));
const Collections = lazy(() => import("./pages/collections"));
const Controls = lazy(() => import("./pages/controls"));
const NotFound = lazy(() => import("./pages/notFound"));

export default function AppRoutes() {
    const { pathname } = useLocation();
    return (
        <Suspense fallback={<Loading />} key={pathname}>
            <Routes>
                <Route path="/" element={<Overview />} />
                <Route path="/inputs" element={<Inputs />} />
                <Route path="/collections" element={<Collections />} />
                <Route path="/controls" element={<Controls />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Suspense>
    );
}
