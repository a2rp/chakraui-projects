import { useEffect, useState } from "react";
import { TripsContext } from "./trips-context";

const STORAGE_KEY = "northstar-atlas-trips-v1";
const initialTrips = [
    {
        id: "kyoto-spring",
        destination: "Kyoto, Japan",
        startDate: "2027-04-14",
        endDate: "2027-04-19",
        notes: "A slow week for gardens, small cafes, and evening walks along the river.",
        activities: [
            { id: "kyoto-1", date: "2027-04-14", time: "10:30", title: "Arrive and settle in", place: "Higashiyama" },
            { id: "kyoto-2", date: "2027-04-15", time: "08:00", title: "Walk through the bamboo grove", place: "Arashiyama" },
            { id: "kyoto-3", date: "2027-04-16", time: "16:00", title: "Tea tasting", place: "Gion" },
        ],
        packingItems: [
            { id: "kyoto-p1", label: "Walking shoes", packed: true },
            { id: "kyoto-p2", label: "Travel adapter", packed: false },
            { id: "kyoto-p3", label: "Light rain jacket", packed: false },
        ],
    },
    {
        id: "lisbon-coast",
        destination: "Lisbon, Portugal",
        startDate: "2027-06-02",
        endDate: "2027-06-06",
        notes: "A long weekend for tiled streets, viewpoints, and a day by the coast.",
        activities: [
            { id: "lisbon-1", date: "2027-06-02", time: "14:00", title: "Check in and explore nearby", place: "Alfama" },
            { id: "lisbon-2", date: "2027-06-04", time: "09:15", title: "Train to the coast", place: "Cascais" },
        ],
        packingItems: [
            { id: "lisbon-p1", label: "Sun hat", packed: true },
            { id: "lisbon-p2", label: "Reusable water bottle", packed: false },
        ],
    },
];

const makeId = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;

function readTrips() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : initialTrips;
    } catch {
        return initialTrips;
    }
}

export function TripsProvider({ children }) {
    const [trips, setTrips] = useState(readTrips);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
        } catch {
            // Keep the trip planner usable for the current page when storage is unavailable.
        }
    }, [trips]);

    const createTrip = (details) => {
        const trip = { ...details, id: makeId(), activities: [], packingItems: [] };
        setTrips((current) => [trip, ...current]);
        return trip;
    };

    const updateTrip = (tripId, details) => {
        setTrips((current) => current.map((trip) => trip.id === tripId ? { ...trip, ...details } : trip));
    };

    const deleteTrip = (tripId) => {
        setTrips((current) => current.filter((trip) => trip.id !== tripId));
    };

    const addActivity = (tripId, activity) => {
        setTrips((current) => current.map((trip) => trip.id === tripId
            ? { ...trip, activities: [...trip.activities, { ...activity, id: makeId() }] }
            : trip));
    };

    const updateActivity = (tripId, activityId, details) => {
        setTrips((current) => current.map((trip) => trip.id === tripId
            ? { ...trip, activities: trip.activities.map((activity) => activity.id === activityId ? { ...activity, ...details } : activity) }
            : trip));
    };

    const deleteActivity = (tripId, activityId) => {
        setTrips((current) => current.map((trip) => trip.id === tripId
            ? { ...trip, activities: trip.activities.filter((activity) => activity.id !== activityId) }
            : trip));
    };

    const addPackingItem = (tripId, label) => {
        setTrips((current) => current.map((trip) => trip.id === tripId
            ? { ...trip, packingItems: [...trip.packingItems, { id: makeId(), label, packed: false }] }
            : trip));
    };

    const togglePackingItem = (tripId, itemId) => {
        setTrips((current) => current.map((trip) => trip.id === tripId
            ? { ...trip, packingItems: trip.packingItems.map((item) => item.id === itemId ? { ...item, packed: !item.packed } : item) }
            : trip));
    };

    const deletePackingItem = (tripId, itemId) => {
        setTrips((current) => current.map((trip) => trip.id === tripId
            ? { ...trip, packingItems: trip.packingItems.filter((item) => item.id !== itemId) }
            : trip));
    };

    return (
        <TripsContext.Provider value={{ trips, createTrip, updateTrip, deleteTrip, addActivity, updateActivity, deleteActivity, addPackingItem, togglePackingItem, deletePackingItem }}>
            {children}
        </TripsContext.Provider>
    );
}
