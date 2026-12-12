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

Detailed analysis: [Customs](Case%201/analysis.md) · [Stowage](Case%202/analysis.md) · [Cranes](Case%203/analysis.md) · [Complexity](Case%204/Task%201/analysis.md) · [Defects](Case%204/Task%202/defect-report.md) · [Optimization](Case%204/Task%203/optimization.md)

## Project structure

```
Case 1/   Customs & vessel tracking      (4 programs + analysis)
Case 2/   Vessel stowage                 (4 programs + analysis)
Case 3/   Cranes & yard                  (4 programs + analysis)
Case 4/   Software audit                 (analysis, defect report, 2 programs)
outputs/  Real output of every program
index.html, styles.css, app.js, data.js, art.js, assets/   The website
```

## Run the code

Every task is a standalone C++17 program:

```bash
g++ -O2 -std=c++17 -o main "Case 1/Task 1/main.cpp"
./main
```

## Live website

🌐 **[portnexus-reio.vercel.app](https://portnexus-reio.vercel.app/)**

## Built with

C++17 · HTML · CSS · JavaScript · SVG animation · Vercel
