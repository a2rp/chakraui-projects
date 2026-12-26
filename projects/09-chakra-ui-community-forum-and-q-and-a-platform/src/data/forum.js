import { createContext, createElement, useContext, useEffect, useState } from "react";

export const members = {
    mira: { id: "mira", name: "Mira Chen", role: "Design systems engineer", initials: "MC", color: "teal" },
    devon: { id: "devon", name: "Devon Brooks", role: "Frontend developer", initials: "DB", color: "purple" },
    noor: { id: "noor", name: "Noor Ahmed", role: "Product designer", initials: "NA", color: "orange" },
    riley: { id: "riley", name: "Riley Park", role: "Community moderator", initials: "RP", color: "blue" },
};

const hour = 60 * 60 * 1000;
const initialQuestions = [
    {
        id: "semantic-color-mode",
        title: "How should I structure semantic tokens for a theme that supports multiple brands?",
        body: "I have a shared component library that needs to support a few product brands. I want components to consume semantic colors instead of brand palette values directly. What token structure has worked well for you?",
        topic: "Theming",
        tags: ["semantic-tokens", "multi-brand"],
        authorId: "mira",
        createdAt: Date.now() - 2 * hour,
        votes: 18,
        answers: [
            { id: "sem-a1", authorId: "devon", body: "Keep the role names stable across brands, then map each brand palette into those roles. Components can use bg.canvas, fg.muted, and border.subtle without knowing which brand is active.", createdAt: Date.now() - 80 * 60 * 1000, votes: 7, accepted: true },
            { id: "sem-a2", authorId: "riley", body: "I also keep a small set of primitive palette tokens for charts and one-off accents, but use semantic tokens for most UI surfaces.", createdAt: Date.now() - 35 * 60 * 1000, votes: 3, accepted: false },
        ],
    },
    {
        id: "form-error-focus",
        title: "What is your pattern for focusing the first invalid field after submit?",
        body: "My form has several sections and can have more than one error. I want keyboard users to land on the first invalid control and still get a clear summary of what needs fixing.",
        topic: "Forms",
        tags: ["accessibility", "validation"],
        authorId: "noor",
        createdAt: Date.now() - 5 * hour,
        votes: 12,
        answers: [
            { id: "form-a1", authorId: "mira", body: "Render a linked error summary, then focus the first invalid input with a ref after validation. Associate each field with its message using aria-describedby.", createdAt: Date.now() - 3 * hour, votes: 5, accepted: false },
        ],
    },
    {
        id: "responsive-sidebar",
        title: "Should a discussion sidebar become a drawer or move below the feed on mobile?",
        body: "I am designing a community feed with topic filters and a compact list of popular questions. The feed is the main task, but the filters are useful. Curious what feels better on small screens.",
        topic: "Layout",
        tags: ["responsive", "navigation"],
        authorId: "riley",
        createdAt: Date.now() - 13 * hour,
        votes: 9,
        answers: [],
    },
    {
        id: "chakra-recipes",
        title: "When do you reach for a recipe versus a reusable component?",
        body: "I am trying to keep shared UI flexible without turning every pattern into a component API. Where do you draw the boundary for repeated styles and compound patterns?",
        topic: "Components",
        tags: ["recipes", "architecture"],
        authorId: "devon",
        createdAt: Date.now() - 22 * hour,
        votes: 7,
        answers: [
            { id: "recipe-a1", authorId: "noor", body: "If the structure and behavior are shared, I make a component. If only the styling is repeated, a recipe keeps the markup owned by each feature.", createdAt: Date.now() - 18 * hour, votes: 4, accepted: false },
        ],
    },
    {
        id: "dialog-focus-return",
        title: "How do you make a custom dialog return focus to the right control?",
        body: "I have a dialog that can be opened from different cards in a list. After it closes, focus should return to the trigger that opened it, even when the list updates.",
        topic: "Accessibility",
        tags: ["dialog", "keyboard"],
        authorId: "mira",
        createdAt: Date.now() - 2 * 24 * hour,
        votes: 5,
        answers: [],
    },
];

const STORAGE_KEY = "northstar-commons-questions-v1";
const ForumContext = createContext(null);

function loadQuestions() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : initialQuestions;
    } catch {
        return initialQuestions;
    }
}

export function ForumProvider({ children }) {
    const [questions, setQuestions] = useState(loadQuestions);
    const [questionVotes, setQuestionVotes] = useState(() => {
        try { return JSON.parse(localStorage.getItem(`${STORAGE_KEY}-votes`) || "[]"); } catch { return []; }
    });
    const [answerVotes, setAnswerVotes] = useState(() => {
        try { return JSON.parse(localStorage.getItem(`${STORAGE_KEY}-answer-votes`) || "[]"); } catch { return []; }
    });

    useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(questions)), [questions]);
    useEffect(() => localStorage.setItem(`${STORAGE_KEY}-votes`, JSON.stringify(questionVotes)), [questionVotes]);
    useEffect(() => localStorage.setItem(`${STORAGE_KEY}-answer-votes`, JSON.stringify(answerVotes)), [answerVotes]);

    const addQuestion = ({ title, body, topic, tags, createdAt }) => {
        const question = {
            id: crypto.randomUUID(), title, body, topic, tags,
            authorId: "mira", createdAt, votes: 0, answers: [],
        };
        setQuestions((current) => [question, ...current]);
        return question;
    };

    const addAnswer = (questionId, body, createdAt) => {
        const answer = { id: crypto.randomUUID(), authorId: "mira", body, createdAt, votes: 0, accepted: false };
        setQuestions((current) => current.map((question) => question.id === questionId ? { ...question, answers: [...question.answers, answer] } : question));
    };

    const voteQuestion = (questionId) => {
        const alreadyVoted = questionVotes.includes(questionId);
        setQuestionVotes((current) => alreadyVoted ? current.filter((id) => id !== questionId) : [...current, questionId]);
        setQuestions((current) => current.map((question) => question.id === questionId ? { ...question, votes: Math.max(0, question.votes + (alreadyVoted ? -1 : 1)) } : question));
    };

    const voteAnswer = (questionId, answerId) => {
        const voteId = `${questionId}:${answerId}`;
        const alreadyVoted = answerVotes.includes(voteId);
        setAnswerVotes((current) => alreadyVoted ? current.filter((id) => id !== voteId) : [...current, voteId]);
        setQuestions((current) => current.map((question) => question.id === questionId ? {
            ...question,
            answers: question.answers.map((answer) => answer.id === answerId ? { ...answer, votes: Math.max(0, answer.votes + (alreadyVoted ? -1 : 1)) } : answer),
        } : question));
    };

    const value = { questions, questionVotes, answerVotes, addQuestion, addAnswer, voteQuestion, voteAnswer };
    return createElement(ForumContext.Provider, { value }, children);
}

export function useForum() {
    const context = useContext(ForumContext);
    if (!context) throw new Error("useForum must be used inside ForumProvider");
    return context;
}

export function formatAge(timestamp) {
    const minutes = Math.max(1, Math.floor((Date.now() - timestamp) / 60000));
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
}
