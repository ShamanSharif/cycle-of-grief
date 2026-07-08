<script lang="ts">
	import { tick } from 'svelte';

	let {
		lines,
		typingText,
		isTyping,
		lineNumber,
		totalLines
	}: {
		lines: string[];
		typingText: string;
		isTyping: boolean;
		lineNumber: number;
		totalLines: number;
	} = $props();

	let scroller: HTMLDivElement;

	$effect(() => {
		lines;
		typingText;
		tick().then(() => {
			if (scroller) scroller.scrollTo({ top: scroller.scrollHeight, behavior: 'smooth' });
		});
	});

	function lineTone(line: string) {
		if (line.startsWith('[PAST ECHO]')) return 'memory';
		if (line.startsWith('[THE FALSE VOICE]')) return 'false-voice';
		return 'present';
	}
</script>

<section
	class="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex min-h-[31dvh] items-end bg-gradient-to-t from-black via-black/88 to-transparent px-4 pb-[max(1.1rem,env(safe-area-inset-bottom))] pt-14 sm:min-h-[30dvh] sm:px-8 sm:pb-7 lg:px-14"
	aria-live="polite"
>
	<div class="mx-auto flex w-full max-w-5xl gap-4 sm:gap-7">
		<div class="mt-1 hidden w-14 shrink-0 flex-col items-center sm:flex">
			<span class="h-9 w-px bg-gradient-to-b from-amber-100/80 to-transparent"></span>
			<span class="mt-3 [writing-mode:vertical-rl] text-[0.52rem] tracking-[0.35em] text-white/35 uppercase">Transcript</span>
		</div>

		<div class="min-w-0 flex-1 border-t border-white/18 pt-4 sm:pt-5">
			<div class="mb-3 flex items-center justify-between text-[0.56rem] font-medium tracking-[0.25em] uppercase">
				<span class="text-amber-100/65">Memory record</span>
				<span class="font-mono text-white/35 tabular-nums">{Math.min(lineNumber + 1, totalLines).toString().padStart(2, '0')} / {totalLines.toString().padStart(2, '0')}</span>
			</div>

			<div
				bind:this={scroller}
				class="dialogue-scroll max-h-[20dvh] overflow-y-auto pr-2 text-[clamp(0.95rem,2.5vw,1.2rem)] leading-[1.6] sm:max-h-[17dvh] sm:pr-5"
			>
				{#each lines as line, index}
					<p class:muted={index < lines.length - 1} class={lineTone(line)}>{line}</p>
				{/each}

				{#if typingText}
					<p class={lineTone(typingText)}>
						{typingText}<span class:paused={!isTyping} class="cursor" aria-hidden="true"></span>
					</p>
				{/if}

				{#if lines.length === 0 && !typingText}
					<p class="prompt">Tap anywhere to continue</p>
				{/if}
			</div>
		</div>
	</div>
</section>

<style>
	p {
		margin: 0 0 0.65rem;
		text-wrap: pretty;
		text-shadow: 0 1px 18px rgba(0, 0, 0, 0.7);
		transition:
			opacity 0.35s ease,
			color 0.35s ease;
	}

	p.muted {
		opacity: 0.36;
	}

	p.memory {
		color: #f4d49d;
		font-style: italic;
	}

	p.false-voice {
		color: #d5b2aa;
		letter-spacing: 0.025em;
	}

	p.present {
		color: rgba(255, 255, 255, 0.9);
	}

	p.prompt {
		color: rgba(255, 255, 255, 0.45);
		font-size: 0.75rem;
		font-weight: 500;
		letter-spacing: 0.24em;
		text-transform: uppercase;
	}

	.cursor {
		display: inline-block;
		width: 0.45em;
		height: 1.05em;
		margin-left: 0.18em;
		vertical-align: -0.12em;
		background: rgba(250, 218, 160, 0.8);
		animation: blink 0.7s steps(1) infinite;
	}

	.cursor.paused {
		opacity: 0;
	}

	.dialogue-scroll {
		scrollbar-width: thin;
		scrollbar-color: rgba(255, 255, 255, 0.16) transparent;
	}

	@keyframes blink {
		50% {
			opacity: 0;
		}
	}
</style>
