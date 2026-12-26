export function formatDate(date, options = { month: "short", day: "numeric" }) {
    return new Intl.DateTimeFormat("en", options).format(new Date(`${date}T12:00:00`));
}

export function tripDays(startDate, endDate) {
    const start = new Date(`${startDate}T12:00:00`);
    const end = new Date(`${endDate}T12:00:00`);
    return Math.round((end - start) / 86_400_000) + 1;
}

export function tripDateRange(trip) {
    return `${formatDate(trip.startDate, { month: "short", day: "numeric", year: "numeric" })} - ${formatDate(trip.endDate, { month: "short", day: "numeric", year: "numeric" })}`;
}
