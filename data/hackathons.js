/**
 * Hackathons & Experiments Data Source
 * Transparent attempt logs — failures are first-class content
 */

const hackathons = [
    {
        id: "ai-birthday-letter-gen",
        event_name: "Personal Project Sprint",
        date: "2026-01-30",
        problem_statement: "Build an AI-powered birthday letter generator that feels personal and empathetic, not robotic",
        my_role: "Solo full-stack developer — design, implementation, AI integration",
        constraints: {
            time: "2 days",
            team_size: "Solo",
            tech: "Vanilla JS, serverless functions, AI API integration"
        },
        what_i_built: "Web app with empathetic UI, AI letter generation with tone controls, optional email delivery. Focused on privacy (no data storage) and user experience over features.",
        what_broke_or_failed: "Initial AI outputs were too formal and generic. Had to iterate on prompt engineering 6+ times to get the right tone. Email delivery feature was deprioritized due to time constraints.",
        what_i_learned: "Prompt engineering for emotional tone is harder than technical accuracy. User experience design for sensitive use cases (birthdays) requires different thinking than standard CRUD apps. Scope management is critical in time-boxed work.",
        repo_or_doc_link: "https://github.com/yourusername/ai-birthday-letter",
        tags: ["AI", "Frontend", "UX"]
    },
    {
        id: "drisya-films-website",
        event_name: "Client Project — Tight Deadline",
        date: "2026-01-25",
        problem_statement: "Real client needed production-ready portfolio website for media production studio with clear business goal: convert visitors into WhatsApp inquiries",
        my_role: "End-to-end developer — requirements breakdown, design, implementation, deployment prep",
        constraints: {
            time: "1 week",
            team_size: "Solo",
            tech: "Next.js App Router, Tailwind CSS, Framer Motion"
        },
        what_i_built: "Premium dark multi-page portfolio with cinematic aesthetic, smooth animations, and clear CTAs. AI-assisted for content structuring and rapid iteration, but all architectural decisions and implementation done manually.",
        what_broke_or_failed: "Initial design was too experimental (heavy 3D effects). Client feedback required pivot to cleaner, more professional aesthetic. Lost 2 days to redesign. Also underestimated deployment complexity.",
        what_i_learned: "Client projects require different constraints than personal projects — business goals trump visual experimentation. AI is excellent for iteration speed but can't replace engineering judgment. Always buffer time for client feedback cycles.",
        repo_or_doc_link: "https://github.com/yourusername/drisya-films",
        tags: ["Frontend", "Client Work", "Next.js"]
    },
    {
        id: "resume-optimizer-v1",
        event_name: "Independent Research Sprint",
        date: "2025-12-20",
        problem_statement: "Freshers struggle with generic resumes that don't align to specific job roles, leading to low interview rates. Most AI tools optimize for keywords, not truth.",
        my_role: "Prompt architect and system designer",
        constraints: {
            time: "2 weeks",
            team_size: "Solo",
            tech: "ChatGPT, Claude, structured prompts, validation rules"
        },
        what_i_built: "Modular prompt architecture with role-specific templates, validation rules to prevent hallucinations, and ethical guardrails (no fabricated experience). Focused on reproducibility and documentation over UI.",
        what_broke_or_failed: "Early prompts generated overly aggressive claims that sounded fake. Validation logic caught this but required 10+ iterations to balance optimization with authenticity. No UI built — purely prompt-based system.",
        what_i_learned: "Ethical AI requires explicit constraints, not just good intentions. Output validation is as important as prompt quality. Documentation and reproducibility matter more than polish for systems work.",
        repo_or_doc_link: "https://notion.so/resume-optimizer-research",
        tags: ["AI", "Prompt Engineering", "Ethics"]
    }
];

/**
 * Get hackathons sorted by date (newest first)
 */
function getSortedHackathons() {
    return [...hackathons].sort((a, b) => new Date(b.date) - new Date(a.date));
}

/**
 * Get hackathons by tag
 */
function getHackathonsByTag(tag) {
    return hackathons.filter(h => h.tags.includes(tag));
}

/**
 * Format date for display
 */
function formatHackathonDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

// Export for use in HTML
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        hackathons,
        getSortedHackathons,
        getHackathonsByTag,
        formatHackathonDate
    };
}
