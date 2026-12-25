// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";

import { CRMProvider, useCRM } from "./CRMContext";

const Harness = () => {
    const { customers, tickets, addCustomer, deleteTicket, resetDemoData } = useCRM();
    return (
        <div>
            <output aria-label="customer count">{customers.length}</output>
            <output aria-label="ticket count">{tickets.length}</output>
            <button onClick={() => addCustomer({ id: "CUS-TEST", name: "Test Customer", email: "test@example.com", company: "Test Co." })}>Add customer</button>
            <button onClick={() => deleteTicket("TKT-2048")}>Delete first ticket</button>
            <button onClick={resetDemoData}>Reset demo</button>
        </div>
    );
};

const renderHarness = () => render(<CRMProvider><Harness /></CRMProvider>);

describe("CRM demo data", () => {
    beforeEach(() => localStorage.clear());
    afterEach(() => cleanup());

    it("adds a customer and persists it after the provider remounts", () => {
        const firstRender = renderHarness();
        fireEvent.click(screen.getByRole("button", { name: "Add customer" }));
        expect(screen.getByLabelText("customer count").textContent).toBe("9");
        expect(JSON.parse(localStorage.getItem("northstar-crm-demo-v1")).customers).toHaveLength(9);

        firstRender.unmount();
        renderHarness();
        expect(screen.getByLabelText("customer count").textContent).toBe("9");
    });

    it("deletes a ticket and restores the seeded records", () => {
        renderHarness();
        fireEvent.click(screen.getByRole("button", { name: "Delete first ticket" }));
        expect(screen.getByLabelText("ticket count").textContent).toBe("7");

        fireEvent.click(screen.getByRole("button", { name: "Reset demo" }));
        expect(screen.getByLabelText("customer count").textContent).toBe("8");
        expect(screen.getByLabelText("ticket count").textContent).toBe("8");
    });
});
