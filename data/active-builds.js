/**
 * Active Builds Data Source
 * Living roadmap of current learning and building
 * 
 * Status values: "Learning" | "Building" | "Shipped" | "Paused"
 */

const activeBuilds = [
    {
        id: "ai-resume-optimizer",
        title: "AI Resume & LinkedIn Optimizer",
        status: "Shipped",
        current_focus: "Graduated to production use",
        next_step: "Gather user feedback and iterate",
        last_updated: "2026-01-15",
        proof_link: "https://github.com/yourusername/ai-resume-optimizer",
        tags: ["AI", "Prompt Engineering", "Validation"],
        description: "Prompt-based system for resume optimization with ethical constraints and validation rules"
    },
    {
        id: "ps-lab-v2",
        title: "PS LAB v2 — Living Lab System",
        status: "Building",
        current_focus: "Implementing data-driven architecture for Active Builds, Hackathons, and Shipped sections",
        next_step: "Complete roadmap UI and auto-population logic",
        last_updated: "2026-01-31",
        proof_link: "https://github.com/yourusername/ps-lab-v2",
        tags: ["Frontend", "Systems", "Portfolio"],
        description: "Transforming portfolio into living engineering lab with transparent progress tracking"
    },
    {
        id: "prompt-validation-framework",
        title: "Prompt Validation Framework",
        status: "Learning",
        current_focus: "Researching output validation patterns and hallucination detection",
        next_step: "Build proof-of-concept validator for structured outputs",
        last_updated: "2026-01-28",
        proof_link: "https://notion.so/your-research-doc",
        tags: ["AI", "Validation", "Research"],
        description: "Framework for validating AI outputs against defined constraints and rules"
    },
    {
        id: "frontend-component-library",
        title: "Reusable Component Library",
        status: "Paused",
        current_focus: "On hold while focusing on PS LAB v2",
        next_step: "Resume after completing living lab system",
        last_updated: "2026-01-20",
        proof_link: null,
        tags: ["Frontend", "React", "Design System"],
        description: "Personal component library for rapid prototyping with consistent design"
    }
];

/**
 * Get builds by status
 */
function getBuildsByStatus(status) {
    return activeBuilds.filter(build => build.status === status);
}

/**
 * Get shipped builds (for auto-populating Shipped section)
 */
function getShippedBuilds() {
    return getBuildsByStatus("Shipped");
}

/**
 * Get active builds (Learning or Building)
 */
function getActiveBuilds() {
    return activeBuilds.filter(build =>
        build.status === "Learning" || build.status === "Building"
    );
}

/**
 * Sort builds by priority: Building > Learning > Paused > Shipped
 * Within same status, sort by last_updated (newest first)
 */
function getSortedBuilds() {
    const statusPriority = {
        "Building": 1,
        "Learning": 2,
        "Paused": 3,
        "Shipped": 4
    };

    return [...activeBuilds].sort((a, b) => {
        // First sort by status priority
        const statusDiff = statusPriority[a.status] - statusPriority[b.status];
        if (statusDiff !== 0) return statusDiff;

        // Then sort by date (newest first)
        return new Date(b.last_updated) - new Date(a.last_updated);
    });
}

/**
 * Format date for display
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;

    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// Export for use in HTML
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        activeBuilds,
        getBuildsByStatus,
        getShippedBuilds,
        getActiveBuilds,
        getSortedBuilds,
        formatDate
    };
}
