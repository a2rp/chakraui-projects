import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

const StudioPage = lazy(() => import("./pages/studio"));
const TokensPage = lazy(() => import("./pages/tokens"));
const ComponentsPage = lazy(() => import("./pages/components"));
const NotFoundPage = lazy(() => import("./pages/notFound"));

const AppRoutes = () => (
    <Suspense fallback={<div className="routeLoading">Opening workspace...</div>}>
        <Routes>
            <Route path="/" element={<StudioPage />} />
            <Route path="/tokens" element={<TokensPage />} />
            <Route path="/components" element={<ComponentsPage />} />
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    </Suspense>
);

export default AppRoutes;
