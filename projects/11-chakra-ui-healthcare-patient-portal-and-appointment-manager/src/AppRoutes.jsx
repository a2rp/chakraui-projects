import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { config } from "./config";
import Loading from "./components/loading";

const routes = config.navigation.map(({ path, load }) => ({ path, Page: lazy(load) }));
const NotFound = lazy(() => import("./pages/notFound"));

export default function AppRoutes() {
    const location = useLocation();

    return (
        <Suspense key={location.pathname} fallback={<Loading />}>
            <Routes>
                {routes.map(({ path, Page }) => <Route key={path} path={path} element={<Page />} />)}
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Suspense>
    );
}
