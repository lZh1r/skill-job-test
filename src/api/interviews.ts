import type { Interview, InterviewDetails } from "@/types";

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

const details: InterviewDetails[] = [
    {
        id: 1,
        title: "Junior Frontend Developer",
        date: 1763971200000,
        status: "Done",
        score: 78,
        skills: [
            {
                name: "React",
                score: 85,
                advice: "Solid understanding of hooks. Study React.memo and useMemo optimization techniques to handle re-renders better."
            },
            {
                name: "CSS",
                score: 70,
                advice: "Good basics, but struggled with specificity. Learn more about BEM naming conventions and how cascading layers work."
            },
            {
                name: "JavaScript",
                score: 80,
                advice: "Great work with ES6 syntax. Review the Event Loop and Microtasks queue to understand async code execution deeper."
            }
        ]
    },
    {
        id: 2,
        title: "Entry Level Software Engineer",
        date: 1764576000000,
        status: "Scheduled",
        skills: [
            {
                name: "Algorithms",
                advice: "Brush up on Big O notation and array manipulation methods like .reduce() and .map()."
            },
            {
                name: "System Design",
                advice: "Review basic client-server architecture and HTTP status codes. Learn about REST vs GraphQL trade-offs."
            }
        ]
    },
    {
        id: 3,
        title: "Junior UI/UX Designer",
        date: 1762761600000,
        status: "Done",
        score: 82,
        skills: [
            {
                name: "Figma",
                score: 90,
                advice: "Excellent prototyping skills. Learn more about Auto Layout advanced features for responsive resizing."
            },
            {
                name: "Accessibility",
                score: 65,
                advice: "Needs improvement on WCAG standards. Study ARIA labels and color contrast requirements for accessibility."
            }
        ]
    },
    {
        id: 4,
        title: "Associate Backend Developer",
        date: 1765180800000,
        status: "Scheduled",
        skills: [
            {
                name: "Database Design",
                advice: "Review normalization forms (1NF, 2NF, 3NF). Practice writing raw SQL joins versus using an ORM."
            },
            {
                name: "Node.js",
                advice: "Study streams and buffers. Learn how to handle CPU-intensive tasks in Node without blocking the main thread."
            }
        ]
    },
    {
        id: 5,
        title: "Junior DevOps Engineer",
        date: 1761552000000,
        status: "Done",
        score: 65,
        skills: [
            {
                name: "Docker",
                score: 70,
                advice: "Good containerization basics. Learn more about multi-stage builds to reduce image size."
            },
            {
                name: "CI/CD",
                score: 60,
                advice: "Familiar with concepts but stuck on implementation. Study GitHub Actions workflow syntax and secret management."
            }
        ]
    },
    {
        id: 6,
        title: "Graduate Python Developer",
        date: 1763366400000,
        status: "Done",
        score: 88,
        skills: [
            {
                name: "Python",
                score: 92,
                advice: "Strong core knowledge. Learn more about decorators and generators for writing cleaner, more idiomatic code."
            },
            {
                name: "Testing",
                score: 84,
                advice: "Good unit tests. Study pytest fixtures and mocking external services for more robust integration tests."
            }
        ]
    },
    {
        id: 7,
        title: "Junior QA Tester",
        date: 1765785600000,
        status: "Scheduled",
        skills: [
            {
                name: "Manual Testing",
                advice: "Prepare examples of edge cases you found in past projects. Review how to write clear reproduction steps."
            },
            {
                name: "Automation",
                advice: "Learn the basics of Cypress or Playwright. Understand the difference between implicit and explicit waits."
            }
        ]
    },
    {
        id: 8,
        title: "Web Development Intern",
        date: 1760947200000,
        status: "Done",
        score: 92,
        skills: [
            {
                name: "HTML/CSS",
                score: 95,
                advice: "Near perfect. Just keep up with modern features like CSS Grid subgrid and Container Queries."
            },
            {
                name: "Communication",
                score: 88,
                advice: "Great articulation of technical concepts. Practice asking clarifying questions before jumping into coding solutions."
            }
        ]
    }
];

export function getInterviewDetails(id: number) {
    return new Promise<InterviewDetails | undefined>(resolve => setTimeout(() => {
        resolve(details.find(v => v.id === id));
    }, 1000));
}