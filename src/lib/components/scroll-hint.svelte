<div
    class="pointer-events-none absolute inset-x-0 bottom-5 z-20 flex justify-center md:bottom-7"
>
    <a
        href="#about"
        class="scroll-hint pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full text-primary"
        aria-label="Scroll to the next section"
    >
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            class="h-7 w-7"
            fill="currentColor"
            aria-hidden="true"
        >
            <path d="M12,15.4l-6-6L7.4,8L12,12.6L16.6,8L18,9.4l-6,6Z" />
        </svg>
    </a>
</div>

<style>
    .scroll-hint {
        animation: bob 1.8s ease-in-out infinite;
    }

    @keyframes bob {
        0%,
        100% {
            transform: translateY(0);
        }
        50% {
            transform: translateY(8px);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .scroll-hint {
            animation: none;
        }
    }
</style>
