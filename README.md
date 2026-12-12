# ⚓ PortNexus Automated Container Terminal

**Algorithm Design Project · CS 201 · Fall 2026–2027**

[Open the live PortNexus website](https://portnexus-nu.vercel.app/)

The project applies algorithm design paradigms (sorting, searching, greedy, divide and conquer, recursion and dynamic programming) to a simulated container terminal: gantry cranes, vessel loading, customs manifests and AGV routing.

## Analysis and experiments

- [Case 1 — Customs manifest and tracking](Case%201/analysis.md)
- [Case 2 — Vessel stowage and allocation](Case%202/analysis.md)
- [Case 3 — Gantry crane and yard combinatorics](Case%203/analysis.md)
- Case 4 — [Complexity](Case%204/Task%201/analysis.md), [defects](Case%204/Task%202/defect-report.md), and [optimization](Case%204/Task%203/optimization.md)

The included 100-ton hand trace yields 250 (mixed greedy), 280 (hybrid exact), and 292 (fractional upper bound).

## Structure

```
Case 1/   Customs Manifest & Vessel Tracking Pipeline   (Tasks 1–4)
Case 2/   Vessel Stowage & Bulk Cargo Allocation        (Tasks 1–4)
Case 3/   Gantry Crane & Yard Combinatorics             (Tasks 1–4)
Case 4/   TOS Code Audit                                (Tasks 1–3)
outputs/  Program output of every task
index.html, styles.css, app.js, data.js, art.js, assets/   Project website
```

## Build and run

Each task with a `main.cpp` is a separate C++17 console program. Use an optimized build when measuring execution times:

```bash
g++ -O2 -std=c++17 -o main "Case 1/Task 1/main.cpp"
./main
```

## Website

The site is static HTML/CSS/JS at the repository root and is deployed on Vercel with no build step. To preview it locally, serve the folder with any static server:

```bash
python -m http.server 8000
```

then open http://localhost:8000.

## Team

Supervised by Dr. Yasser Elawady.

Team members: Hoda Abdelnaser, Reham Mansour, Marwa Waheed, Aya Hussain, Youmna Abdelmenam, Youmna Waleed.
