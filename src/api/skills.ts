import type { Skill } from "@/types";

const data: Skill[] = [
    {
        name: "JavaScript",
        score: 72,
        target: 85
    },
    {
        name: "TypeScript",
        score: 65,
        target: 88
    },
    {
        name: "React",
        score: 70,
        target: 90
    },
    {
        name: "HTML & CSS",
        score: 80,
        target: 95
    },
    {
        name: "Node.js",
        score: 60,
        target: 85
    },
    {
        name: "Git & Version Control",
        score: 78,
        target: 92
    },
    {
        name: "Testing (Jest / RTL)",
        score: 55,
        target: 82
    },
    {
        name: "Problem Solving",
        score: 68,
        target: 90
    },
    {
        name: "System Design (Basic)",
        score: 50,
        target: 80
    },
    {
        name: "Communication",
        score: 75,
        target: 90
    }
];

export function getSkills() {
    return new Promise<Skill[]>(resolve => setTimeout(
        () => resolve(data), 1000
    ));
} 