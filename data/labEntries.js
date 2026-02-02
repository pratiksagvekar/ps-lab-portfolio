/**
 * PS LAB - Lab Entries Data
 * Single source of truth for Active Builds and Hackathons
 * 
 * MANUAL UPDATES ONLY
 * To add a new entry, copy the template and paste at the top of the array
 * 
 * Schema:
 * {
 *   id: string (unique, lowercase-with-dashes)
 *   type: "active" | "hackathon"
 *   title: string
 *   year: number
 *   status: string (e.g., "Active", "Shipped", "Prototype")
 *   context: string (1-2 line description)
 *   highlights: string[] (3-4 key points)
 *   repo: string | null (GitHub repo URL)
 *   link: string | null (demo/live link)
 * }
 */

const labEntries = [
    {
        id: "ps-lab-v2",
        type: "active",
        title: "PS LAB v2 — Living Lab System",
        year: 2026,
        status: "Active",
        context: "Personal portfolio system to show ongoing work transparently, not just finished projects.",
        highlights: [
            "Data-driven architecture with local JS files",
            "Separate Portfolio (finished) and Lab (ongoing) pages",
            "Manual updates for full control",
            "Progressive complexity revelation"
        ],
        repo: "https://github.com/yourusername/ps-lab-v2",
        link: null
    },
    {
        id: "safer-strays",
        type: "hackathon",
        title: "🐾 Safer Strays",
        year: 2025,
        status: "Prototype",
        context: "Code 4 Compassion hackathon — addressing stray animal emergency response gaps with structured data capture.",
        highlights: [
            "User reporting flow for stray animal sightings",
            "Structured data capture (location, condition, urgency)",
            "AI-assisted extraction of incident details",
            "Designed for real rescue coordination"
        ],
        repo: "https://github.com/yourusername/Safer-Strays",
        link: null
    },
    {
        id: "help-with-tax-buddy",
        type: "hackathon",
        title: "💼 Help With Tax Buddy",
        year: 2025,
        status: "Completed",
        context: "College hackathon — making tax information accessible for beginners, especially students and first-time earners.",
        highlights: [
            "Simple, beginner-friendly web interface",
            "Clear UI flows focused on accessibility",
            "Built end-to-end within hackathon constraints",
            "Shows ability to ship under pressure"
        ],
        repo: "https://github.com/yourusername/helpwithtaxbuddy",
        link: null
    }
];

// Template for new entries (copy this when adding)
const ENTRY_TEMPLATE = {
    id: "unique-id",
    type: "active", // or "hackathon"
    title: "",
    year: 2026,
    status: "",
    context: "",
    highlights: [],
    repo: null,
    link: null
};
