# ⚓ PortNexus — Automated Container Terminal

🌐 **Live website: [portnexus-reio.vercel.app](https://portnexus-reio.vercel.app/)**

PortNexus is a simulated smart container port where every daily operation becomes an algorithm problem. Ships have to be scheduled, cargo has to be loaded for maximum value, cranes have to move container stacks safely, and the port's own software has to be audited for slow or broken code.

For each problem I implemented at least two different algorithms in C++, measured them (comparisons, operations and running time), analyzed their time complexity mathematically, and picked the best approach. The project also includes an animated, bilingual (English / Arabic) website that explains every problem in plain language and shows the code and real program output.

## What's inside

The port is organized into four areas, with 15 problems in total.

### 📋 Customs & vessel tracking: sorting and searching
| Problem | What it solves | Algorithms compared |
| --- | --- | --- |
| Berth scheduling | Order waiting ships by penalty ÷ tonnage | Insertion, selection, merge, quick sort (median-of-three), adaptive hybrid |
| Duplicate records | Find a container code that appears twice | Brute force vs. sort-then-scan |
| Hazardous cargo lookup | Answer many "is this container dangerous?" queries | Linear search vs. iterative and recursive binary search |
| Gate check-in merge | Insert a batch of new trucks into a sorted ledger | Re-sort vs. two-pointer merge vs. binary insertion |

### 🚢 Vessel stowage: greedy and knapsack
| Problem | What it solves | Algorithms compared |
| --- | --- | --- |
| Bulk tanker loading | Load divisible cargo (grain, oil) for maximum value | Three greedy rules (fractional knapsack) |
| Hybrid loading | Mix closed containers with divisible bulk cargo | Subset enumeration + naive fill vs. prefix sums + binary search |
| Indivisible containers | How often does greedy fail when cargo can't be split? | Ratio greedy vs. exhaustive search over 500 random cases |
| Two-barge dispatch | Split containers between two barges | Sequential greedy vs. exhaustive 3ⁿ assignment vs. fractional bound |

### 🏗️ Cranes & yard: recursion, divide and conquer, dynamic programming
| Problem | What it solves | Algorithms compared |
| --- | --- | --- |
| Stack re-marshaling | Move a container stack A → C without putting heavy on light | Recursive transfer, M(n) = 2ⁿ − 1 |
| Cable wear | Total wear cost of all crane moves | Recursive count vs. closed-form formula |
| AGV routes | Count the routes of a robot vehicle moving 1 or 2 blocks | Naive recursion vs. O(n) dynamic programming |
| Axle-load extremes | Find the lightest and heaviest sensor reading | Two scans vs. divide and conquer |

### 🖥️ Software audit: complexity analysis
| Problem | What it solves |
| --- | --- |
| Growth analysis | Tight Θ bounds and recurrences for nine code fragments (F1–F9) |
| Defect audit | Find fragments that never stop or overflow, and fix them |
| Optimization | Rewrite the two slowest fragments: Θ(2ⁿ) → Θ(1) and Θ(φⁿ) → Θ(n) |

## Highlights

- Merge sort needs **8,725** comparisons on 1,000 random ships; selection sort needs **499,500**.
- Binary search finds a container among **1,000,000** IDs in **20** comparisons.
- Ratio-greedy finds the true optimum in only **61.4%** of 500 random 0/1 loading cases.
- Moving a 20-container stack takes **1,048,575** crane moves, about **546 days**.
- Dynamic programming counts AGV routes for n = 40 **millions of times faster** than naive recursion.

📄 **Technical report (PDF): [report/PortNexus_Technical_Report.pdf](report/PortNexus_Technical_Report.pdf)**

Detailed analysis: [Customs](Case_1/analysis.md) · [Stowage](Case_2/analysis.md) · [Cranes](Case_3/analysis.md) · [Complexity](Case_4/Task_1/analysis.md) · [Defects](Case_4/Task_2/defect-report.md) · [Optimization](Case_4/Task_3/optimization.md)

## Project structure

```
Case_1/   Customs & vessel tracking      (Task_1 … Task_4: main.cpp each, + analysis.md)
Case_2/   Vessel stowage                 (Task_1 … Task_4: main.cpp each, + analysis.md)
Case_3/   Cranes & yard                  (Task_1 … Task_4: main.cpp each, + analysis.md)
Case_4/   Software audit                 (Task_1 analysis, Task_2 defect report + code, Task_3 optimization + code)
harness/  Shared test harness: harness.hpp (operation counters, timers, checks),
          run_all.py (build + run everything), make_plots.py (draw the figures)
outputs/  Real output of every program
plots/    Empirical plots generated from outputs/
report/   Technical report (PDF) and its source page
index.html, styles.css, app.js, data.js, art.js, assets/   The website
```

## Build and run

Requirements: a C++17 compiler (g++ 9 or newer) and Python 3 with matplotlib (only for the plots).

Build and run all 14 programs, save their output to `outputs/` and run every correctness check:

```bash
python harness/run_all.py
```

Run only some tasks:

```bash
python harness/run_all.py 1.3 3.3
```

Redraw the plots from the saved outputs:

```bash
python harness/make_plots.py
```

Or build a single task by hand:

```bash
g++ -O2 -std=c++17 -o task "Case_1/Task_1/main.cpp"
./task
```

### The shared harness

Every program includes `harness/harness.hpp`, which provides:

- `harness::OpCounter`: counted comparisons (`less`, `compare`), moves/shifts, calls and generic work
- `harness::Timer`, `timeMs`, `medianMs`: wall-clock timing with a median over repeated runs
- `harness::check` / `harness::summary`: correctness assertions; a program exits with a non-zero code if any check fails

## Live website

🌐 **[portnexus-reio.vercel.app](https://portnexus-reio.vercel.app/)**

## Built with

C++17 · HTML · CSS · JavaScript · SVG animation · Vercel
