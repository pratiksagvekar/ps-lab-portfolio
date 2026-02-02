# PS LAB — Living Engineering Lab

This is not a polished portfolio. PS LAB is a manually updated engineering lab that documents active builds, hackathon projects, and ongoing experiments. It exists to show real work in progress—thinking, trade-offs, and execution under constraints—rather than curated highlights.

## Why PS LAB Exists

Traditional portfolios show finished work. They present polished case studies, clean demos, and success stories. PS LAB does the opposite. It shows what's being built right now, what's being learned, and what's being iterated on.

This approach prioritizes transparency over presentation. It reflects how real engineering happens: incremental progress, messy exploration, and honest iteration. For recruiters, it demonstrates system thinking and execution discipline. For engineers, it shows the actual process.

## What You'll Find Here

### Active Builds

Ongoing projects that are being actively developed. These represent current focus areas and real-time problem-solving. Not everything here is finished. Some entries are prototypes, some are in active development, and some may never ship.

### Hackathons

Projects built under time constraints for specific events. These demonstrate rapid prototyping, constraint-based decision-making, and the ability to ship functional systems quickly. Hackathon entries include context about the problem, the solution approach, and the technical stack used.

### Why Unfinished Work Is Shown

Unfinished work reveals thinking. It shows how problems are approached, what trade-offs are considered, and how systems evolve. Hiding incomplete work creates a false narrative. Showing it demonstrates honest engineering practice.

## Manual Update Philosophy

All entries in PS LAB are added manually by the author. There is no automation, no GitHub activity sync, and no inflated metrics. Each entry is intentionally documented to reflect real work.

This manual approach ensures accuracy and intent. Every entry represents a deliberate decision to document and share progress. It maintains the integrity of the lab as a transparent engineering record.

## Project Structure

The lab is built on a simple, data-driven architecture:

- **`/data/labEntries.js`** — Single source of truth for all lab entries (active builds and hackathons)
- **`lab-renderer.js`** — Rendering logic for displaying entries, filtering, and managing local drafts
- **`lab.html`** — Main lab page structure

Entries are stored as JavaScript objects with a defined schema. The system supports localStorage for draft entries, allowing local experimentation before committing to the static data file.

## Status Labels

Each entry includes a status label that indicates its current state:

- **Active** — Currently being developed or maintained
- **Prototype** — Functional proof of concept, may not be production-ready
- **Draft** — Early-stage work, incomplete or experimental
- **Shortlisted** — Hackathon project that advanced to later rounds
- **Winner** — Hackathon project that won or placed
- **Shipped** — Completed and deployed
- **Paused** — Development temporarily halted
- **Completed** — Finished, no longer under active development

These labels provide context without requiring detailed explanations. They reflect the real state of work, not aspirational goals.

## Important Note

Not everything in this lab is finished. Some projects are abandoned experiments. Some are rough prototypes. Some are active works in progress. This is intentional.

The purpose of PS LAB is to document the engineering process, not to present a curated highlight reel. Messy or incomplete work is part of that process. It shows what was tried, what was learned, and what direction the work is heading.

## Author

**Pratik Sagvekar**

B.Tech in Computer Science and Engineering, specializing in Generative AI and systems engineering. Focus areas include real-world execution, constraint-based problem-solving, and building functional systems under time and resource limitations.

PS LAB reflects an engineering-first approach: manual curation, transparent documentation, and honest iteration over polished presentation.

---

This repository is a living document. It will continue to evolve as new projects are started, existing projects progress, and experiments are documented.
