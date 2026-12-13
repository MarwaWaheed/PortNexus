# Case 3 — Gantry crane and yard combinatorics

## 3.1 — Stack re-marshaling

For n=0 return. Otherwise move the n−1 lighter containers to the auxiliary stack, move the heaviest to the destination, and move the lighter stack from auxiliary to destination. Two transfers of n−1 are necessary around the heaviest container's move, giving M(0)=0 and M(n)=2M(n−1)+1. After j expansions M(n)=2ʲM(n−j)+2ʲ−1. Taking j=n yields M(n)=2ⁿ−1. The Master Theorem requires a fixed reduction factor n/b, whereas the argument here is n−1.

| n | Moves | Seconds per move | Total scheduled time |
| ---: | ---: | ---: | --- |
| 5 | 31 | 45 | 23 min 15 s |
| 10 | 1,023 | 45 | 12 h 47 min 15 s |
| 20 | 1,048,575 | 45 | 546 days 3 h 11 min 15 s |

With an assumed one-hour movement budget, the simulation cutoff is six tiers. Six requires 47 min 15 s and seven requires 1 h 35 min 15 s. Physical stacking limits come from the approved site-specific plan, including ground, container loading and wind. [Irish Health and Safety Authority guidance](https://www.hsa.ie/eng/Your_Industry/Docks/Hazards_in_Ports_and_Docks/Container_Terminals/) · [WorkSafe Victoria guidance](https://www.worksafe.vic.gov.au/safety-alerts/shipping-containers-topple-during-extreme-weather-events)

**Pseudocode**

```text
MOVE-STACK(n, source, auxiliary, destination)
    if n = 0: return                                  // base case: nothing to move
    MOVE-STACK(n−1, source, destination, auxiliary)    // clear the n−1 lighter ones
    move container n from source to destination      // the heaviest
    MOVE-STACK(n−1, auxiliary, source, destination)    // put the lighter ones back on top
```

![Crane moves by stack height](../plots/task-3-1-moves.svg)

## 3.2 — Cable stress and wear

The base n=1 makes one move. In the induction step the heaviest moves once; each lighter container i participates in both transfers of n−1, making 2·2ⁿ⁻¹⁻ⁱ=2ⁿ⁻ⁱ moves. Summing gives the geometric series 2ⁿ−1. Total cost is C(n)=2C(n−1)+n, C(0)=0. The shifted expression C(n)+n+2 doubles each step and starts at two. Therefore C(n)=2ⁿ⁺¹−n−2. Consecutive per-container costs have ratio (i+1)/(2i); it equals one at i=1 and is below one thereafter.

| n | Recursive and formula moves | Recursive and formula cost | Highest wear per container |
| ---: | ---: | ---: | ---: |
| 1 | 1 | 1 | 1 |
| 2 | 3 | 4 | 2 |
| 3 | 7 | 11 | 4 |
| 4 | 15 | 26 | 8 |
| 5 | 31 | 57 | 16 |
| 6 | 63 | 120 | 32 |
| 7 | 127 | 247 | 64 |
| 8 | 255 | 502 | 128 |
| 9 | 511 | 1,013 | 256 |
| 10 | 1,023 | 2,036 | 512 |

Containers 1 and 2 tie for highest wear for n≥2. For n=1 only container 1 is present.

## 3.3 — AGV lane-switch sequences

R(1)=1, R(2)=2 and R(n)=R(n−1)+R(n−2). For the naive algorithm, T(1)=T(2)=1 and T(n)=T(n−1)+T(n−2)+1.

~~~text
R6
├─ R5
│  ├─ R4
│  │  ├─ R3
│  │  │  ├─ R2
│  │  │  └─ R1
│  │  └─ R2
│  └─ R3
│     ├─ R2
│     └─ R1
└─ R4
   ├─ R3
   │  ├─ R2
   │  └─ R1
   └─ R2
~~~

![Recursion tree for R(6)](../plots/task-3-3-recursion-tree.svg)

There are 15 calls and 13 routes. The 8 leaves are base cases (5 × R2 = 10 and 3 × R1 = 3, summing to 13 routes), and the 7 internal nodes are recursive calls. Recurrence check: T(3)=3, T(4)=5, T(5)=9, T(6)=T(5)+T(4)+1=15. Monotonicity yields T(n)≥2T(n−2); starting at n=3,4 gives T(n)≥2ⁿᐟ² for n≥3. For the upper induction, T(n)≤(2ⁿ⁻¹−1)+(2ⁿ⁻²−1)+1≤2ⁿ−1. The iterative DP reuses each computed state instead of recomputing R(4), R(3), and smaller overlapping states. It uses Θ(n) time and Θ(1) auxiliary space.

| n | Routes | Calls | Naive µs | Iterative µs |
| ---: | ---: | ---: | ---: | ---: |
| 10 | 89 | 109 | 0.053 | 0.004 |
| 20 | 10,946 | 13,529 | 7.628 | 0.006 |
| 30 | 1,346,269 | 1,664,079 | 920.440 | 0.009 |
| 40 | 165,580,141 | 204,668,309 | 119,127.200 | 0.012 |

Timings are medians from the C++ program in `Task_3/main.cpp` (g++ -O2); see `outputs/case3-task3.txt`.

![Naive recursion vs dynamic programming](../plots/task-3-3-timing.svg)

## 3.4 — Axle-load sensor extremes

Two independent scans make 2n−2 comparisons. Divide and conquer has C(1)=0 and C(2)=1, with two comparisons to combine two recursive halves. At powers of two, C(n)=2C(n/2)+2. The Master Theorem with a=2, b=2 and f(n)=Θ(1) gives Θ(n). Expanding j times gives 2ʲC(n/2ʲ)+2(2ʲ−1). Stopping at size two yields 3n/2−2.

| n | Independent scans | Divide and conquer |
| ---: | ---: | ---: |
| 8 | 14 | 10 |
| 16 | 30 | 22 |
| 1024 | 2,046 | 1,534 |

Both methods are Θ(n). The linear comparison coefficient falls from 2 to 1.5, a saving approaching 25%. The recursion adds O(log n) stack storage while two scans use O(1) extra storage.

![Comparisons: two scans vs divide and conquer](../plots/task-3-4-comparisons.svg)
