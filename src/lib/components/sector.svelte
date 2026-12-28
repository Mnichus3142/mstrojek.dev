<script lang="ts">
    import type { Snippet } from "svelte";

    let { children, id }: { children?: Snippet; id?: string } = $props();
</script>

<div
    {id}
    class="relative flex h-lvh w-full snap-start snap-always flex-col items-center overflow-hidden bg-mist"
>
    <div
        class="relative isolate z-10 flex h-svh w-full flex-col items-center justify-center px-6 pb-16 text-center"
    >
        {@render children?.()}
    </div>
</div>
