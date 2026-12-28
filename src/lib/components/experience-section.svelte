<script lang="ts">
    import { education, experience } from "#lib/experience";
</script>

{#snippet periodBadge(period: string)}
    <span
        class="experience-period w-fit shrink-0 rounded-full bg-lilac-soft px-2 py-0.5 font-nunito text-[0.7rem] font-semibold text-primary md:px-2.5 md:py-1 md:text-sm"
    >
        {period}
    </span>
{/snippet}

<div
    class="experience-stack relative z-10 flex w-full max-w-6xl flex-col gap-8 text-left md:flex-row md:items-start md:justify-between md:gap-10"
>
    <section class="min-w-0 flex-1">
        <h2 class="font-open text-[1.7rem] font-semibold leading-none text-primary md:text-5xl md:font-normal md:leading-tight">
            Experience
        </h2>
        <div class="mt-4 flex flex-col gap-1.5 md:mt-8 md:gap-4">
            {#each experience as item (item.company)}
                <article class="experience-card rounded-2xl bg-card p-2.5 shadow-md md:rounded-3xl md:p-5">
                    <div class="flex items-start justify-between gap-2 md:items-center md:gap-4">
                        <h3
                            class="min-w-0 font-open text-[0.95rem] font-semibold leading-tight text-primary md:text-2xl"
                        >
                            {item.company}
                        </h3>
                        {@render periodBadge(item.period)}
                    </div>
                    <ul class="mt-1.5 flex flex-col gap-1 md:mt-3 md:gap-1.5">
                        {#each item.roles as role (role.title)}
                            <li
                                class="flex flex-col gap-0.5 md:flex-row md:items-baseline md:justify-between md:gap-4"
                            >
                                <h4
                                    class="experience-role font-open text-[0.8rem] font-semibold leading-tight text-primary md:text-base"
                                >
                                    {role.title}
                                </h4>
                                {#if role.period}
                                    <span
                                        class="shrink-0 font-nunito text-[0.68rem] font-semibold text-primary md:text-sm"
                                    >
                                        {role.period}
                                    </span>
                                {/if}
                            </li>
                        {/each}
                    </ul>
                    <ul class="mt-1.5 flex flex-col gap-0.5 md:mt-3 md:gap-1.5">
                        {#each item.highlights as highlight (highlight)}
                            <li
                                class="flex gap-1.5 font-nunito text-[0.75rem] leading-snug text-secondary md:gap-2 md:text-base md:leading-relaxed"
                            >
                                <span
                                    class="mt-1 size-1.5 shrink-0 rounded-full bg-lilac md:mt-1.5"
                                    aria-hidden="true"
                                ></span>
                                <span>{highlight}</span>
                            </li>
                        {/each}
                    </ul>
                </article>
            {/each}
        </div>
    </section>

    <section class="w-full md:w-[32rem] md:max-w-[32rem] md:pt-1">
        <h2 class="font-open text-[1.7rem] font-semibold leading-none text-primary md:text-5xl md:font-normal md:leading-tight">
            Education
        </h2>
        <article class="experience-card mt-4 rounded-2xl bg-card p-2.5 shadow-md md:mt-8 md:rounded-3xl md:p-5">
            <div class="flex items-start justify-between gap-3">
                <h3 class="min-w-0 font-open text-[0.95rem] font-semibold leading-tight text-primary md:text-2xl">
                    {education.school}
                </h3>
                {@render periodBadge(education.period)}
            </div>
            <h4
                class="experience-role mt-1.5 font-open text-[0.8rem] font-semibold text-primary md:mt-3 md:text-base"
            >
                {education.degree}
            </h4>
            <p class="mt-0.5 font-nunito text-[0.75rem] leading-snug text-secondary md:mt-1 md:text-base">
                Specialization: {education.specialization}
            </p>
            <div class="experience-thesis mt-2 md:mt-4">
                <div class="flex items-start justify-between gap-2">
                    <h4 class="experience-role min-w-0 font-open text-[0.8rem] font-semibold leading-tight text-primary md:text-base">
                        Engineering thesis
                    </h4>
                    {@render periodBadge(education.thesis.period)}
                </div>
                <p class="mt-1 font-open text-[0.75rem] font-semibold leading-snug text-primary md:text-base">
                    {education.thesis.title}
                </p>
                <p class="mt-0.5 font-nunito text-[0.75rem] leading-snug text-secondary md:mt-1 md:text-base md:leading-relaxed">
                    {education.thesis.summary}
                </p>
                <p class="mt-0.5 font-nunito text-[0.75rem] leading-snug text-secondary md:mt-1 md:text-base md:leading-relaxed">
                    Technologies: {education.thesis.technologies}
                </p>
            </div>
        </article>
    </section>
</div>
