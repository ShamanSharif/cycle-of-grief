export type Scene = {
	stage: number;
	name: string;
	bg_image: string;
	is_title?: boolean;
	overlay_image?: string;
	has_eye_interface?: boolean;
	css_effect?: 'animate-pan-shake' | 'animate-melt-blur';
	dialogues: string[];
};

export const stageNames = ['Welcome', 'Shock', 'Denial', 'Anger', 'Bargaining', 'Depression', 'Testing', 'Acceptance'];

export const scenes: Scene[] = [
	{
		stage: 0,
		name: 'Welcome Screen',
		bg_image: '0.png',
		is_title: true,
		dialogues: []
	},
	{
		stage: 1,
		name: 'Shock',
		bg_image: '1.png',
		dialogues: [
			'I used to think happiness was a destination. Something you map out, step by step, until you finally arrive. We had a routine. We had a plan. Everything made sense.'
		]
	},
	{
		stage: 1,
		name: 'Shock - Shift',
		bg_image: '2.png',
		dialogues: [
			"But trauma doesn’t give you a warning. It doesn’t tap you on the shoulder. It breaks down the door, shatters the mirrors, and leaves you standing in the wreckage of a life you don't recognize anymore."
		]
	},
	{
		stage: 1,
		name: 'Shock - The First Rewind',
		bg_image: '2.png',
		overlay_image: '3.png',
		has_eye_interface: true,
		dialogues: [
			"[PAST ECHO] PARTNER: 'You’re going to be late if you keep staring at the mirror.'",
			"[PAST ECHO] THE GIRL: 'I'm not staring. I'm planning. There's a difference.'",
			"[PAST ECHO] PARTNER: 'Right, right. A plan for everything. What would I do without you?'",
			"THE GIRL: 'What would I do without you? I didn't have a plan for that answer.'"
		]
	},
	{
		stage: 2,
		name: 'Denial - Threshold',
		bg_image: '4.png',
		dialogues: [
			"If I don’t look at it, it isn’t real. If I don’t say the words out loud, the story hasn't ended. I just need to keep moving. If I stop, the reality catches up."
		]
	},
	{
		stage: 2,
		name: 'Denial - The Chase',
		bg_image: '5.png',
		css_effect: 'animate-pan-shake',
		dialogues: [
			"Don't turn around. There is nothing behind you but a shadow. Just outrun it. Run until the air burns. Run until you forget why you started."
		]
	},
	{
		stage: 2,
		name: 'Denial - The Kitchen',
		bg_image: '6.png',
		dialogues: [
			'We laughed at the things we burned back then. Because we thought we could always just throw them away and start over.'
		]
	},
	{
		stage: 2,
		name: 'Denial - Kitchen Rewind',
		bg_image: '6.png',
		overlay_image: '7.png',
		has_eye_interface: true,
		dialogues: [
			"[PAST ECHO] THE GIRL: 'I told you it needed constant stirring! Look at it, it's completely ruined.'",
			"[PAST ECHO] PARTNER: 'It’s not ruined, it just has... character. Besides, we can always just order something.'",
			"[PAST ECHO] PARTNER: 'You always have an escape plan, don't you?' THE GIRL: 'Only because I'm with you.'",
			"THE GIRL: 'But how do you start over when the thing that burned... was everything?'"
		]
	},
	{
		stage: 3,
		name: 'Anger - Alleyway',
		bg_image: '8.png',
		dialogues: [
			"I ran because I thought I could outrun the truth. What a joke. Why do I have to hide? Why do I have to crawl through the dark? I didn't ask for this. I didn't break our promise. They left me alone in the dirt, and I am tired of running."
		]
	},
	{
		stage: 3,
		name: 'Anger - Traversing',
		bg_image: '9.png',
		dialogues: [
			'They look at me and see a victim. They see a broken thing draped in grief. Let the shadows come. Let the whole world crash down. I will tear my way through every single wall they put in front of me.'
		]
	},
	{
		stage: 3,
		name: 'Anger - Bench Rewind',
		bg_image: '9.png',
		overlay_image: '10.png',
		has_eye_interface: true,
		dialogues: [
			"[PAST ECHO] THE GIRL: 'You just expect me to wait around while you figure things out?! I am a part of this life too!'",
			"[PAST ECHO] PARTNER: 'I'm trying! I'm doing this for us, but you never stop pushing! You never give me room to breathe!'",
			"[PAST ECHO] THE GIRL: 'Because I'm terrified that if I let go for even a second, you'll vanish!'",
			"[PAST ECHO] PARTNER: 'I'm right here. Look at me. We fight, we make a mess of things... but I am not going anywhere.'",
			"THE GIRL: 'You swore we would fight through everything together. You said the mess didn't matter as long as you were here. So where are you now?! Why am I the only one left to bleed in this rain?!'"
		]
	},
	{
		stage: 4,
		name: 'Bargaining - Corridor',
		bg_image: '11.png',
		dialogues: [
			"Anger doesn't change the past. It just burns the bridge while you're still standing on it. There has to be a way out. Every rule has an exception. Every lock has a key. If I give up something else... if I change how I act... maybe I can rewrite the ending."
		]
	},
	{
		stage: 4,
		name: 'Bargaining - The False Door',
		bg_image: '12.png',
		dialogues: [
			"[THE FALSE VOICE]: 'Everything has a price, little one. You want what was lost? Then you must pay in kind. Bring me the pieces of your timeline, and we will stitch it back together.'",
			"THE GIRL: 'Take the watch. Take my time. I don't care about tomorrow as long as I get yesterday back. I'll be better this time. I won't push so hard. I'll listen. Just let me see them again.'"
		]
	},
	{
		stage: 4,
		name: 'Bargaining - Desk Rewind',
		bg_image: '12.png',
		overlay_image: '13.png',
		has_eye_interface: true,
		dialogues: [
			"[PAST ECHO] THE GIRL: 'If we take the early morning bus, it saves us half the ticket price. But we'll lose a whole night of sleep.'",
			"[PAST ECHO] PARTNER: 'I'd stay awake for a week if it means getting an extra day with you. Let's do it.'",
			"[PAST ECHO] PARTNER: 'Hey, it's a partnership. A little compromise here, a little sacrifice there. As long as we arrive at the same destination, the journey doesn't matter.'",
			"THE GIRL: 'We bargained for a few extra hours back then. We traded sleep for time. So why can't I trade my life for yours now? I have the pieces. I paid the price. Open the door. Let me go home.'"
		]
	},
	{
		stage: 5,
		name: 'Depression - Void',
		bg_image: '14.png',
		dialogues: [
			"There was no door. There was no deal. I gave up everything I had left, traded away my tomorrow, just to be lied to by a shadow. It’s not working. Nothing is working. I am just a ghost chasing a ghost in a room that doesn't exist."
		]
	},
	{
		stage: 5,
		name: 'Depression - Descent',
		bg_image: '15.png',
		css_effect: 'animate-melt-blur',
		dialogues: [
			"The world is bleeding at the edges. I can’t tell where the room ends and where I begin. Maybe the lie wasn't the door. Maybe the lie was thinking I mattered enough to change the story. If I just stop walking... if I just let the dark take the rest of the ink... the hurting stops."
		]
	},
	{
		stage: 5,
		name: 'Depression - Mirror Rewind',
		bg_image: '15.png',
		overlay_image: '16.png',
		has_eye_interface: true,
		dialogues: [
			"[PAST ECHO] THE GIRL: 'I can't breathe. Look at this place... it's all gone. What if we fail? What if everything we built falls apart out there?'",
			"[PAST ECHO] PARTNER: 'Hey. Look at me. Breathe. Let the outside world make all the noise it wants. Because the walls don't matter. As long as I'm holding your hand, we are the only architecture that counts.'",
			"THE GIRL: 'We were the only architecture that counted. That's what you said. But you let go of my hand. And the walls came crashing down anyway. There is no quiet left. There is just... nothing.'"
		]
	},
	{
		stage: 6,
		name: 'Testing - Concrete',
		bg_image: '17.png',
		dialogues: [
			"I can't go back. There is nothing behind me but the ink. I can't stay here. The cold is seeping into my bones. My knees are bleeding, my lungs burn, and I don't know what I'm looking for. But I have to see if I can take just one more step."
		]
	},
	{
		stage: 6,
		name: 'Testing - Broken Path',
		bg_image: '18.png',
		dialogues: [
			"Every movement feels like I'm dragging a mountain behind me. Is this what's left? Just a slow, ugly crawl through the dust? They tell you to carry on, but they never tell you how heavy the pieces are. Step by step. Don't look at how far it is. Just look at the next crack in the floor."
		]
	},
	{
		stage: 6,
		name: 'Testing - Threshold Rewind',
		bg_image: '18.png',
		overlay_image: '19.png',
		has_eye_interface: true,
		dialogues: [
			"[PAST ECHO] THE GIRL: 'My arms feel like lead. I don't think I can finish this wall today. Let's just leave it half-done.'",
			"[PAST ECHO] PARTNER: 'Look at how much we already did. The hardest part is behind us. Just give me five more minutes of your time. We'll do a few square inches together.'",
			"[PAST ECHO] PARTNER: 'Running on empty together means we still have twice the fuel. Just one more brush stroke. Let's see what happens.'",
			"THE GIRL: 'Just one more brush stroke. That's what you said when the world was simple. Now I'm running on empty, and you took the fuel with you. But the door frame is right there. One more stumble. Let's see what happens.'"
		]
	},
	{
		stage: 7,
		name: 'Acceptance - White Expanse',
		bg_image: '20.png',
		dialogues: [
			"The room isn't melting anymore. The storm has run out of rain. I spent so long trying to rewrite the ending, thinking that if I fought hard enough, I could force the pieces back together. But a broken mirror doesn't become whole just because you bleed on the shards."
		]
	},
	{
		stage: 7,
		name: 'Acceptance - Outlines',
		bg_image: '21.png',
		dialogues: [
			"You didn't vanish because I let go. You left because your part of the story ended. And my punishment isn't this grief; this grief is just the shape love takes when it has nowhere left to go. I will always carry the scars of the crash. I will always remember the color of the apartment. But I can't keep living in the wreckage."
		]
	},
	{
		stage: 7,
		name: 'Acceptance - Final Rewind',
		bg_image: '21.png',
		overlay_image: '22.png',
		has_eye_interface: true,
		dialogues: [
			"[PAST ECHO] PARTNER: 'You're ready early today. No plans to stare at the mirror?'",
			"[PAST ECHO] THE GIRL: 'No. I think I'm exactly where I need to be.'",
			"[PAST ECHO] PARTNER: 'Good. Then let's just sit here for a while. There's no rush.'",
			"THE GIRL: 'I don't need a loophole anymore. I don't need a bargain. I just need to remember that you were here, and that it was beautiful. I am letting go of the ending. I am keeping the memory. I am ready to see what happens next.'"
		]
	}
];
