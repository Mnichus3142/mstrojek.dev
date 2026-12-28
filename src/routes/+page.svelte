<script lang="ts">
    import Background from "#lib/components/background.svelte";
    import IdCard from "#lib/components/id-card.svelte";
    import ExperienceSection from "#lib/components/experience-section.svelte";
    import LanguageIcon from "#lib/components/language-icon.svelte";
    import ProjectCarousel from "#lib/components/project-carousel.svelte";
    import ScrollHint from "#lib/components/scroll-hint.svelte";
    import Sector from "#lib/components/sector.svelte";

    const title = "Michał Strojek";
    const description =
        "Personal website of Michał Strojek, a Computer Science student and developer. Projects, experience, education, and contact.";
    const siteUrl = "https://mstrojek.dev/";
    const imageUrl = "https://mstrojek.dev/profile_pic.jpeg";

    const languages: { name: string; icon: string }[] = [
        { name: "Go", icon: "devicon-go-original-wordmark" },
        { name: "Svelte", icon: "devicon-svelte-plain" },
        { name: "Tailwind", icon: "devicon-tailwindcss-original" },
        { name: "JavaScript", icon: "devicon-javascript-plain" },
        { name: "TypeScript", icon: "devicon-typescript-plain" },
        { name: "NodeJS", icon: "devicon-nodejs-plain" },
        { name: "Python", icon: "devicon-python-plain" },
        { name: "PostgreSQL", icon: "devicon-postgresql-plain" },
        { name: "HTML5", icon: "devicon-html5-plain" },
        { name: "CSS", icon: "devicon-css-plain" },
        { name: "Docker", icon: "devicon-docker-plain" },
        { name: "Git", icon: "devicon-git-plain" },
        { name: "Linux", icon: "devicon-linux-plain" },
        { name: "GitHub", icon: "devicon-github-original" },
    ];
</script>

<svelte:head>
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={siteUrl} />

    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="mstrojek.dev" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={siteUrl} />
    <meta property="og:image" content={imageUrl} />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="400" />
    <meta property="og:image:height" content="400" />
    <meta property="og:image:alt" content="Michał Strojek" />
    <meta property="og:locale" content="en_US" />

    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={imageUrl} />
    <meta name="twitter:image:alt" content="Michał Strojek" />
</svelte:head>

<main>
    <Sector>
        <Background
            color1="#B9D8FF"
            color2="#D8C5FF"
            color3="#D8F8E7"
            color4="#E6E9F0"
        />
        <div
            class="hero-stack relative z-10 flex w-full max-w-6xl flex-col items-center justify-center gap-8 md:flex-row md:items-center md:justify-between md:gap-12"
        >
            <div class="max-w-xl text-center md:text-left">
                <h1
                    class="text-4xl font-open text-primary md:text-6xl text-center"
                >
                    Hi, I'm Michał, your future employee
                </h1>
                <h2
                    class="mt-4 md:text-2xl text-center text-secondary font-nunito"
                >
                    You can find all the information about me on this page
                </h2>
            </div>
            <IdCard />
        </div>
        <ScrollHint />
    </Sector>
    <Sector id="about" reserveBottom={false}>
        <div
            class="about-stack relative z-10 flex w-full max-w-6xl flex-col gap-8 py-4 text-left md:flex-row md:items-start md:justify-between md:gap-16 md:py-0"
        >
            <section class="max-w-xl">
                <h2 class="font-open text-4xl font-semibold text-primary md:text-5xl md:font-normal">
                    About me
                </h2>
                <p class="mt-2 font-nunito text-base leading-snug text-secondary md:mt-4 md:text-xl md:leading-relaxed">
                    A Computer Science student with commercial IT administration
                    experience, actively pivoting towards software engineering.
                    Currently focusing on advancing proficiency in Go. I
                    consistently expand my academic knowledge by independently
                    developing personal projects, allowing me to test modern
                    technologies in practice and solve real-world problems.
                </p>
            </section>
            <section class="w-full md:max-w-md">
                <ul class="flex flex-wrap justify-center gap-2.5 md:justify-start md:gap-4">
                    {#each languages as language (language.name)}
                        <li>
                            <LanguageIcon
                                name={language.name}
                                icon={language.icon}
                            />
                        </li>
                    {/each}
                </ul>
            </section>
        </div>
    </Sector>
    <Sector id="projects" reserveBottom={false}>
        <ProjectCarousel />
    </Sector>
    <Sector id="experience" reserveBottom={false}>
        <ExperienceSection />
    </Sector>
</main>
