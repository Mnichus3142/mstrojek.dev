<script lang="ts">
    import Background from "#lib/components/background.svelte";
    import IdCard from "#lib/components/id-card.svelte";
    import ScrollHint from "#lib/components/scroll-hint.svelte";
    import Sector from "#lib/components/sector.svelte";
</script>

<svelte:head>
    <title>Work in progress</title>
    <meta
        name="description"
        content="This site is currently under construction."
    />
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
            class="hero-stack relative z-10 flex w-full max-w-6xl flex-col items-center justify-center gap-4 md:flex-row md:items-center md:justify-between md:gap-12"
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
    <Sector id="about">
        <div class="relative z-10">
            <h2 class="text-3xl font-bold text-primary">About me</h2>
        </div>
    </Sector>
</main>
