export const config = {
    website: {
        name: "Northstar Atlas",
        description: "Plan thoughtful trips with a clear itinerary and packing list.",
    },
    routes: [
        { path: "/", load: () => import("./pages/home") },
        { path: "/trips/new", load: () => import("./pages/createTrip") },
        { path: "/trips/:tripId", load: () => import("./pages/trip") },
        { path: "/trips/:tripId/itinerary", load: () => import("./pages/itinerary") },
    ],
};
