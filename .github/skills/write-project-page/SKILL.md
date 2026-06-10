---
name: write-project-page
description: A collaborative, iterative workflow for writing highly engaging, scannable, and authentic project showcase pages. Use this skill when the user provides raw ideas, audio notes, or drafts for a new project case study, and wants to cooperatively design, draft, and publish it.
---

# Write Project Page (Collaborative Edition)

## Overview

This skill establishes a collaborative, iterative framework for co-creating project showcase pages with the user. The goal is to produce content that:
1. **Reads quickly** (30-second scannability).
2. **Communicates value instantly** (clear KPIs and outcomes).
3. **Sounds authentic and personal** (avoiding dry, "bogus corporate" text, sounding close to the heart).
4. **Is visually engaging** (creative assets, custom callouts, clean typography).

---

## The Collaborative Workflow

```mermaid
graph TD
    A[Phase 1: Ingest Raw Input] --> B[Phase 2: Targeted Clarification Q&A]
    B --> C[Phase 3: High-Over Structural Outline]
    C --> D[Phase 4: Iterative Drafting & Creative Asset Suggestions]
    D --> E[Phase 5: Quality Checkpoints Validation]
    E --> F[Publishing: Create MDX & JSON Registry]
```

---

## Mandatory Narrative Pillars & Styling Modes

Every project page must contain three mandatory core sections, but their content should be adapted based on whether the article is **Technical** or **Strategic/Management-style**:

| Pillar | Mode: Technical 🛠️ | Mode: Strategic / Management 📈 |
| :--- | :--- | :--- |
| **## The Challenge** | Explains system bottlenecks, API limitations, data pipeline hazards, complex bugs, or technical debt. | Explains organizational silos, redundant engineering effort, misfunding, cultural friction, or compliance/security issues. |
| **## The Solution** | Details system architecture, API pipelines (e.g., Few-Shot prompting details), data schemas, and the technology stack. | Details team topology (roles/skills), agile frameworks, corporate validation loops (validated learning), and pipeline builders (like "coffee chats"). |
| **## Results** | Highlights system speedups, API accuracy, reduction in tech overhead, and developer adoption. | Highlights team scaling, business case approval rates, corporate buy-in, pilot projects, and organizational impact. |

*Note: While these three pillars are mandatory, you have the creative freedom to add custom sections (e.g., `## The Solution: <Custom Title>`) to tell a better story.*

---

## Step-by-Step Collaborative Process

### Phase 1: Ingest Raw Input
Start when the user provides raw materials (transcribed audio notes, rough markdown drafts, or ideas). Do not write the final MDX syntax yet; simply read the input and determine which **Styling Mode** (Technical vs. Strategic) fits best.

### Phase 2: Targeted Clarification (Q&A)
Before drafting, conduct a brief Q&A session (2-3 questions max) to align on:
1. **Target Audience**: (e.g., recruiters, clients, engineering peers).
2. **Styling Mode**: Technical, Strategic/Management, or a blend.
3. **Core Outcomes & KPIs**: Concrete numbers or achievements to highlight.
4. **Stakeholder Context**: Who are the people involved, and what were their immediate pain points?

### Phase 3: High-Over Structural Outline
Create an outline using bullet points based on the assets in the skill's directory:
- Reference the **MDX boilerplate template** at `.github/skills/write-project-page/assets/template.mdx`.
- Reference the **JSON registry template** at `.github/skills/write-project-page/assets/template.json`.
- Layout the planned headers, structural narrative beats, and the proposed styling mode for user approval.

### Phase 4: Iterative Drafting & Creative Suggestions
Co-author the document block-by-block. Proactively offer **Creative Input**:
- **Suggest Visuals/Processes**: Propose specific diagrams, charts, or illustrations to show workflows.
- **Asset Creation**: Propose prompt ideas or details so the user (or the AI) can generate the assets.
- **Component Recommendations**: Actively suggest custom MDX components (like `<Callout>`, `<Lead>`, or custom interactive UI elements) to make the text pop.

### Phase 5: Publishing Checkpoints
Before publishing the files to the codebase, validate the draft against these quality criteria:

* [ ] **Authentic & Close to Heart**: The text must feel personal and human. Let the user's passion and voice shine through.
* [ ] **30-Second Scannability**: A viewer must be able to grasp the challenge, approach, solution, and results within 30 seconds by reading only the `<Lead>`, bolded words, and highlighted highlights.
* [ ] **High-Over & Standard Format**: The post must maintain the standard layout headers (`## The Challenge`, `## The Solution`, `## Results`).
* [ ] **Visual Hierarchy**: Spacing, callouts, and images must break up long blocks of text beautifully.

---

## ✍️ Editorial & Writing Rules (Lessons Learned)

Follow these strict writing rules to match the user's preferred editorial style:

1. **The "Poetic Brevity" Rule**: Cut out any wordy explanations or fluff. If a sentence can be written in 5 words, do not make it 15. Make bullet descriptions short, punchy, and poetic (e.g., *"Translating problems to ones and zeros"* instead of *"Responsible for managing developer roadmaps and backlogs"*).
2. **Grounded Authenticity (No Corporate "Ass-Kissing")**: Avoid high-level corporate jargon, sycophancy, or overly polite enterprise buzzwords. Speak directly and modestly about team culture, human connections, faster communication, and cultural understanding.
3. **Strict Anonymity & Protection**: Frame challenges as systemic or structural inefficiencies (e.g., the nature of project-based organizations) rather than blaming individual colleagues. Never name specific people directly to protect colleagues if experimental tools pivot or change.
4. **Positive Organizational Motivation**: Highlight key supportive divisions (e.g., **Asset Management & Technical Advisory, Netherlands**) in a positive, forward-thinking light to motivate management and show alignment with business objectives.
5. **Concrete Tooling Names**: Never use generic tech placeholders. Specify the exact tools in use (e.g., `ArcadisGPT`, `Azure DevOps`) to ground the solution in technical reality.
6. **Agile Pivot Integration**: When outlining pilots or experiments, always address when a pivot was required (e.g., moving from an over-engineered custom pipeline to a lightweight assistant). Highlight the validated learning that resulted.

---

## Technical Publishing Specs

Once checkpoints are verified, write the files to the WSL repository:
1. **MDX Content File**: Save to `frontend/src/content/projects/<slug>.mdx`.
2. **Metadata Entry**: Add to `frontend/src/data/projects.json`.
3. **Verify Build**: Run `wsl npm run dev` inside `frontend` and verify the page compiles without errors.

---

## Standard MDX Components

### 1. `<Lead>`
Renders prominent lead-in text. Use **bold** text to emphasize key performance metrics.
```mdx
<Lead>
  Reduce time from inspection to report by **50%** while increasing inspector safety.
</Lead>
```

### 2. `<ProjectImage>`
Renders responsive project showcase images with a caption.
```mdx
<ProjectImage
  src="/images/projects/my-slug-approach.webp"
  alt="Diagram of the data pipeline."
  caption="We prioritized frequent deliveries to validate the solution with specialists."
/>
```

### 3. `<Callout>`
Displays key takeaways or highlights with a clean border/background.
```mdx
<Callout title="Philosophy">
  Good defaults beat perfect flexibility. Ship something simple, then iterate.
</Callout>
```

#### 4. `<CallToAction>`
Creates a consistent, premium call-to-action button or box at the end of the post.
```mdx
<CallToAction>
  Looking to solve complex workflow problems with low-risk, high-value technical solutions? Let's talk.
</CallToAction>
```
