# Options Blocks Generator — Starter Kit (GitHub → Lovable)

This repo gives you a **ready-to-import starting point** to rebuild your Excel/VBA subject options generator as a web app.

## What you get
- **/data** – clean CSV templates (+ small sample data)
- **/src** – TypeScript logic stubs already mapped to your VBA modules
- **lovable_prompt.txt** – project brief to paste into Lovable's project setup

## Quick start (no deep coding required)

1) **Create a GitHub repo**
   - Go to https://github.com/new → name it `options-blocks-app`
   - Keep it **Public** (or Private if your school prefers)
   - Do **not** add any files

2) **Upload this starter kit**
   - Click **Add file → Upload files** and drag/drop the contents of this folder
   - Commit the changes

3) **Lovable setup**
   - Create a new Lovable project
   - Paste the content of `lovable_prompt.txt` as your project brief
   - Add a **Data → CSV source** for each file in `/data` (Students, Subjects, Choices, Teachers, Availability)
   - Add a **Compute / Code step** and paste the content of `/src/matching.ts` (copy-paste is fine)
   - Create buttons matching the README’s page-by-page checklist

4) **Test with the sample data**
   - Run **Build Matrix** → see the heatmap / subject list
   - Run **Generate Solution** → see block layout
   - Run **Improve** → watch KPIs improve

When you're comfortable, replace sample CSVs with your real data (Round 1 / Round 2).

---

## Mapping from your VBA to this starter
- **MatchingStuff.bas → src/matching.ts** (maximum bipartite matching & feasibility check)
- **Screen2.bas → src/matrix.ts** (build subject list, demand table, conflict matrix)
- **Screen1.bas → src/partition.ts** (split groups, teacher allocation) and **src/improve.ts** (steepest-descent)
- **Forms (InfPair / Preassign)** → in Lovable, make two simple forms to add positive/negative pair weights, and a text area for pre-assignments

---

## Pages to build in Lovable (copy this list)
1. **Home / Import**
   - Upload CSVs
   - Buttons: “Validate Data”, “Build Matrix”
2. **Influence / Pre-assign**
   - Form A: *Positive influence pairs* (pairs + weight ≥ 0)
   - Form B: *Negative influence pairs* (pairs + weight ≤ 0, default −1000)
   - Text area: *Pre-assignments* (pins)
3. **Generate Solution**
   - Button: “Generate Blocks & Allocate”
   - Show **Blocks A–E grid** + KPIs
4. **Improve Solution**
   - Button: “Improve” (run steepest-descent swaps)
   - Button: “Snapshot Scenario” (save)
5. **Export**
   - Buttons to download: Blocks.csv, StudentAllocations.csv, StaffingPlan.csv, DemandTable.csv, Rejections.csv

---

## Need help?
Ask me to *fill in* any of the `/src` files with the full code, or to turn this repo into a click-to-import Lovable template with prewired actions.
