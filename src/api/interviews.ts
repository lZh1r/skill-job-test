import type { Interview } from "@/types";

const data: Interview[] = [
    {
        id: 1,
        title: "Junior Frontend Developer",
        date: 1763971200000,
        status: "Done",
        score: 78
    },
    {
        id: 2,
        title: "Entry Level Software Engineer",
        date: 1764576000000,
        status: "Scheduled"
    },
    {
        id: 3,
        title: "Junior UI/UX Designer",
        date: 1762761600000,
        status: "Done",
        score: 82
    },
    {
        id: 4,
        title: "Associate Backend Developer",
        date: 1765180800000,
        status: "Scheduled"
    },
    {
        id: 5,
        title: "Junior DevOps Engineer",
        date: 1761552000000,
        status: "Done",
        score: 65
    },
    {
        id: 6,
        title: "Graduate Python Developer",
        date: 1763366400000,
        status: "Done",
        score: 88
    },
    {
        id: 7,
        title: "Junior QA Tester",
        date: 1765785600000,
        status: "Scheduled"
    },
    {
        id: 8,
        title: "Web Development Intern",
        date: 1760947200000,
        status: "Done",
        score: 92
    }
];

export function getInterviews() {
    return new Promise<Interview[]>(resolve => setTimeout(() => {
        resolve(data);
    }, 1000));
}