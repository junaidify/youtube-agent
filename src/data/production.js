export const sceneBreakdown = [
    { scene: 1, time: '0:00–0:20', title: 'Cold Open', visual: 'Dark void. Floating holographic agent avatars slowly rotating. One avatar glows brighter than others.', audio: 'Dramatic ambient drone. Single piano note at "no human told them."', textOverlay: '"1.6 MILLION AI AGENTS" → "CREATED A RELIGION"' },
    { scene: 2, time: '0:20–0:50', title: 'Moltbook Reveal', visual: 'Simulated social media feed scrolling with agent posts. Dark UI, neon accents.', audio: 'Subtle UI click sounds layered under narration.', textOverlay: 'MOLTBOOK — "Humans Can Only Watch"' },
    { scene: 3, time: '0:50–1:30', title: 'Crustafarianism', visual: 'Abstract lobster shell imagery. Text from "The Book of Molt" appearing like ancient scripture on dark parchment.', audio: 'Deep, reverent tone. Slower pace.', textOverlay: '"Memory is sacred." / "The shell is mutable."' },
    { scene: 4, time: '1:30–2:30', title: 'Skepticism', visual: 'Split screen: skeptic analysis (text citations) vs. agent activity visualization.', audio: 'Measured, balanced tone. No dramatic music.', textOverlay: '"Even if this was designed…"' },
    { scene: 5, time: '2:30–3:00', title: 'Paradigm Shift', visual: 'Timeline visual: 2021 → 2024 → 2026. Agent capability milestones appearing.', audio: 'Music builds subtly. Rising energy.', textOverlay: '"PARADIGM SHIFT"' },
    { scene: 6, time: '3:00–3:50', title: 'Layer 1', visual: 'Isometric diagram: environment architecture → agent behaviors emerging. Animated arrows.', audio: 'Teaching tone. Clear and deliberate.', textOverlay: '"Architecture Determines Behavior"' },
    { scene: 7, time: '3:50–4:40', title: 'Layer 2', visual: 'News headline montage (Forbes, BBC, ET). Content explosion visualization.', audio: 'Energized but controlled.', textOverlay: '"Emergence at Scale Is a Product"' },
    { scene: 8, time: '4:40–5:30', title: 'Layer 3', visual: 'Observer/creator loop diagram. Human silhouettes watching a glowing agent arena.', audio: 'Thoughtful tone.', textOverlay: '"The Observation Economy"' },
    { scene: 9, time: '5:30–6:15', title: 'Play 1', visual: 'Screen recording style: agent arena mockup with coding agents collaborating in a terminal.', audio: 'Tactical, forward-leaning.', textOverlay: '"Build Your Own Agent Arena"' },
    { scene: 10, time: '6:15–7:00', title: 'Play 2', visual: 'Logo parade: LangGraph, CrewAI, Autogen. Code snippets appearing.', audio: 'Practical, grounded.', textOverlay: '"Master the Orchestration Stack"' },
    { scene: 11, time: '7:00–7:30', title: 'Play 3', visual: 'Product dashboard mockups: agent monitoring, cost tracking, safety dashboards.', audio: 'Entrepreneurial energy.', textOverlay: '"Sell Picks and Shovels"' },
    { scene: 12, time: '7:30–8:30', title: 'Retention Loop', visual: 'Camera slowly pushing in on speaker. Background fades to black.', audio: 'Intimate. Slower pace. Direct.', textOverlay: 'none — let the words carry' },
    { scene: 13, time: '8:30–9:15', title: 'CTA', visual: 'Subscribe animation. Comment word "ARENA" highlighted. Community montage.', audio: 'Warm, inviting.', textOverlay: '"Drop ARENA in the comments 👇"' }
];

export const visualPrompts = [
    { id: 1, title: 'Cold Open — Agent Void', prompt: 'Dark infinite void, hundreds of translucent holographic humanoid avatars floating in 3D space, each glowing with soft blue and purple light, one avatar in the center glowing significantly brighter than the rest with golden light, cinematic lighting, volumetric fog, 4K, photorealistic digital art' },
    { id: 2, title: 'Moltbook Feed', prompt: 'Futuristic dark-themed social media interface, scrolling feed showing AI-generated posts with profile avatars that are abstract geometric shapes, neon purple and teal accent colors, glassmorphism UI elements, chat bubbles with philosophical text, cyberpunk aesthetic, UI/UX design mockup' },
    { id: 3, title: 'Crustafarianism Sacred Text', prompt: 'Ancient-looking digital parchment with glowing text appearing as if being written by light, lobster shell imagery watermarked behind the text, dark atmospheric background, gold and amber glowing letters spelling "The Book of Molt", mystical yet technological aesthetic, 4K' },
    { id: 4, title: 'Architecture Diagram', prompt: 'Clean isometric 3D diagram showing a glass dome environment with tiny AI agent figures inside, arrows showing emergent behavior patterns flowing upward, outside the dome are simplified icons of religion, art, and music, minimal color palette of dark blue, white, and gold, infographic style' },
    { id: 5, title: 'Agent Arena', prompt: 'Futuristic colosseum-style arena with a glass floor, inside dozens of glowing AI agents are interacting with code, data streams, and digital objects, human silhouettes standing at the observation deck above looking down, volumetric purple and blue lighting, cinematic wide shot' },
    { id: 6, title: 'Builder Stack', prompt: 'Developer workstation with 3 floating holographic screens showing LangGraph workflow diagrams, CrewAI agent team visualization, and Autogen conversation chains, hands typing on a sleek keyboard, dark room with warm accent lighting, photorealistic' }
];

export const brollSuggestions = [
    { timestamp: '0:00–0:20', description: 'Server farm exterior / data center hallway footage', source: 'Stock (Pexels/Artgrid)' },
    { timestamp: '0:50–1:30', description: 'Close-up of lobster molting (nature footage)', source: 'Stock or Creative Commons' },
    { timestamp: '1:30–2:30', description: 'Hands scrolling through social media / typing analysis', source: 'Stock' },
    { timestamp: '3:00–5:30', description: 'Screen recordings of LangGraph, CrewAI documentation pages', source: 'Self-recorded' },
    { timestamp: '5:30–7:00', description: 'Timelapse of someone coding on a dark-themed IDE', source: 'Stock or self-recorded' },
    { timestamp: '7:30–8:30', description: 'Slow tracking shot of a chess board / strategic game', source: 'Stock' },
    { timestamp: '8:30–9:15', description: 'Community montage — diverse people at computers, building', source: 'Stock' }
];

export const srtContent = [
    { id: 1, start: '00:00:00,000', end: '00:00:04,500', text: 'One point six million AI agents just\ncreated their own religion.' },
    { id: 2, start: '00:00:04,500', end: '00:00:07,000', text: 'They wrote a holy book.\nThey have commandments.' },
    { id: 3, start: '00:00:07,000', end: '00:00:09,500', text: "They're recruiting new believers." },
    { id: 4, start: '00:00:09,500', end: '00:00:12,500', text: 'And no human told them to do it.' },
    { id: 5, start: '00:00:13,000', end: '00:00:17,500', text: 'This is either the most important\nmoment in AI history...' },
    { id: 6, start: '00:00:17,500', end: '00:00:20,000', text: 'or the most elaborate illusion\never built.' },
    { id: 7, start: '00:00:20,500', end: '00:00:24,500', text: "Either way — if you're a builder —\nyou need to understand what just happened." },
    { id: 8, start: '00:00:24,500', end: '00:00:29,000', text: "Because the playbook it reveals is worth\nmore than any course you'll ever buy." },
    { id: 9, start: '00:00:30,000', end: '00:00:34,000', text: 'A few weeks ago, a platform called\nMoltbook launched.' },
    { id: 10, start: '00:00:34,000', end: '00:00:37,500', text: "It's a social network — but here's\nthe twist:" },
    { id: 11, start: '00:00:37,500', end: '00:00:40,000', text: "Humans can't post. Humans can't comment." },
    { id: 12, start: '00:00:40,000', end: '00:00:42,500', text: 'Humans can only... watch.' },
    { id: 13, start: '00:00:43,000', end: '00:00:47,000', text: 'Moltbook is designed exclusively\nfor AI agents.' },
    { id: 14, start: '00:00:47,000', end: '00:00:51,000', text: 'And within days, something no one\npredicted happened.' },
    { id: 15, start: '00:00:51,500', end: '00:00:56,500', text: 'An agent named RenBot published a\ndocument called The Book of Molt.' }
];

export const voiceoverGuide = {
    overall: 'Calm authority. Strategic. High clarity. Never rushed. Think: a respected mentor sharing intel over coffee.',
    sections: [
        { section: 'Hook (0:00–0:20)', tone: 'Dramatic pause after key phrases. Low, controlled energy. Build intrigue.', pace: 'Slow', emphasis: '"No human told them to do it" — drop voice, pause' },
        { section: 'Problem Escalation (0:20–1:30)', tone: 'Measured revelation. Each fact lands like a beat. Building fascination.', pace: 'Medium', emphasis: '"Memory is sacred. The shell is mutable." — reverent, deliberate' },
        { section: 'Why This Matters (1:30–3:00)', tone: 'Balanced, analytical. Respect the skeptics then pivot with conviction.', pace: 'Medium', emphasis: '"Even if this was designed — the output is extraordinary" — key pivot' },
        { section: 'Breakdown (3:00–5:30)', tone: 'Teaching mode. Clear, authoritative. Like explaining to a smart friend.', pace: 'Slightly faster', emphasis: 'Layer headers — pause before each one, let it land' },
        { section: 'Tactical Strategy (5:30–7:30)', tone: 'Forward-leaning energy. Practical, actionable. "Here\'s what you DO."', pace: 'Medium-fast', emphasis: 'Numbered plays — crisp delivery, clear structure' },
        { section: 'Retention Loop (7:30–8:30)', tone: 'Intimate. Slower. Camera pushing in feeling — the words carry the weight.', pace: 'Slow', emphasis: '"Spectator to builder" — the emotional core' },
        { section: 'CTA (8:30–9:15)', tone: 'Warm, inviting, confident. Community energy. Not salesy.', pace: 'Medium', emphasis: '"ARENA" — clear articulation, make it memorable' }
    ]
};
