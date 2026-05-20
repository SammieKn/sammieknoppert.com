---
name: generate-project-image
description: A collaborative, structured workflow for designing project thumbnails. It analyzes project MDX files, drafts a specific column-swap plan based on the standard template (example-project-image.png), and compiles a clean, copy-pasteable instruction prompt for the user to paste into their image generation tool (Nano Banana). The AI does not generate the image itself.
---

# Generate Project Image (Template-Based Edition)

## Overview

This skill establishes a collaborative, systematic workflow to design project thumbnails by **describing exact visual swaps on top of a standard reference image** (`frontend/public/images/projects/example-project-image.png`). 

The skill enables the AI to:
1. **Analyze project context** from MDX files or raw drafts to extract core outcomes and concepts.
2. **Formulate a specific modification plan** across the three columns of the template image:
   * **Left Column**: Replace the old bullet headers with new project-specific KPIs (4-6 words each).
   * **Middle Column**: Describe how to modify the 3D avatar's pose, interaction, or outfit to suit the project context while retaining the character's core identity.
   * **Right Column**: Describe how to replace the old illustration with a brand-aligned, neon-accented flowchart or process diagram.
3. **Compile and return the instruction-based prompt** inside a copy-pasteable markdown code block for the user. **The AI must not generate the image itself.**

---

## The Collaborative Workflow

```mermaid
graph TD
    A[Phase 1: Ingest Project Context] --> B[Phase 2: Propose the Column Modifications]
    B --> C[Phase 3: Gather User Feedback & Iterate]
    C --> D[Phase 4: Compile & Output the Image-to-Image Prompt]
```

---

## Column Modification Specifications

The template image (`example-project-image.png`) features a strict three-column layout. The generated prompt must describe exactly how to alter each column:

| Column | original Element | Modification & Instruction Guidelines |
| :--- | :--- | :--- |
| **Left Column** | **Text Bullets Container** | Propose 3-4 new bullet points (4-6 words each) representing the key project outcomes, KPIs, or tech stacks to replace the template's left text. |
| **Middle Column** | **3D Avatar Character** | Keep the exact facial features, skin tone, hair, and friendly style of the avatar in the template. Modify only the pose, action, and active props (e.g., holding a coffee mug, looking at a blueprint) to fit the project. |
| **Right Column** | **Illustration Container** | Replace the template's right-hand graphic entirely with a new technical concept, flowchart, or diagram. The description must specify the visual elements, drawing style, and neon teal, royal blue, and apricot orange accents. |

---

## Step-by-Step Collaborative Process

### Phase 1: Ingest Project Context
Start when the user requests a project thumbnail and points to the project's MDX file or details.
* Read the source file to understand the key accomplishments, agile workflows, pivots, and tools.

### Phase 2: Propose the Column Modifications
Present a clean, structured outline of the proposed edits to the user:
1. **Left Column (Text)**: 3-4 bullet points (4-6 words each) containing key metrics and values.
2. **Middle Column (Avatar)**: The new pose or action for the character (e.g., holding coffee, pointing to a diagram).
3. **Right Column (Illustration)**: A new custom technical illustration tailored to the project (e.g., a process funnel, digital twin, or system architecture).

### Phase 3: Gather User Feedback & Iterate
* Present the concept clearly in standard markdown tables or lists.
* Ask the user if they would like to adjust the bullet text, avatar actions, or visual diagrams.
* Update the plan based on any feedback.

### Phase 4: Compile & Output the Image-to-Image Prompt
Once approved, load the template from `assets/prompt-template.txt`. 
* Replace the placeholder variables (`[INSERT BULLET POINTS HERE]`, `[INSERT AVATAR ACTION HERE]`, and `[INSERT VISUAL CONCEPT HERE]`) with your finalized definitions.
* Output the completed prompt inside a markdown code block (` ``` `) labeled **"Copy-Pasteable Prompt for Nano Banana"** so the user can easily copy and paste it into their image generation tool along with the `example-project-image.png` template.
* **CRITICAL: The AI does not invoke any image generation tools or create the image file itself. It only provides the final compiled prompt text.**
