<script lang="ts">
    import type { Snippet } from "svelte";

    let { children }: { children?: Snippet } = $props();
</script>

<div
    class="relative flex h-dvh w-full snap-start snap-always flex-col items-center justify-center overflow-hidden"
>
    <div
        class="relative isolate z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center"
    >
        {@render children?.()}
    </div>
</div>
