import { useEffect, useState } from "react";
import { PortalContext } from "./portal-context-value";

const APPOINTMENTS_KEY = "harbor-health-appointments-v1";
const REFILLS_KEY = "harbor-health-refills-v1";

const starterAppointments = [
    { id: "apt-wellness", title: "Annual wellness visit", provider: "Dr. Elena Morris", specialty: "Primary care", date: "2027-01-06", time: "10:30", location: "North Clinic, Suite 204", status: "upcoming" },
    { id: "apt-dermatology", title: "Skin check follow-up", provider: "Dr. Jordan Kim", specialty: "Dermatology", date: "2027-01-18", time: "14:00", location: "Harbor Medical Center, Floor 3", status: "upcoming" },
    { id: "apt-lab-review", title: "Lab results review", provider: "Dr. Elena Morris", specialty: "Primary care", date: "2026-12-12", time: "09:15", location: "North Clinic, Suite 204", status: "completed" },
];

function readStorage(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch {
        return fallback;
    }
}

export function PortalProvider({ children }) {
    const [appointments, setAppointments] = useState(() => readStorage(APPOINTMENTS_KEY, starterAppointments));
    const [refillRequests, setRefillRequests] = useState(() => readStorage(REFILLS_KEY, []));

    useEffect(() => {
        try {
            localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
            localStorage.setItem(REFILLS_KEY, JSON.stringify(refillRequests));
        } catch {
            // The demo remains usable in memory when browser storage is unavailable.
        }
    }, [appointments, refillRequests]);

    const saveAppointment = (details, appointmentId) => {
        if (appointmentId) {
            setAppointments((current) => current.map((appointment) => appointment.id === appointmentId
                ? { ...appointment, ...details }
                : appointment));
            return appointmentId;
        }
        const id = globalThis.crypto?.randomUUID?.() ?? `apt-${Date.now()}`;
        setAppointments((current) => [...current, { ...details, id, status: "upcoming" }]);
        return id;
    };

    const cancelAppointment = (appointmentId) => {
        setAppointments((current) => current.map((appointment) => appointment.id === appointmentId
            ? { ...appointment, status: "cancelled" }
            : appointment));
    };

    const requestRefill = (prescriptionId) => {
        setRefillRequests((current) => current.includes(prescriptionId) ? current : [...current, prescriptionId]);
    };

    return <PortalContext.Provider value={{ appointments, saveAppointment, cancelAppointment, refillRequests, requestRefill }}>{children}</PortalContext.Provider>;
}
