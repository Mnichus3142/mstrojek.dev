<script lang="ts">
    let { name, icon }: { name: string; icon: string } = $props();
</script>

<figure class="flex w-14 flex-col items-center gap-1 md:w-20 md:gap-2">
    <div
        class="flex size-14 items-center justify-center rounded-2xl bg-card shadow-md md:size-20 md:rounded-3xl"
        role="img"
        aria-label={name}
    >
        <i class={[icon, "text-2xl leading-none md:text-4xl"]} aria-hidden="true"></i>
    </div>
    <figcaption class="text-center font-nunito text-xs text-secondary md:text-sm">{name}</figcaption>
</figure>
