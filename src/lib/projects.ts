export type Project = {
    name: string;
    description: string;
    icons: { name: string; icon: string }[];
    href: string;
};

export const projects: Project[] = [
    {
        name: "Feidipides",
        description:
            "A lightweight Docker monitoring watchdog and notification gateway written in Go.",
        icons: [{ name: "Go", icon: "devicon-go-original-wordmark" }],
        href: "https://github.com/Mnichus3142/Feidipides",
    },
    {
        name: "Packer",
        description:
            "A local inventory manager built with Flutter to help students balance their pantry between a college apartment and home.",
        icons: [{ name: "Dart", icon: "devicon-dart-plain" }],
        href: "https://github.com/Mnichus3142/Packer",
    },
    {
        name: "Dionizos",
        description:
            "Winery and vineyard management software. I am responsible for the Svelte frontend.",
        icons: [
            { name: "Svelte", icon: "devicon-svelte-plain" },
            { name: "Java", icon: "devicon-java-plain" },
        ],
        href: "https://github.com/DooMx3/Inzynierka",
    },
    {
        name: "Hermes",
        description:
            "A car management app with a Svelte frontend and a Go backend.",
        icons: [
            { name: "Svelte", icon: "devicon-svelte-plain" },
            { name: "Go", icon: "devicon-go-original-wordmark" },
        ],
        href: "https://github.com/Mnichus3142/Hermes",
    },
    {
        name: "Erronaut",
        description:
            "A TypeScript library that formats Node.js errors into clearer, easier-to-read output.",
        icons: [{ name: "TypeScript", icon: "devicon-typescript-plain" }],
        href: "https://github.com/Mnichus3142/Erronaut",
    },
    {
        name: "IWDIL",
        description: "A terminal todo app for tasks that can wait until later.",
        icons: [{ name: "Rust", icon: "devicon-rust-original" }],
        href: "https://github.com/Mnichus3142/IWDIL",
    },
];
