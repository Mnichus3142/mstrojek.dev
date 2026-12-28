<script lang="ts">
    import { projects } from "#lib/projects";

    let active = $state(0);
    let drag = $state(0);
    let dragging = $state(false);
    let gestureActive = false;
    let dragDistance = 0;
    let stageWidth = $state(320);
    let stage = $state<HTMLElement | null>(null);
    let startX = 0;
    let startY = 0;
    let axis: "x" | "y" | null = null;
    let suppressClick = false;

    const count = projects.length;
    const step = $derived(
        stageWidth < 640
            ? Math.max(stageWidth * 0.48, 120)
            : Math.min(Math.max(stageWidth * 0.58, 150), 300),
    );
    const progress = $derived(step === 0 ? 0 : drag / step);

    const wrapOffset = (index: number) => {
        let offset = index - active;
        if (offset > count / 2) offset -= count;
        if (offset < -count / 2) offset += count;
        return offset;
    };

    const go = (delta: number) => {
        active = (active + delta + count) % count;
        drag = 0;
    };

    const onPointerDown = (event: PointerEvent) => {
        if (event.button !== 0) return;
        startX = event.clientX;
        startY = event.clientY;
        axis = null;
        suppressClick = false;
        gestureActive = true;
        dragging = true;
    };

    const onPointerMove = (event: PointerEvent) => {
        if (!gestureActive) return;
        const dx = event.clientX - startX;
        const dy = event.clientY - startY;

        if (!axis && Math.hypot(dx, dy) > 8) {
            axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
        }

        if (axis === "x") {
            suppressClick = true;
            dragDistance = dx;
            drag = dx;
            if (stage && !stage.hasPointerCapture(event.pointerId)) {
                try {
                    stage.setPointerCapture(event.pointerId);
                } catch {
                    // Synthetic or already-released pointers cannot be captured.
                }
            }
        }
    };

    const onPointerUp = () => {
        if (!gestureActive) return;
        gestureActive = false;
        dragging = false;

        if (axis === "x" && Math.abs(dragDistance) > step * 0.22) {
            go(dragDistance < 0 ? 1 : -1);
        } else {
            drag = 0;
        }

        dragDistance = 0;
        axis = null;
    };

    const onCardClick = (offset: number, event: MouseEvent) => {
        if (suppressClick) {
            event.preventDefault();
            return;
        }

        if (offset !== 0) {
            event.preventDefault();
            go(offset);
        }
    };
</script>

<svelte:window
    onpointermove={onPointerMove}
    onpointerup={onPointerUp}
    onpointercancel={onPointerUp}
/>

{#snippet arrow(direction: "prev" | "next")}
    <button
        type="button"
        class="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-card text-primary shadow-md md:size-14"
        aria-label={direction === "prev" ? "Previous project" : "Next project"}
        onclick={() => go(direction === "prev" ? -1 : 1)}
    >
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            class="size-6 md:size-7"
            fill="currentColor"
            aria-hidden="true"
        >
            {#if direction === "prev"}
                <path d="M14,18L8,12l6-6l1.4,1.4L10.8,12l4.6,4.6L14,18Z" />
            {:else}
                <path d="M12.6,12L8,7.4L9.4,6l6,6l-6,6L8,16.6L12.6,12Z" />
            {/if}
        </svg>
    </button>
{/snippet}

{#snippet languageLogos(icons: { name: string; icon: string }[])}
    <span class="flex h-8 items-center gap-1.5 md:h-9">
        {#each icons as item (item.name)}
            <i
                class={[item.icon, "text-2xl leading-none md:text-3xl"]}
                role="img"
                aria-label={item.name}
            ></i>
        {/each}
    </span>
{/snippet}

<div
    class="flex w-full max-w-6xl flex-col items-center gap-5"
    role="region"
    aria-roledescription="carousel"
    aria-label="Projects"
>
    <h2 class="font-open text-4xl font-semibold text-primary md:text-5xl md:font-normal">
        Projects
    </h2>

    <div class="flex w-full items-center gap-2 md:gap-3">
        <div class="hidden md:block">
            {@render arrow("prev")}
        </div>

        <div
            class="project-stage relative h-[22rem] min-w-0 flex-1 cursor-grab touch-pan-y overflow-hidden active:cursor-grabbing md:h-[28rem]"
            role="group"
            aria-label="Project cards"
            bind:clientWidth={stageWidth}
            onpointerdown={onPointerDown}
            onpointermove={onPointerMove}
            {@attach (node) => {
                stage = node;
                return () => {
                    stage = null;
                };
            }}
        >
            {#each projects as project, index (project.name)}
                {@const offset = wrapOffset(index)}
                {@const visual = offset + progress}
                {@const distance = Math.abs(visual)}
                {@const visible = distance < 1.45}
                <article
                    class={[
                        "absolute top-1/2 left-1/2 flex h-[19rem] w-[min(15.5rem,68vw)] flex-col rounded-3xl border border-white bg-card p-4 text-left shadow-xl md:h-[24rem] md:w-[22rem] md:p-6",
                        !dragging &&
                            "transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none",
                        !visible && "pointer-events-none",
                    ]}
                    style:transform={`translate(-50%, -50%) translateX(${visual * step}px) scale(${Math.max(0.82, 1 - Math.min(distance, 1) * 0.14)})`}
                    style:opacity={visible ? Math.max(0.55, 1 - distance * 0.22) : 0}
                    style:z-index={Math.round(20 - distance * 10)}
                    aria-hidden={offset !== 0}
                >
                    {#if offset === 0}
                        <div class="flex items-center gap-2">
                            {@render languageLogos(project.icons)}
                            <h3 class="font-open text-2xl leading-none text-primary md:text-3xl">
                                {project.name}
                            </h3>
                        </div>
                        <p class="mt-3 font-nunito text-base leading-relaxed text-secondary">
                            {project.description}
                        </p>
                        <a
                            class="mt-auto inline-flex w-fit cursor-pointer font-nunito text-base font-semibold text-primary underline-offset-4 hover:underline"
                            href={project.href}
                            target="_blank"
                            rel="noreferrer"
                            draggable="false"
                            onclick={(event) => onCardClick(0, event)}
                        >
                            View on GitHub
                        </a>
                    {:else}
                        <button
                            type="button"
                            class="flex h-full cursor-pointer flex-col text-left"
                            tabindex={visible ? 0 : -1}
                            aria-label={`Show ${project.name}`}
                            onclick={(event) => onCardClick(offset, event)}
                        >
                            <span class="flex items-center gap-2">
                                {@render languageLogos(project.icons)}
                                <span class="font-open text-2xl leading-none text-primary md:text-3xl">
                                    {project.name}
                                </span>
                            </span>
                            <span class="mt-3 font-nunito text-sm leading-relaxed text-secondary md:text-base">
                                {project.description}
                            </span>
                        </button>
                    {/if}
                </article>
            {/each}
        </div>

        <div class="hidden md:block">
            {@render arrow("next")}
        </div>
    </div>

    <div class="flex items-center gap-4 md:hidden">
        {@render arrow("prev")}
        {@render arrow("next")}
    </div>
</div>

<p class="sr-only font-nunito" aria-live="polite">{projects[active].name}</p>
