/**
 * PS LAB - Unified Lab Data
 * Single source for Active Builds and Hackathons
 * 
 * Schema (MANDATORY - No Deviation):
 * {
 *   id: string
 *   title: string
 *   type: 'active' | 'hackathon'
 *   context: string
 *   problem: string
 *   whatIBuilt: string[]
 *   keyDecisions: string[]
 *   learnings: string[]
 *   status: 'active' | 'paused' | 'shipped'
 *   links?: { github?: string, demo?: string }
 * }
 */

const labData = [
    // ACTIVE BUILDS
    {
        id: "ps-lab-v2",
        title: "PS LAB v2 — Living Lab System",
        type: "active",
        context: "Personal portfolio needed to show ongoing work transparently, not just finished projects",
        problem: "Static portfolios don't show learning process or momentum. Recruiters can't distinguish between shipped work and active exploration.",
        whatIBuilt: [
            "Data-driven architecture with local JS files",
            "Separate Portfolio (finished) and Lab (ongoing) pages",
            "Auto-rendering system that populates UI from data",
            "Status-based filtering (Active, Paused, Shipped)"
        ],
        keyDecisions: [
            "No CMS or database — manual data files for full control",
            "Vanilla JS instead of framework — keep it simple",
            "Progressive complexity revelation — portfolio first, lab second"
        ],
        learnings: [
            "Data-driven architecture doesn't require frameworks",
            "Clear separation of concerns improves recruiter experience",
            "Manual updates are fine if the system is well-structured"
        ],
        status: "active",
        links: {
            github: "https://github.com/yourusername/ps-lab-v2"
        }
    },

    // HACKATHONS
    {
        id: "safer-strays",
        title: "🐾 Safer Strays",
        type: "hackathon",
        context: "Code 4 Compassion hackathon (2025) — addressing stray animal emergency response gaps",
        problem: "Stray animal emergencies are often reported informally, with no structured data, delayed response, and poor coordination between rescuers.",
        whatIBuilt: [
            "User reporting flow for stray animal sightings",
            "Structured data capture (location, condition, urgency)",
            "Early exploration of AI-assisted extraction of incident details",
            "Designed for real-world rescue coordination, not just demos"
        ],
        keyDecisions: [
            "Focus on structured data capture over flashy UI",
            "Design for real rescue workflows, not hackathon judges",
            "Explore AI assistance for extracting incident details from user reports"
        ],
        learnings: [
            "System-first thinking matters even under time pressure",
            "Real civic problems require different design thinking than tech demos",
            "AI can assist with data extraction in emergency reporting contexts"
        ],
        status: "shipped",
        links: {
            github: "https://github.com/yourusername/Safer-Strays"
        }
    },
    {
        id: "help-with-tax-buddy",
        title: "💼 Help With Tax Buddy",
        type: "hackathon",
        context: "College/External hackathon (2025) — making tax information accessible for beginners",
        problem: "Tax-related information is often confusing for beginners, especially students and first-time earners.",
        whatIBuilt: [
            "Simple, beginner-friendly web interface for tax guidance",
            "Clear UI flows focused on accessibility and clarity",
            "Built end-to-end within hackathon time constraints"
        ],
        keyDecisions: [
            "Prioritize clarity over feature completeness",
            "Design for absolute beginners, not tax experts",
            "Ship a working product within hackathon deadline"
        ],
        learnings: [
            "Demonstrates ability to ship under pressure",
            "Shows early product thinking, not just coding",
            "Important foundation-stage hackathon experience"
        ],
        status: "shipped",
        links: {
            github: "https://github.com/yourusername/helpwithtaxbuddy"
        }
    }
];

/**
 * Filter by type
 */
function getLabItemsByType(type) {
    return labData.filter(item => item.type === type);
}

/**
 * Get active builds only
 */
function getActiveBuilds() {
    return labData.filter(item => item.type === 'active');
}

/**
 * Get hackathons only
 */
function getHackathons() {
    return labData.filter(item => item.type === 'hackathon');
}

/**
 * Get all lab items sorted by status priority
 */
function getSortedLabItems() {
    const statusPriority = {
        "active": 1,
        "paused": 2,
        "shipped": 3
    };

    return [...labData].sort((a, b) => {
        return statusPriority[a.status] - statusPriority[b.status];
    });
}

// Export for use in HTML
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        labData,
        getLabItemsByType,
        getActiveBuilds,
        getHackathons,
        getSortedLabItems
    };
}
