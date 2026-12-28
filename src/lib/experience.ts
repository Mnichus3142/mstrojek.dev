export type ExperienceRole = {
    title: string;
    period?: string;
};

export type ExperienceItem = {
    company: string;
    period: string;
    roles: ExperienceRole[];
    highlights: string[];
};

export type EducationItem = {
    school: string;
    period: string;
    degree: string;
    specialization: string;
    thesis: {
        title: string;
        period: string;
        summary: string;
        technologies: string;
    };
};

export const experience: ExperienceItem[] = [
    {
        company: "InTegrum Marcin Zmysłowski",
        period: "06.2023 – 09.2023",
        roles: [
            { title: "Operating Systems Administrator", period: "09.2023" },
            {
                title: "Operating Systems Administrator Intern",
                period: "06.2023 – 08.2023",
            },
        ],
        highlights: [
            "Diagnosed and resolved system-level issues",
            "Maintained Windows Server infrastructure and optimized its performance",
            "Prepared IT environments for security audits",
            "Designed and documented network topologies",
        ],
    },
    {
        company: "Stella Pack S.A.",
        period: "07.2020 and 05.2021 – 06.2021",
        roles: [{ title: "IT Department Intern (and EU Project)" }],
        highlights: [
            "Configured and deployed network devices, including routers, network bridges, and VoIP systems",
            "Conducted diagnostics and testing of the corporate network",
            "Installed, configured, and maintained computer hardware for employees",
        ],
    },
];

export const education: EducationItem = {
    school: "Lublin University of Technology",
    period: "2023 – present",
    degree: "Bachelor of Science in Computer Science",
    specialization: "Software Engineering",
    thesis: {
        title: "Vineyard and Winery Management System",
        period: "In Progress",
        summary:
            "Designing and implementing a system supporting production planning, inventory management, and fermentation process monitoring",
        technologies:
            "TypeScript, Spring Boot, Java, JWT, PostgreSQL, Docker, Svelte, Tailwind",
    },
};
