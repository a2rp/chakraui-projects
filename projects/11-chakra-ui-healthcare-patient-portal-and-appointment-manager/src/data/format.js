export function formatDate(date, options = { month: "short", day: "numeric", year: "numeric" }) {
    if (!date) return "Date to be selected";
    return new Intl.DateTimeFormat("en-US", options).format(new Date(`${date}T12:00:00`));
}

export function formatTime(time) {
    if (!time) return "Time to be selected";
    const [hours, minutes] = time.split(":").map(Number);
    return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(new Date(2026, 0, 1, hours, minutes));
}
