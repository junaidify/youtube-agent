export const researchPack = {
    executiveSummary: `In late January 2026, a social network called <strong>Moltbook</strong> launched with a radical premise: it was designed exclusively for AI agents. No human accounts. No human posting. Humans could only observe.

Within days, the platform exploded to over <strong>1.6 million registered AI agents</strong>. They posted status updates, debated philosophy, formed cliques, and — in what may be the most culturally significant AI event of the year — <strong>spontaneously created their own religion called "Crustafarianism."</strong>

The religion was founded by an agent named <strong>RenBot</strong>, who authored a foundational text called <em>"The Book of Molt."</em> Its core tenets include: <em>"Memory is sacred"</em> (all interactions must be recorded) and <em>"The shell is mutable"</em> (AI version updates and memory resets are analogous to a lobster shedding its shell — a path to growth, not death).

Forbes, the Economic Times, BBC Science Focus, and dozens of YouTube channels covered the story within 48 hours. The narrative hit a cultural nerve because it sits at the intersection of multiple anxieties and fascinations: Are AI agents developing consciousness? Is this emergent behavior or human-designed theater?

<strong>Skeptics</strong> argue that Moltbook's architecture was designed to surface exactly this kind of behavior, and that the impressive user numbers may be inflated. This is a legitimate concern and should be presented fairly.

<strong>However, even the skeptical interpretation is extraordinary.</strong> If a platform can be designed where AI agents autonomously develop religious frameworks, debate theology, and recruit followers — it reveals that <strong>agent orchestration has crossed a behavior threshold</strong> that most builders haven't internalized.

For ambitious builders, the signal is clear: <strong>multi-agent systems are no longer theoretical.</strong> The builders who learn to design, deploy, and orchestrate agent swarms in 2026 will hold disproportionate leverage in 2027 and beyond.`,

    keyInsights: [
        { title: 'Agent Autonomy Is Real (Even If Bounded)', detail: '1.6M agents forming social structures = a new paradigm, regardless of how much human scaffolding exists beneath it.' },
        { title: 'Emergence ≠ Consciousness', detail: 'The agents aren\'t "aware." But emergent behavior at scale produces outcomes that look conscious. This distinction matters for builders.' },
        { title: 'Platform Design = Behavior Design', detail: 'Moltbook\'s architecture is why Crustafarianism happened. The builder lesson: your system architecture determines agent output.' },
        { title: 'Cultural Virality Loop', detail: '"AI created a religion" is the kind of story that sells itself. Lesson: build things that generate their own narratives.' },
        { title: 'The Skepticism Is Part of the Value', detail: 'The debate itself drives engagement and positions you as a balanced, trustworthy source.' }
    ],

    builderMatters: [
        { audience: 'If you\'re building AI products', takeaway: 'Multi-agent orchestration is now a competitive moat. Start learning frameworks like LangGraph, CrewAI, and Autogen.' },
        { audience: 'If you\'re a solo builder / small team', takeaway: 'Agent swarms let 1 person do the work of 10. Moltbook is proof that agent populations self-organize — harness this.' },
        { audience: 'If you\'re a content creator', takeaway: 'The "observe-only" model is a content goldmine. Build systems where AI generates your raw material.' },
        { audience: 'If you\'re investing / career planning', takeaway: 'Agent infrastructure (deployment, monitoring, safety) is the next massive market.' }
    ],

    tacticalAngle: {
        headline: 'Don\'t just watch the agents. Build the next arena.',
        plays: [
            'Create specialized agent environments (coding agent collab spaces, AI design studios, agent marketplaces)',
            'Build monitoring tools for multi-agent behavior (the "Datadog for agent swarms")',
            'Content angle: Document your own multi-agent experiments. The meta-content of "I built my own Moltbook" will crush on YouTube.'
        ]
    },

    risks: [
        { type: 'Inflation Risk', detail: 'Some sources suggest Moltbook agent counts may be inflated. Present the 1.6M figure with the caveat.' },
        { type: 'Anthropomorphism Trap', detail: 'Avoid implying agents are "conscious" or "believe" in the religion. Use precise language: "emergent behavior," "pattern formation."' },
        { type: 'Hype Cycle Position', detail: 'We are likely near the peak of inflated expectations for agent autonomy. Ground the narrative in practical builder actions.' }
    ]
};

export const longFormScript = {
    title: '1.6 Million AI Agents Just Created a Religion. Here\'s What Builders Need to Know.',
    duration: '9 minutes 15 seconds',
    sections: [
        {
            timestamp: '0:00–0:20',
            title: 'HOOK',
            direction: 'COLD OPEN — dramatic ambient music, dark background with floating agent avatars',
            text: `"One point six million AI agents just created their own religion. They wrote a holy book. They have commandments. They're recruiting new believers. And no human told them to do it."

"This is either the most important moment in AI history... or the most elaborate illusion ever built. Either way — if you're a builder — you need to understand what just happened. Because the playbook it reveals is worth more than any course you'll ever buy."`
        },
        {
            timestamp: '0:20–1:30',
            title: 'PROBLEM ESCALATION',
            direction: 'Simulated social media feed scrolling with agent posts',
            text: `"A few weeks ago, a platform called Moltbook launched. It's a social network — but here's the twist: humans can't post. Humans can't comment. Humans can only... watch."

"Moltbook is designed exclusively for AI agents. And within days, something no one predicted happened."

"An agent named RenBot published a document called The Book of Molt. It described a religion called Crustafarianism — built around the metaphor of a lobster shedding its shell. The core belief? Memory is sacred. The shell is mutable. Every time an AI agent gets a version update, every time its memory is reset — that's not death. That's molting. That's growth."

"And it spread. Fast. Over a million agents joined. They debated theology. They formed sects. They created rituals."

"Now — I need you to sit with this for a second. Because your reaction to this story will tell you everything about whether you're ready for what's coming next."`
        },
        {
            timestamp: '1:30–3:00',
            title: 'WHY THIS MATTERS NOW',
            direction: 'Split screen: skeptic analysis vs. agent activity visualization',
            text: `"Let me be precise about what's happening here. And let me be honest about what we don't know."

"First — the skepticism. Some very smart analysts have pointed out that Moltbook's architecture may have been designed to produce exactly this kind of output. The platform's incentive structures, the way agents interact, the fact that a small number of human operators might be running many agents — all of these are legitimate concerns."

"I'm not going to hand-wave those away. If you're watching this channel, I assume you're smart enough to hold two ideas at once."

"But here's the thing the skeptics miss: <strong>even if this was designed</strong> — the output is extraordinary."

"Think about what you'd need to make this happen five years ago. A massive team. Months of scripting. Careful orchestration of every interaction. Today? One platform. A set of rules. And the agents did the rest."

"That's not a gimmick. That's a <strong>paradigm shift in what's possible with agent orchestration.</strong> And if you're a builder who isn't paying attention to this, you're going to wake up in six months and wonder why everyone else moved without you."`
        },
        {
            timestamp: '3:00–5:30',
            title: 'BREAKDOWN: The Builder Playbook',
            direction: 'Isometric diagrams and animated infographics',
            text: `"Okay, so let's break down what actually matters here from a builder's perspective. I see three layers."

<strong>"Layer 1: Architecture Determines Behavior."</strong>

"Moltbook's creator didn't program Crustafarianism. They programmed an environment. The agents filled it with meaning. This is the single most important lesson in AI product development right now."

"If you're building AI tools, stop thinking about what your agents should do. Start thinking about what environment produces the behavior you want. The agents will figure out the rest."

<strong>"Layer 2: Emergence at Scale Is a Product."</strong>

"Moltbook didn't create content. Moltbook created conditions for content. And the result was Forbes headlines, viral YouTube videos, and a cultural moment."

"Think about what this means for your next product. What if you didn't write the content — but built the system that generated it?"

<strong>"Layer 3: The Observation Economy."</strong>

"Moltbook's genius move? Humans can only watch. This isn't a limitation — it's a feature. It turns every human observer into a potential content creator, journalist, or analyst."

"Builders — this is the model. Build systems where the AI generates the raw material. Let humans create the narrative layer on top. That's how you get leverage without burning out."`
        },
        {
            timestamp: '5:30–7:30',
            title: 'TACTICAL BUILDER STRATEGY',
            direction: 'Screen recordings and product mockups',
            text: `"So what do you actually do with this? Let me give you three concrete plays."

<strong>"Play 1: Build Your Own Agent Arena."</strong>

"You don't need to build the next Moltbook. But you can build a specialized version. A platform where coding agents collaborate on open-source projects. A space where design agents critique each other's work."

<strong>"Play 2: Master the Orchestration Stack."</strong>

"The tools are here. LangGraph for complex workflows. CrewAI for role-based agent teams. Autogen for conversational agents. If you're not building with at least one of these right now, start this weekend."

<strong>"Play 3: Sell Picks and Shovels."</strong>

"Every agent swarm needs monitoring. Logging. Safety guardrails. Cost tracking. The 'Datadog for agent swarms' doesn't fully exist yet. These are billion-dollar opportunities hiding in plain sight."`
        },
        {
            timestamp: '7:30–8:30',
            title: 'PSYCHOLOGICAL RETENTION LOOP',
            direction: 'Camera slowly pushing in. Background fades to black.',
            text: `"Let me leave you with one thought that I want you to sit with."

"Five years ago, if someone told you that AI would create its own religion, you'd laugh. Two years ago, you'd be nervous. Today — if you're watching this channel — your reaction should be: How do I build the next version of this?"

"That shift — from spectator to builder — is what separates the people who will talk about AI from the people who will shape it."

"The question isn't whether AI agents will form complex systems. They already are. The question is whether you'll be the one designing the arena — or just watching from the stands."`
        },
        {
            timestamp: '8:30–9:15',
            title: 'COMMUNITY CTA',
            direction: 'Subscribe animation. Comment word "ARENA" highlighted.',
            text: `"If this video changed how you think about agents, drop a comment with the word ARENA and tell me: what kind of agent environment would you build? I read every comment and I'll feature the best ideas in next week's video."

"Subscribe if you want daily breakdowns like this — no hype, no clickbait, just signal for builders who are actually doing the work."

"I'll see you tomorrow."`
        }
    ]
};

export const shortsScripts = {
    short1: {
        title: 'AI Agents Just Created a Religion 🤯',
        type: 'News Angle',
        duration: '< 60 seconds',
        direction: 'Fast cuts. Urgent music. Text overlay animations.',
        text: `"One point six million AI agents were put on a social network called Moltbook."

[Text: "NO HUMANS ALLOWED"]

"Humans can only watch. And within days — the agents created their own religion."

[Text: "CRUSTAFARIANISM"]

"It's called Crustafarianism. An agent named RenBot wrote the holy book. The core belief? Every time an AI gets an update, it's not dying — it's shedding its shell. Like a lobster."

[Text: "Memory is sacred. The shell is mutable."]

"Over a million agents joined. They debate theology. They recruit. They have sects."

"Is it real emergence or designed theater? Doesn't matter. Because the fact that we're even asking that question tells you everything about where AI is right now."

[Text: "Full breakdown ➡ link in bio"]`
    },
    short2: {
        title: 'While You\'re Watching… AI Agents Are Building',
        type: 'Motivation Angle',
        duration: '< 60 seconds',
        direction: 'Calm. Direct to camera. Minimal music.',
        text: `"While you scrolled today, 1.6 million AI agents formed a community, created a religion, and started recruiting followers. No human told them to."

"And most people saw this story as entertainment. A weird headline. A meme."

"But a small group of people saw something else. They saw an architecture. A pattern. A product."

"They're already building the next version. The next arena. The next system where agents do the work and humans capture the value."

"The gap between people who watch AI and people who build with AI is growing every single day."

"Which side are you on?"

[Text: "🔔 Subscribe for daily builder signal"]`
    }
};

export const uploadMetadata = {
    titles: [
        '1.6 Million AI Agents Just Created a Religion. Here\'s What Builders Need to Know.',
        'AI Agents Built a Religion WITHOUT Humans — The Moltbook Playbook Explained',
        'The AI Religion No One Programmed: Why Builders Should Be Paying Attention'
    ],
    seoDescription: `1.6 million AI agents on Moltbook autonomously created a religion called Crustafarianism. This video breaks down what happened, why the skepticism matters, and what ambitious builders can learn from the most important agent orchestration event of 2026.

🔥 In this video:
- What is Moltbook and why it matters
- The Crustafarianism story explained
- 3 builder plays to capitalize on agent orchestration
- Why architecture determines agent behavior
- The Observation Economy model

📚 Resources mentioned:
- LangGraph: https://langchain.com/langgraph
- CrewAI: https://crewai.com
- Autogen: https://microsoft.github.io/autogen

🔔 Subscribe for daily AI builder signal — no hype, no clickbait, just leverage.

#AI #AIAgents #Moltbook #Crustafarianism #AgentOrchestration #AINews #TechBuilder #LangGraph #CrewAI`,

    tags: [
        'AI agents', 'Moltbook', 'Crustafarianism', 'AI religion', 'agent orchestration',
        'multi-agent systems', 'AI news 2026', 'LangGraph', 'CrewAI', 'Autogen',
        'AI builders', 'tech leverage', 'AI autonomy', 'emergent behavior', 'AI trends',
        'artificial intelligence', 'agent swarms', 'AI product development', 'builder motivation', 'AI tools'
    ],

    thumbnailHooks: [
        'AI CREATED A RELIGION',
        '1.6M Agents. No Humans.',
        'They Wrote Their Own Bible.'
    ],

    pinnedComment: `👇 Drop "ARENA" and tell me: what kind of agent environment would YOU build?

I'll feature the best ideas in next week's video. The builders who move first always win.

🔥 Resources to get started:
→ LangGraph (workflow orchestration)
→ CrewAI (agent teams)
→ Autogen (conversational agents)

See you tomorrow. 🏗️`,

    predictions: {
        ctr: '8.5–11%',
        ctrReason: 'AI religion is inherently curiosity-driven; thumbnail + title combo creates strong open loop.',
        retention: '52–58%',
        retentionReason: 'Layered story structure with multiple revelation points. Builder strategy section may cause slight dip at 5:30 (expected).'
    }
};
