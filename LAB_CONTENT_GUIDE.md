# Quick Start: Adding Lab Content

## 📝 How to Add a New Lab Item (3 Minutes)

### Step 1: Open the Data File
```
/data/lab.js
```

### Step 2: Copy This Template

```javascript
{
  id: "unique-project-id",
  title: "Your Project Title",
  type: "active",  // or "hackathon" or "experiment"
  context: "Why you started this project",
  problem: "What problem it solves",
  whatIBuilt: [
    "Feature or component 1",
    "Feature or component 2",
    "Feature or component 3"
  ],
  keyDecisions: [
    "Important decision 1 and why",
    "Important decision 2 and why"
  ],
  learnings: [
    "What you learned 1",
    "What you learned 2"
  ],
  status: "active",  // or "paused" or "shipped"
  links: {
    github: "https://github.com/...",  // optional
    demo: "https://..."  // optional
  }
}
```

### Step 3: Add to `labData` Array

Paste your new object inside the `labData` array in `data/lab.js`

### Step 4: Save

That's it! Your new item will appear in the Lab automatically.

---

## 🎯 Field Guide

### `type` Options
- **`active`** — Current builds, ongoing work
- **`hackathon`** — Time-boxed attempts, competitions
- **`experiment`** — Small explorations, UI tests, workflow trials

### `status` Options
- **`active`** — Currently working on it (green badge)
- **`paused`** — On hold (orange badge)
- **`shipped`** — Completed (purple badge)

### `links` (Optional)
- Leave as `null` if no links
- Add `github` for repo link
- Add `demo` for live demo link

---

## ✅ Examples

### Active Build Example
```javascript
{
  id: "ai-validation-system",
  title: "AI Output Validation System",
  type: "active",
  context: "AI tools often hallucinate or fabricate data",
  problem: "Need automated validation for AI-generated content",
  whatIBuilt: [
    "Rule-based validation engine",
    "Pattern matching for common hallucinations",
    "Confidence scoring system"
  ],
  keyDecisions: [
    "Start with rules before ML — simpler and more reliable",
    "Focus on resume use case first — concrete and testable"
  ],
  learnings: [
    "Validation is harder than generation",
    "Explicit constraints prevent subtle errors"
  ],
  status: "active",
  links: {
    github: "https://github.com/yourusername/ai-validation"
  }
}
```

### Hackathon Example
```javascript
{
  id: "weekend-app-sprint",
  title: "Weekend App Sprint",
  type: "hackathon",
  context: "Wanted to test rapid prototyping with AI assistance",
  problem: "Can I ship a functional app in 48 hours?",
  whatIBuilt: [
    "Full-stack web app",
    "User authentication",
    "Database integration"
  ],
  keyDecisions: [
    "Use AI for boilerplate, not architecture",
    "Cut features aggressively to hit deadline"
  ],
  learnings: [
    "AI speeds up iteration but can't replace judgment",
    "Scope management is critical in time-boxed work"
  ],
  status: "shipped",
  links: {
    demo: "https://myapp.com"
  }
}
```

### Experiment Example
```javascript
{
  id: "scroll-animation-test",
  title: "Scroll Animation Optimization",
  type: "experiment",
  context: "Portfolio animations felt laggy",
  problem: "Sections appeared too late after entering viewport",
  whatIBuilt: [
    "IntersectionObserver with negative rootMargin",
    "Removed stagger delays",
    "Reduced animation duration to 350ms"
  ],
  keyDecisions: [
    "Trigger before viewport entry, not after",
    "Remove stagger — it felt like lag"
  ],
  learnings: [
    "Negative rootMargin is powerful",
    "Stagger isn't always better"
  ],
  status: "shipped",
  links: null
}
```

---

## 🚫 Common Mistakes

### ❌ Don't Leave Fields Empty
```javascript
context: "",  // BAD
```

### ✅ Write Clear, Specific Text
```javascript
context: "Portfolio needed to show ongoing work, not just finished projects"  // GOOD
```

### ❌ Don't Use Generic Descriptions
```javascript
whatIBuilt: ["Built the app"]  // BAD
```

### ✅ Be Specific
```javascript
whatIBuilt: [
  "User authentication with JWT",
  "Real-time chat with WebSockets",
  "Responsive UI with Tailwind"
]  // GOOD
```

---

## 📍 Where Items Appear

- **Type: `active`** → Shows under "🧪 Active Builds" filter
- **Type: `hackathon`** → Shows under "⚡ Hackathons" filter
- **Type: `experiment`** → Shows under "🔬 Experiments" filter
- **All types** → Show under "All" filter

---

## 🎨 Status Badge Colors

- **`active`** → Green (#10b981)
- **`paused`** → Orange (#f59e0b)
- **`shipped`** → Purple (#9d8fb8)

---

## ⏱️ Time Estimate

- **New entry:** 3-5 minutes
- **Update status:** 10 seconds
- **Add links:** 30 seconds

---

## 🔄 Workflow

1. Work on project
2. Add entry to `data/lab.js` with `status: "active"`
3. Update `whatIBuilt` and `learnings` as you progress
4. When done, change `status: "shipped"`
5. Entry automatically moves to "Shipped" badge

---

## 💡 Pro Tips

1. **Write as you build** — Don't wait until the end
2. **Be honest about failures** — They're valuable learning
3. **Keep it concise** — 2-3 bullets per section is enough
4. **Update status regularly** — Shows momentum
5. **Link to proof** — GitHub repos, demos, or docs

---

## 📂 File Location

```
/Users/pratiksagvekar/Desktop/self study/self projects/LD portfolio/data/lab.js
```

Open this file, add your entry, save. Done.
