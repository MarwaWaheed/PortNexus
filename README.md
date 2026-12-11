# ⚓ PortNexus Automated Container Terminal

**Algorithm Design Project · CS 201 · Fall 2026–2027**

The project applies algorithm design paradigms (sorting, searching, greedy, divide and conquer, recursion and dynamic programming) to a simulated container terminal: gantry cranes, vessel loading, customs manifests and AGV routing.

## Structure

```
Case 1/   Customs Manifest & Vessel Tracking Pipeline   (Tasks 1–4)
Case 2/   Vessel Stowage & Bulk Cargo Allocation        (Tasks 1–4)
Case 3/   Gantry Crane & Yard Combinatorics             (Tasks 1–4)
Case 4/   TOS Code Audit (analysis in the report)
outputs/  Program output of every task
index.html, styles.css, app.js, data.js, assets/   Project website
```

## Build and run

Each task is a single C++17 file:

```bash
g++ -O2 -std=c++17 -o main "Case 1/Task 1/main.cpp"
./main
```

## Website

The site is static HTML/CSS/JS and is deployed on Vercel with no build step. To run it locally, serve the folder with any static server, for example:

```bash
python -m http.server 8000
```

then open http://localhost:8000.

## Team

Supervised by Dr. Yasser Elawady.

Team members: Hoda Abdelnaser, Reham Mansour, Marwa Waheed, Aya Hussain, Youmna Abdelmenam, Youmna Waleed.
