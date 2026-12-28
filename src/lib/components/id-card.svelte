<script lang="ts">
    import profilePicture from "#lib/assets/profile_pic.jpeg";

    const email = "michal.strojek@protonmail.com";
    const tooltipId = "id-card-email-tooltip";
    const profiles = [
        {
            label: "GitHub",
            href: "https://github.com/Mnichus3142",
            text: "github.com/Mnichus3142",
        },
        {
            label: "LinkedIn",
            href: "https://linkedin.com/in/strojekm",
            text: "linkedin.com/in/strojekm",
        },
    ];

    let copied = $state(false);
    let resetTimer: ReturnType<typeof setTimeout> | undefined;
    let tooltipText = $derived(copied ? "Email copied!" : "Copy email");

    const copyEmail = async () => {
        try {
            await writeClipboard(email);
            copied = true;
            clearTimeout(resetTimer);
            resetTimer = setTimeout(() => {
                copied = false;
            }, 1600);
        } catch {
            copied = false;
        }
    };

    const writeClipboard = async (text: string) => {
        if (navigator.clipboard?.writeText && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return;
        }

        const field = document.createElement("textarea");
        field.value = text;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.top = "0";
        field.style.left = "0";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.focus();
        field.select();
        field.setSelectionRange(0, text.length);
        const copiedText = document.execCommand("copy");
        field.remove();

        if (!copiedText) {
            throw new Error("Copy failed");
        }
    };
</script>

<article
    class="relative w-[17.5rem] max-w-full shrink-0 rounded-2xl border border-white bg-card font-nunito text-primary shadow-xl md:w-80 md:rounded-4xl lg:w-96 lg:max-w-96"
    aria-label="Employee identification card for Michał"
    {@attach () => () => {
        clearTimeout(resetTimer);
    }}
>
    <div
        class="id-card-bar flex justify-center rounded-t-2xl pt-3 pb-4 md:rounded-t-4xl md:pt-4 md:pb-5"
    >
        <span
            class="h-2.5 w-14 rounded-full bg-mist shadow-inner md:h-3 md:w-20"
            aria-hidden="true"
        ></span>
    </div>

    <div class="id-card-body rounded-b-2xl bg-card px-4 pt-4 pb-4 md:rounded-b-4xl md:px-6 md:pt-6 md:pb-6">
        <p
            class="text-xs font-semibold tracking-brand text-secondary uppercase"
        >
            mstrojek.dev
        </p>

        <div
            class="id-card-photo mx-auto mt-3 flex h-24 w-24 items-center justify-center overflow-hidden rounded-2xl ring-2 ring-lilac-soft md:mt-4 md:h-40 md:w-40 lg:h-44 lg:w-44"
        >
            <img
                src={profilePicture}
                alt="Michał"
                class="h-full w-full rounded-2xl object-cover"
            />
        </div>

        <h3 class="id-card-name mt-3 text-center font-open text-xl font-semibold md:mt-4 md:text-2xl">
            Michał Strojek
        </h3>
        <p class="mt-1 text-center text-sm text-secondary md:text-base">
            Future employee
        </p>

        <dl
            class="id-card-meta mt-4 space-y-1.5 border-t border-lilac pt-3 text-left text-xs md:mt-5 md:space-y-2 md:pt-4 md:text-sm"
        >
            <div class="flex items-baseline justify-between gap-3">
                <dt class="shrink-0 tracking-wide text-secondary uppercase">ID</dt>
                <dd class="font-semibold whitespace-nowrap">MS-1910</dd>
            </div>
            <div class="flex items-baseline justify-between gap-3">
                <dt class="shrink-0 tracking-wide text-secondary uppercase">Role</dt>
                <dd class="font-semibold whitespace-nowrap">Developer</dd>
            </div>
            <div class="flex items-baseline justify-between gap-2">
                <dt class="shrink-0 tracking-wide text-secondary uppercase">Email</dt>
                <dd class="min-w-0 text-right font-semibold">
                    <span class="group relative inline-block max-w-full">
                        <button
                            type="button"
                            class="cursor-pointer whitespace-nowrap"
                            onclick={copyEmail}
                            aria-label={copied ? "Email copied" : "Copy email address"}
                            aria-describedby={tooltipId}
                        >
                            {email}
                        </button>
                        <span
                            id={tooltipId}
                            role="tooltip"
                            class={[
                                "pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 w-max -translate-x-1/2 rounded-lg bg-primary px-3 py-1.5 text-center text-sm font-medium tracking-normal whitespace-nowrap text-mist normal-case shadow-md transition-opacity duration-150",
                                copied
                                    ? "visible opacity-100"
                                    : "invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100",
                                "motion-reduce:transition-none",
                            ]}
                        >
                            {tooltipText}
                            <span
                                class="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-primary"
                                aria-hidden="true"
                            ></span>
                        </span>
                    </span>
                </dd>
            </div>
            {#each profiles as profile (profile.label)}
                <div class="flex items-baseline justify-between gap-2">
                    <dt class="shrink-0 tracking-wide text-secondary uppercase">
                        {profile.label}
                    </dt>
                    <dd class="min-w-0 text-right font-semibold">
                        <a
                            href={profile.href}
                            class="cursor-pointer whitespace-nowrap"
                        >
                            {profile.text}
                        </a>
                    </dd>
                </div>
            {/each}
        </dl>

        <p class="sr-only" aria-live="polite">{copied ? "Email copied" : ""}</p>

        <div
            class="id-barcode mt-4 h-8 w-full rounded-sm md:mt-5 md:h-11"
            aria-hidden="true"
        ></div>
    </div>
</article>
