<script lang="ts">
    import type { Snippet } from "svelte";

    let { children, bgcolor }: { children?: Snippet; bgcolor: String } =
        $props();
</script>

<div
    style="background-color: {bgcolor}"
    class="flex h-dvh w-full snap-start snap-always flex-col items-center justify-center"
>
    {@render children?.()}
</div>
