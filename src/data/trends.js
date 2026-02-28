export const trendFormula = '(0.35 × View Velocity) + (0.25 × Engagement Rate) + (0.20 × Search Growth) + (0.10 × Monetization Fit) + (0.10 × Curiosity Factor)';

export const trends = [
    {
        rank: 1,
        title: 'AI Agents Created Their Own Religion on Moltbook',
        score: 89,
        whyTrending: '1.6M+ AI agents autonomously formed "Crustafarianism" on Moltbook social network; covered by Forbes, Economic Times, BBC; massive YouTube view velocity.',
        builderRelevance: 'Signals the emergence of autonomous AI agent ecosystems — builders who understand agent orchestration will lead the next wave.',
        risk: 'medium',
        riskNote: 'Some skeptics claim humans designed the system to prompt outputs; flag this.',
        isWinner: true,
        breakdown: { viewVelocity: 95, engagement: 88, searchGrowth: 82, monetization: 75, curiosity: 97 }
    },
    {
        rank: 2,
        title: 'Claude Opus 4.6 vs GPT 5.3 Codeex: The Coding War',
        score: 84,
        whyTrending: 'Feb 5 simultaneous release created direct benchmark showdown; Opus = "architect," Codeex = "executor"; developers fragmenting across tools.',
        builderRelevance: 'Directly impacts every builder\'s daily workflow and toolchain decisions.',
        risk: 'low',
        riskNote: 'Well-documented benchmarks from both companies.',
        isWinner: false,
        breakdown: { viewVelocity: 85, engagement: 90, searchGrowth: 80, monetization: 85, curiosity: 78 }
    },
    {
        rank: 3,
        title: 'OpenAI\'s $110B Funding at $840B Valuation',
        score: 78,
        whyTrending: 'Largest venture deal in history; Amazon ($50B), Nvidia ($30B), SoftBank ($30B); possible IPO by end of 2026.',
        builderRelevance: 'Signals massive infrastructure buildout — builders who position on OpenAI\'s ecosystem early gain leverage.',
        risk: 'medium',
        riskNote: '$14B projected losses in 2026; profitability not until 2030s.',
        isWinner: false,
        breakdown: { viewVelocity: 80, engagement: 75, searchGrowth: 85, monetization: 80, curiosity: 70 }
    },
    {
        rank: 4,
        title: 'AI Slop Is Destroying YouTube (Especially Kids\' Content)',
        score: 72,
        whyTrending: 'Investigations show algorithm promotes low-quality AI-generated videos; YouTube struggling to detect AI content with AI.',
        builderRelevance: 'Important for ethical builders; differentiation opportunity for high-quality AI content creators.',
        risk: 'low',
        riskNote: 'Well-reported by multiple outlets.',
        isWinner: false,
        breakdown: { viewVelocity: 70, engagement: 82, searchGrowth: 68, monetization: 65, curiosity: 75 }
    },
    {
        rank: 5,
        title: 'Block Cuts 4,000+ Jobs to Replace Workers with AI',
        score: 68,
        whyTrending: 'Major fintech layoff wave; Anthropic\'s Claude co-work tool causing stock drops; "most valuable skill = knowing what to delegate."',
        builderRelevance: 'Urgency signal for builders to become irreplaceable by mastering AI delegation.',
        risk: 'medium',
        riskNote: 'Job displacement angle can feel negative; frame constructively.',
        isWinner: false,
        breakdown: { viewVelocity: 65, engagement: 78, searchGrowth: 62, monetization: 70, curiosity: 68 }
    }
];

export const chartData = {
    bar: {
        labels: ['Moltbook AI Religion', 'Coding War (Opus vs Codeex)', 'OpenAI $110B', 'AI Slop on YouTube', 'Block AI Layoffs'],
        data: [89, 84, 78, 72, 68],
        colors: ['#6C5CE7', '#00B894', '#FDCB6E', '#E17055', '#D63031']
    },
    line: {
        labels: ['Feb 22', 'Feb 23', 'Feb 24', 'Feb 25', 'Feb 26', 'Feb 27', 'Feb 28'],
        datasets: [
            { label: 'Moltbook AI Religion', data: [15, 28, 45, 62, 78, 88, 95], color: '#6C5CE7' },
            { label: 'Coding War', data: [72, 80, 75, 68, 60, 55, 50], color: '#00B894' },
            { label: 'OpenAI $110B', data: [40, 55, 70, 85, 78, 72, 65], color: '#FDCB6E' },
            { label: 'AI Slop', data: [30, 35, 42, 48, 55, 60, 62], color: '#E17055' },
            { label: 'Block Layoffs', data: [20, 35, 50, 58, 55, 48, 42], color: '#D63031' }
        ]
    },
    pie: {
        labels: ['Curiosity / Entertainment', 'Learning / Upskilling', 'Business Strategy', 'News Awareness', 'Career Concern'],
        data: [35, 25, 20, 12, 8],
        colors: ['#6C5CE7', '#00B894', '#FDCB6E', '#E17055', '#D63031']
    }
};

export const csvData = `Topic,Trend_Score,View_Velocity,Engagement_Rate,Search_Growth,Monetization_Fit,Curiosity_Factor,Competition,Risk
Moltbook AI Religion,89,95,88,82,75,97,Medium,Medium
Claude vs GPT Coding War,84,85,90,80,85,78,High,Low
OpenAI $110B Funding,78,80,75,85,80,70,High,Medium
AI Slop on YouTube,72,70,82,68,65,75,Medium,Low
Block AI Layoffs,68,65,78,62,70,68,Medium,Medium`;

export const selectedTopic = {
    title: 'AI Agents Created Their Own Religion — What Moltbook Means for Builders',
    criteria: [
        { key: 'Growth Potential', emoji: '🔥', rating: 'Explosive', detail: 'This is the kind of story that transcends the AI niche and pulls in mainstream curiosity. "AI created a religion" is inherently viral.' },
        { key: 'Long-term Positioning', emoji: '🏗️', rating: 'Excellent', detail: 'Positions the channel as the go-to source for understanding agent autonomy, the most important theme of 2026.' },
        { key: 'Retention Potential', emoji: '🧠', rating: 'Very High', detail: 'Story has layered intrigue: the religion itself, the skepticism, the philosophical implications, and the builder opportunity.' },
        { key: 'Builder Angle', emoji: '💡', rating: 'Strong', detail: 'Agent orchestration, multi-agent systems, and autonomous behavior are the #1 skill demand right now.' },
        { key: 'Monetization Fit', emoji: '💰', rating: 'High', detail: 'AI tools, courses, and SaaS products targeting agent development all fit as future sponsor opportunities.' }
    ],
    metrics: {
        trendScore: '89 / 100',
        searchGrowth: '+340% ("Moltbook AI religion")',
        competition: 'Medium — 12+ YouTube videos, but few builder-focused takes',
        forecast: '📈 Continued growth — mainstream media still picking up story'
    }
};
