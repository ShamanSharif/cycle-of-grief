<script lang="ts">
	let { onclick }: { onclick: () => void } = $props();
</script>

<div class="pointer-events-auto absolute inset-0 z-30 grid place-items-center">
	<button
		type="button"
		class="eye group relative grid size-24 place-items-center rounded-full border border-amber-100/35 bg-black/35 text-amber-50 shadow-[0_0_80px_rgba(245,186,93,0.26)] backdrop-blur-sm transition-transform duration-500 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-amber-100 sm:size-28"
		aria-label="Open the eye interface and reveal the memory"
		onclick={(event) => {
			event.stopPropagation();
			onclick();
		}}
	>
		<span class="ripple absolute inset-0 rounded-full border border-amber-100/25"></span>
		<span class="ripple ripple-delayed absolute inset-0 rounded-full border border-amber-100/15"></span>
		<svg
			class="relative z-10 w-12 transition-transform duration-500 group-hover:scale-110 sm:w-14"
			viewBox="0 0 64 40"
			fill="none"
			aria-hidden="true"
		>
			<path d="M3 20C10.2 9.4 19.9 4 32 4s21.8 5.4 29 16c-7.2 10.6-16.9 16-29 16S10.2 30.6 3 20Z" stroke="currentColor" stroke-width="1.4" />
			<circle cx="32" cy="20" r="9" stroke="currentColor" stroke-width="1.4" />
			<circle cx="32" cy="20" r="2.7" fill="currentColor" />
		</svg>
	</button>
	<p class="absolute top-[calc(50%+4.8rem)] text-[0.58rem] font-medium tracking-[0.42em] text-amber-50/65 uppercase sm:top-[calc(50%+5.5rem)]">
		Recall
	</p>
</div>

<style>
	.eye::before {
		position: absolute;
		inset: 14%;
		content: '';
		border-radius: 999px;
		background: radial-gradient(circle, rgba(255, 225, 172, 0.24), transparent 68%);
		animation: breathe 2.4s ease-in-out infinite;
	}

	.ripple {
		animation: ripple 2.8s ease-out infinite;
	}

	.ripple-delayed {
		animation-delay: 1.35s;
	}

	@keyframes ripple {
		0% {
			transform: scale(0.78);
			opacity: 0;
		}
		20% {
			opacity: 0.7;
		}
		100% {
			transform: scale(1.75);
			opacity: 0;
		}
	}

	@keyframes breathe {
		50% {
			transform: scale(1.2);
			opacity: 0.55;
		}
	}
</style>
