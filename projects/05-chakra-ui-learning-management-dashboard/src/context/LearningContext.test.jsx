import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { LearningProvider } from "./LearningContext";
import { useLearning } from "./useLearning";

const wrapper = ({ children }) => <LearningProvider>{children}</LearningProvider>;

describe("learning workspace data", () => {
    beforeEach(() => localStorage.clear());
    afterEach(cleanup);

    it("persists progress and updates the enrolled course completion summary", async () => {
        const { result, unmount } = renderHook(() => useLearning(), { wrapper });

        act(() => result.current.updateStudent("student-01", { progress: 100, status: "Completed" }));

        expect(result.current.students.find((student) => student.id === "student-01")).toMatchObject({ progress: 100, status: "Completed" });
        expect(result.current.courses.find((course) => course.id === "course-01").completion).toBe(64);
        await waitFor(() => {
            const stored = JSON.parse(localStorage.getItem("northstar-academy-students"));
            expect(stored.find((student) => student.id === "student-01").progress).toBe(100);
        });

        unmount();
        const restored = renderHook(() => useLearning(), { wrapper });
        expect(restored.result.current.students.find((student) => student.id === "student-01").progress).toBe(100);
    });

    it("keeps course enrollment counts consistent when learners are added or removed", () => {
        const { result } = renderHook(() => useLearning(), { wrapper });
        const initialCount = result.current.courses.find((course) => course.id === "course-01").students;
        let newStudentId;

        act(() => result.current.addStudent({ name: "Test Learner", email: "test@example.com", course: "Product Design Essentials" }));
        newStudentId = result.current.students[0].id;
        expect(result.current.courses.find((course) => course.id === "course-01").students).toBe(initialCount + 1);

        act(() => result.current.deleteStudent(newStudentId));
        expect(result.current.courses.find((course) => course.id === "course-01").students).toBe(initialCount);
    });
});
