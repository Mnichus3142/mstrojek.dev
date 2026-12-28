<script lang="ts">
    import type { Snippet } from "svelte";

    let {
        children,
        id,
        reserveBottom = true,
    }: { children?: Snippet; id?: string; reserveBottom?: boolean } = $props();
</script>

<div
    {id}
    class="relative flex h-lvh w-full snap-start snap-always flex-col items-center overflow-hidden bg-mist"
>
    <div
        class={[
            "relative isolate z-10 flex h-svh w-full flex-col items-center justify-center px-6 text-center",
            reserveBottom && "pb-16",
        ]}
    >
        {@render children?.()}
    </div>
</div>
