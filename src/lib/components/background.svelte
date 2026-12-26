<script lang="ts">
    let {
        color1,
        color2,
        color3,
        color4,
    }: {
        color1: string;
        color2: string;
        color3: string;
        color4: string;
    } = $props();
</script>

<div
    aria-hidden="true"
    class="mist pointer-events-none absolute inset-x-0 top-0 h-lvh w-full overflow-hidden"
    style:--color1={color1}
    style:--color2={color2}
    style:--color3={color3}
    style:--color4={color4}
></div>

<style>
    .mist {
        background-color: var(--color4);
        background-image:
            radial-gradient(
                120% 78% at 76% -12%,
                var(--color1) 0%,
                color-mix(in oklab, var(--color1) 62%, transparent) 38%,
                transparent 68%
            ),
            radial-gradient(
                88% 72% at -10% 36%,
                var(--color2) 0%,
                color-mix(in oklab, var(--color2) 58%, transparent) 42%,
                transparent 70%
            ),
            radial-gradient(
                78% 58% at 8% 112%,
                var(--color3) 0%,
                color-mix(in oklab, var(--color3) 60%, transparent) 44%,
                transparent 72%
            ),
            radial-gradient(
                64% 48% at 102% 98%,
                var(--color4) 0%,
                color-mix(in oklab, var(--color4) 70%, transparent) 46%,
                transparent 70%
            ),
            linear-gradient(
                168deg,
                var(--color1) 0%,
                color-mix(in oklab, var(--color2) 62%, var(--color1)) 32%,
                color-mix(in oklab, var(--color4) 55%, var(--color2)) 58%,
                color-mix(in oklab, var(--color3) 72%, var(--color4)) 100%
            );
    }

    .mist::before,
    .mist::after {
        content: "";
        position: absolute;
        pointer-events: none;
    }

    .mist::before {
        inset: -18% -12% 18% -28%;
        background:
            radial-gradient(
                ellipse 70% 55% at 28% 72%,
                color-mix(in srgb, white 72%, var(--color4)) 0%,
                color-mix(in srgb, var(--color1) 28%, transparent) 42%,
                transparent 70%
            ),
            radial-gradient(
                ellipse 55% 40% at 62% 48%,
                color-mix(in srgb, white 58%, var(--color2)) 0%,
                transparent 68%
            );
        filter: blur(28px);
        opacity: 0.78;
        transform: rotate(-11deg);
    }

    .mist::after {
        width: 150%;
        height: 62%;
        left: -38%;
        top: 34%;
        border-radius: 50%;
        background: radial-gradient(
            ellipse 80% 42% at 48% 18%,
            color-mix(in srgb, white 82%, var(--color1)) 0%,
            color-mix(in srgb, var(--color4) 45%, white) 28%,
            color-mix(in srgb, var(--color2) 22%, transparent) 52%,
            transparent 74%
        );
        filter: blur(32px);
        opacity: 0.88;
        transform: rotate(-8deg);
    }
</style>
