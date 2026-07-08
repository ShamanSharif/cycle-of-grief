<script lang="ts">
	import { base } from '$app/paths';
	import { onDestroy } from 'svelte';
	import DialoguePanel from '$lib/components/DialoguePanel.svelte';
	import EyeInterface from '$lib/components/EyeInterface.svelte';
	import { scenes, stageNames } from '$lib/scenes';

	let sceneIndex = $state(0);
	let started = $state(false);
	let overlayActive = $state(false);
	let visibleLines = $state<string[]>([]);
	let typingText = $state('');
	let dialogueIndex = $state(0);
	let isTyping = $state(false);
	let transitioning = $state(false);
	let isResetting = $state(false);
	let isStatic = $state(false);
	let loopCount = $state(0);
	let reducedMotion = $state(false);

	let typeTimer: ReturnType<typeof setInterval> | undefined;
	let transitionTimer: ReturnType<typeof setTimeout> | undefined;
	let resetTimer: ReturnType<typeof setTimeout> | undefined;
	let staticTimer: ReturnType<typeof setTimeout> | undefined;
	let audioContext: AudioContext | undefined;

	const scene = $derived(scenes[sceneIndex]);
	const needsEye = $derived(Boolean(scene.has_eye_interface && !overlayActive));
	const imagePath = (file: string) => `${base}/assets/images/${file}`;

	$effect(() => {
		reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const next = scenes[sceneIndex + 1];
		if (next) {
			const background = new Image();
			background.src = imagePath(next.bg_image);
			if (next.overlay_image) {
				const overlay = new Image();
				overlay.src = imagePath(next.overlay_image);
			}
		}
	});

	function primeAudio() {
		if (!audioContext) audioContext = new AudioContext();
		if (audioContext.state === 'suspended') void audioContext.resume();
	}

	function resetDialogue() {
		if (typeTimer) clearInterval(typeTimer);
		typeTimer = undefined;
		visibleLines = [];
		typingText = '';
		dialogueIndex = 0;
		isTyping = false;
	}

	function enterLoop(event: MouseEvent) {
		event.stopPropagation();
		primeAudio();
		started = true;
		sceneIndex = 1;
		resetDialogue();
	}

	function revealMemory() {
		primeAudio();
		overlayActive = true;
	}

	function completeCurrentLine() {
		if (typeTimer) clearInterval(typeTimer);
		typeTimer = undefined;
		const line = scene.dialogues[dialogueIndex];
		typingText = '';
		visibleLines = [...visibleLines, line];
		dialogueIndex += 1;
		isTyping = false;
	}

	function typeNextLine() {
		const line = scene.dialogues[dialogueIndex];
		if (!line) return;

		if (reducedMotion) {
			visibleLines = [...visibleLines, line];
			dialogueIndex += 1;
			return;
		}

		let character = 0;
		typingText = '';
		isTyping = true;
		typeTimer = setInterval(() => {
			character += 1;
			typingText = line.slice(0, character);
			if (character >= line.length) completeCurrentLine();
		}, 18);
	}

	function moveToScene(nextIndex: number) {
		transitioning = true;
		resetDialogue();
		transitionTimer = setTimeout(() => {
			sceneIndex = nextIndex;
			overlayActive = false;
			transitioning = false;
		}, reducedMotion ? 0 : 420);
	}

	function playStatic() {
		if (!audioContext) return;
		const duration = 0.58;
		const frameCount = Math.floor(audioContext.sampleRate * duration);
		const buffer = audioContext.createBuffer(1, frameCount, audioContext.sampleRate);
		const data = buffer.getChannelData(0);
		for (let i = 0; i < frameCount; i += 1) {
			const envelope = 1 - i / frameCount;
			data[i] = (Math.random() * 2 - 1) * envelope;
		}
		const source = audioContext.createBufferSource();
		const gain = audioContext.createGain();
		source.buffer = buffer;
		gain.gain.value = 0.12;
		source.connect(gain).connect(audioContext.destination);
		source.start();
	}

	function resetTheLoop() {
		isResetting = true;
		resetDialogue();
		resetTimer = setTimeout(() => {
			isStatic = true;
			playStatic();
			sceneIndex = 1;
			overlayActive = false;
			loopCount += 1;

			staticTimer = setTimeout(() => {
				isStatic = false;
				isResetting = false;
			}, reducedMotion ? 80 : 620);
		}, reducedMotion ? 250 : 3000);
	}

	function advance() {
		if (!started || transitioning || isResetting || needsEye) return;
		primeAudio();

		if (isTyping) {
			completeCurrentLine();
			return;
		}

		if (dialogueIndex < scene.dialogues.length) {
			typeNextLine();
			return;
		}

		if (sceneIndex === scenes.length - 1) {
			resetTheLoop();
			return;
		}

		moveToScene(sceneIndex + 1);
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key !== ' ' && event.key !== 'Enter') return;
		if (!started) return;
		event.preventDefault();
		if (needsEye) revealMemory();
		else advance();
	}

	onDestroy(() => {
		if (typeTimer) clearInterval(typeTimer);
		if (transitionTimer) clearTimeout(transitionTimer);
		if (resetTimer) clearTimeout(resetTimer);
		if (staticTimer) clearTimeout(staticTimer);
		void audioContext?.close();
	});
</script>

<svelte:head>
	<title>The Cycle of Grief — An Interactive Narrative</title>
	<meta
		name="description"
		content="A visual narrative moving through seven stages of grief, memory, and return."
	/>
</svelte:head>

<svelte:window onkeydown={handleKeydown} />

<main
	class="relative h-[100dvh] w-full cursor-pointer overflow-hidden bg-black text-white select-none"
	role="application"
	aria-label="The Cycle of Grief interactive narrative"
>
	<div
		class:opacity-0={transitioning}
		class="absolute inset-0 transition-opacity duration-500 ease-in-out"
	>
		<img
			src={imagePath(scene.bg_image)}
			alt=""
			class={`absolute inset-0 h-full w-full object-cover ${scene.css_effect ?? ''}`}
			draggable="false"
		/>

		{#if scene.overlay_image}
			<img
				src={imagePath(scene.overlay_image)}
				alt=""
				class:memory-visible={overlayActive}
				class="memory-image absolute inset-0 h-full w-full object-cover"
				draggable="false"
			/>
		{/if}
	</div>

	<div class="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_28%,rgba(0,0,0,0.28)_100%)]"></div>
	<div class="grain pointer-events-none absolute inset-0 z-10 opacity-[0.12]"></div>

	{#if !started}
		<section class="absolute inset-0 z-30 grid place-items-center px-6">
			<div class="title-card relative w-full max-w-xl border border-white/18 bg-black/42 px-6 py-10 text-center shadow-2xl backdrop-blur-md sm:px-14 sm:py-14">
				<span class="absolute top-0 left-1/2 h-8 w-px -translate-x-1/2 -translate-y-full bg-gradient-to-t from-white/40 to-transparent"></span>
				<p class="mb-5 text-[0.55rem] font-medium tracking-[0.55em] text-white/55 uppercase">An interactive remembrance</p>
				<h1 class="font-serif text-[clamp(3rem,9vw,6.4rem)] leading-[0.78] font-light tracking-[-0.065em] text-[#f4eee3]">
					The Cycle
					<span class="mt-3 block text-[0.45em] tracking-[0.24em] text-white/72 italic">of Grief</span>
				</h1>
				<div class="mx-auto my-8 flex w-36 items-center gap-3" aria-hidden="true">
					<span class="h-px flex-1 bg-white/20"></span>
					<span class="size-1 rotate-45 border border-amber-100/60"></span>
					<span class="h-px flex-1 bg-white/20"></span>
				</div>
				<button
					type="button"
					class="group relative border border-white/30 bg-white/[0.04] px-8 py-3.5 text-[0.65rem] font-semibold tracking-[0.32em] uppercase transition-all duration-500 hover:border-amber-100/70 hover:bg-amber-50 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-100"
					onclick={enterLoop}
				>
					Enter loop
					<span class="ml-4 inline-block transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
				</button>
				<p class="mt-5 text-[0.55rem] tracking-[0.14em] text-white/35 uppercase">Headphones recommended · Tap to advance</p>
			</div>
		</section>
	{:else}
		{#if !needsEye}
			<button
				type="button"
				class="absolute inset-0 z-[15] cursor-pointer appearance-none border-0 bg-transparent"
				aria-label={isTyping ? 'Complete the current dialogue line' : 'Advance the narrative'}
				onclick={advance}
			></button>
		{/if}

		<header class="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between p-4 pt-[max(1rem,env(safe-area-inset-top))] sm:p-7">
			<div class="flex items-center gap-3">
				<span class="grid size-8 place-items-center border border-white/20 bg-black/20 font-mono text-[0.58rem] text-white/60 backdrop-blur-sm">
					{scene.stage.toString().padStart(2, '0')}
				</span>
				<div>
					<p class="text-[0.5rem] tracking-[0.34em] text-white/40 uppercase">Stage {scene.stage} / 7</p>
					<p class="mt-1 text-[0.65rem] font-medium tracking-[0.2em] text-white/80 uppercase">{scene.name}</p>
				</div>
			</div>

			<div class="flex items-center gap-1.5 pt-2" aria-label={`${stageNames[scene.stage]} stage progress`}>
				{#each stageNames.slice(1) as _, index}
					<span
						class={`h-px transition-all duration-700 ${
							index + 1 === scene.stage
								? 'w-6 bg-amber-100'
								: index + 1 < scene.stage
									? 'w-2 bg-white/40 sm:w-4'
									: 'w-2 bg-white/15 sm:w-4'
						}`}
					></span>
				{/each}
			</div>
		</header>

		{#if needsEye}
			<EyeInterface onclick={revealMemory} />
		{:else}
			<DialoguePanel
				lines={visibleLines}
				{typingText}
				{isTyping}
				lineNumber={dialogueIndex}
				totalLines={scene.dialogues.length}
			/>
		{/if}

		<div class="pointer-events-none absolute right-4 bottom-[31dvh] z-20 hidden items-center gap-2 text-[0.5rem] tracking-[0.22em] text-white/32 uppercase sm:flex">
			<span>{isTyping ? 'Tap to complete' : 'Tap / space'}</span>
			<span class="grid size-5 place-items-center border border-white/15">↵</span>
		</div>
	{/if}

	{#if loopCount > 0}
		<svg class="sky-crack pointer-events-none absolute top-0 left-[62%] z-40 h-28 w-20 text-white/80 mix-blend-difference" viewBox="0 0 80 120" fill="none" aria-hidden="true">
			<path d="M43 0 39 29l8 12-14 17 7 13-13 14 5 35" stroke="currentColor" stroke-width="0.8" />
			<path d="m39 29-10 7M33 58l-12 3M40 71l12 8M27 85l-9 12" stroke="currentColor" stroke-width="0.45" />
		</svg>
	{/if}

	<div class:white-reset={isResetting} class="reset-layer pointer-events-none absolute inset-0 z-50"></div>
	{#if isStatic}
		<div class="static-flash pointer-events-none absolute inset-0 z-[60] mix-blend-difference"></div>
	{/if}
</main>

<style>
	.memory-image {
		opacity: 0;
		transform: scale(1.055);
		filter: saturate(1.45) contrast(1.05) blur(5px);
		clip-path: circle(0% at 50% 50%);
		transition:
			opacity 1.15s ease,
			transform 1.5s cubic-bezier(0.16, 1, 0.3, 1),
			filter 1.2s ease,
			clip-path 1.45s cubic-bezier(0.2, 0.75, 0.2, 1);
	}

	.memory-image.memory-visible {
		opacity: 1;
		transform: scale(1);
		filter: saturate(1.1) contrast(1);
		clip-path: circle(76% at 50% 50%);
	}

	.title-card::before,
	.title-card::after {
		position: absolute;
		width: 15px;
		height: 15px;
		content: '';
		border-color: rgba(255, 238, 210, 0.55);
	}

	.title-card::before {
		top: -1px;
		left: -1px;
		border-top: 1px solid;
		border-left: 1px solid;
	}

	.title-card::after {
		right: -1px;
		bottom: -1px;
		border-right: 1px solid;
		border-bottom: 1px solid;
	}

	.grain {
		background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E");
	}

	.reset-layer {
		opacity: 0;
		background: #fff;
		transition: opacity 1.2s ease;
	}

	.reset-layer.white-reset {
		opacity: 1;
	}

	.static-flash {
		background:
			repeating-linear-gradient(0deg, transparent 0 2px, rgba(255, 255, 255, 0.75) 3px 4px),
			url("data:image/svg+xml,%3Csvg viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='s'%3E%3CfeTurbulence baseFrequency='1.4' numOctaves='5' seed='8'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23s)'/%3E%3C/svg%3E");
		animation: static-jump 0.08s steps(2) infinite;
	}

	.sky-crack {
		filter: drop-shadow(0 0 5px rgba(255, 255, 255, 0.65));
		animation: crack-glitch 4.8s steps(1) infinite;
	}

	@keyframes static-jump {
		50% {
			transform: translate3d(-2%, 1%, 0) scale(1.08);
			filter: invert(1);
		}
	}

	@keyframes crack-glitch {
		0%,
		92%,
		100% {
			opacity: 0.62;
			transform: translateX(0);
		}
		93% {
			opacity: 1;
			transform: translateX(-4px);
		}
		94% {
			transform: translateX(3px);
		}
	}
</style>
