<script lang="ts">
    import profilePicture from "#lib/assets/profile_pic.jpeg";
</script>

<article
    class="relative w-56 shrink-0 overflow-hidden rounded-2xl border border-white bg-[#f4f6fa] text-primary shadow-xl md:w-80 md:rounded-4xl lg:w-96"
    aria-label="Employee identification card for Michał"
>
    <div
        class="flex justify-center bg-[linear-gradient(135deg,#e6d8ff,#d8c5ff)] pt-3 pb-4 md:pt-4 md:pb-5"
    >
        <span
            class="h-2.5 w-14 rounded-full bg-[#e6e9f0] shadow-inner md:h-3 md:w-20"
            aria-hidden="true"
        ></span>
    </div>

    <div class="bg-[#f4f6fa] px-4 pt-4 pb-4 md:px-6 md:pt-6 md:pb-6">
        <p
            class="text-[0.65rem] font-semibold tracking-[0.22em] text-secondary uppercase md:text-xs"
        >
            mstrojek.dev
        </p>

        <div
            class="mx-auto mt-3 flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl ring-2 ring-[#e6d8ff] md:mt-4 md:h-40 md:w-40 lg:h-44 lg:w-44"
        >
            <img
                src={profilePicture}
                alt="Michał"
                class="h-full w-full rounded-2xl object-cover"
            />
        </div>

        <h3 class="mt-3 text-center font-open text-xl font-semibold md:mt-4 md:text-2xl">
            Michał Strojek
        </h3>
        <p class="mt-1 text-center text-sm text-secondary md:text-base">
            Future employee
        </p>

        <dl
            class="mt-4 space-y-1.5 border-t border-[#d8c5ff] pt-3 text-left text-xs md:mt-5 md:space-y-2 md:pt-4 md:text-sm"
        >
            <div class="flex items-baseline justify-between gap-3">
                <dt class="shrink-0 tracking-wide text-secondary uppercase">ID</dt>
                <dd class="font-semibold whitespace-nowrap">MS-1910</dd>
            </div>
            <div class="flex items-baseline justify-between gap-3">
                <dt class="shrink-0 tracking-wide text-secondary uppercase">Role</dt>
                <dd class="font-semibold whitespace-nowrap">Developer</dd>
            </div>
        </dl>

        <div
            class="barcode mt-4 h-8 w-full rounded-sm md:mt-5 md:h-11"
            aria-hidden="true"
        ></div>
    </div>
</article>

<style>
    .barcode {
        background: repeating-linear-gradient(
            90deg,
            #4a5270 0 2px,
            transparent 2px 4px,
            #4a5270 4px 5px,
            transparent 5px 8px,
            #2e354c 8px 11px,
            transparent 11px 13px
        );
    }
</style>
