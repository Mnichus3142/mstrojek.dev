<script lang="ts">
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
    <Sector bgcolor="blue">
        <h1 class="text-4xl font-bold text-primary">Work in progress</h1>
        <p class="mt-4 text-lg text-secondary">
            This site is currently under construction.
        </p>
    </Sector>
    <Sector bgcolor="green">
        <h2 class="text-3xl font-bold text-primary">About this site</h2>
        <p class="mt-4 text-lg text-secondary">
            This site is a personal portfolio and blog for Michus3142. It is
            built with SvelteKit and TailwindCSS.
        </p>
    </Sector>
</main>
