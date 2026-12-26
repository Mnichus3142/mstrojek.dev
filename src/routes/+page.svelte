<script lang="ts">
    import Background from "#lib/components/background.svelte";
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
        <div class="relative z-10">
            <h1 class="text-4xl font-bold text-primary">Work in progress</h1>
            <p class="mt-4 text-lg text-secondary">
                This site is currently under construction.
            </p>
        </div>
    </Sector>
    <Sector>
        <Background
            color1="#D8F8E7"
            color2="#B9D8FF"
            color3="#D8C5FF"
            color4="#E6E9F0"
        />
        <div class="relative z-10">
            <h2 class="text-3xl font-bold text-primary">About this site</h2>
            <p class="mt-4 text-lg text-secondary">
                This site is a personal portfolio and blog for Michus3142. It is
                built with SvelteKit and TailwindCSS.
            </p>
        </div>
    </Sector>
</main>
