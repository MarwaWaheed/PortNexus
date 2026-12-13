# Case 2 — Vessel stowage and bulk allocation

## 2.1 — Fractional knapsack

Sort by descending value/weight. Take each lot up to the remaining capacity until full or out of lots. For the exchange argument, take an optimal allocation and the first lot where it takes less mass than greedy. Move equal weight from a later lot to this higher-density lot, or use unused capacity. The value change is δ(rᵢ−rⱼ)≥0. Repeat until the allocations agree. Sorting is O(m log m); loading is O(m).

| Capacity 10 | Higher ratio | Highest total value | Lowest weight |
| --- | ---: | ---: | ---: |
| Lots (weight,value)=(6,54),(10,70) | 82 | 70 | 82 |
| Lots (weight,value)=(5,5),(10,100) | 100 | 100 | 55 |

The first example fails for highest total value because 6 tons at density 9 plus 4 at density 7 beats the weight-10 lot. The second fails for lowest weight because loading 5 low-density tons first displaces half of the higher-density lot.

**Pseudocode**

```text
FRACTIONAL-KNAPSACK(lots, W)
    sort lots by value/weight, highest first      // O(m log m)
    total ← 0;  remaining ← W
    for each lot in that order                    // O(m)
        if remaining = 0: break
        take ← min(lot.weight, remaining)
        total ← total + take · (lot.value / lot.weight)
        remaining ← remaining − take
    return total
```

## 2.2 — Hybrid exact search

Enumerate whole-container subsets with a take/skip DFS. When a subset fits, compute fractional value on the remaining capacity and compare combined values. For a fixed subset, fractional greedy is optimal, so taking the maximum across all feasible subsets is globally optimal.

- Scan version: sort the bulk once. At every feasible leaf, walk all m lots in ratio order and accumulate the value of the weight taken.
- Prefix version: sort bulk once; build prefixes P of weight and V of value, starting at zero. For remaining capacity r, find the largest index j with P[j]≤r. Use value V[j] plus (r−P[j]) times the next lot’s ratio, if a next lot exists.

Let A be the number of valid leaves and D the visited DFS nodes. Time is O(m log m+D+Am) versus O(m log m+D+A log(m+1)). Prefix storage is O(m); the DFS stack is O(k). At k=20 and m=100,000 with all subsets feasible, the scan visits 104,857,600,000 lots. The optimized version needs at most 17,825,792 prefix-search comparisons, plus sorting, prefix creation and at most 2,097,151 DFS calls. At k=35 the search can visit 34,359,738,368 feasible subsets.

**Why k = 35 is intractable.** The number of subsets doubles with every container, so k=35 has 2³⁵/2²⁰ = 32,768 times more subsets than k=20. At 10⁸ operations per second with m=100,000:

| k | Subsets 2ᵏ | Version 1 (scan) operations | Version 1 time | Version 2 (prefix) operations | Version 2 time |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 20 | 1,048,576 | 1.05 × 10¹¹ | ≈ 17.5 min | 2.2 × 10⁷ | ≈ 0.22 s |
| 35 | 34,359,738,368 | 3.44 × 10¹⁵ | ≈ 398 days | 6.5 × 10¹¹ | ≈ 1.8 h |
| 40 | 1,099,511,627,776 | 1.10 × 10¹⁷ | ≈ 35 years | 2.1 × 10¹³ | ≈ 2.4 days |

Version 2 counts 17 prefix-search comparisons per subset (⌈log₂(m+1)⌉) plus 2ᵏ⁺¹−1 DFS calls. Even the optimized version is Θ(2ᵏ log m): the binary search removes the factor m but cannot remove the exponential number of subsets, and a dock operator cannot wait hours for a loading plan that must be recomputed whenever cargo changes. Pruning (skipping subsets that already exceed W) helps on tight capacities but does not change the worst case, so a polynomial fallback is needed.

Fallback: discard whole containers exceeding capacity, take the all-fractional relaxation, and split into two candidate plans if its final partial item is a container. The first keeps the fully selected cargo and fills with unused bulk. The second takes that split container whole and fills with bulk. If F is the full contribution and P the fractional contribution, the candidates are worth at least F and P respectively. Their maximum is at least (F+P)/2, hence at least half the true optimum. The fallback costs O((k+m)log(k+m)) and sacrifices exact optimality. A fractional plan that splits only bulk is already feasible and optimal.

**Measured scaling** (`outputs/case2-task2.txt`). The C++ program runs both versions on m = 10,000 random bulk lots and k = 4 … 14 containers. The capacity is set so that every subset fits, which means 2ᵏ leaves. Both versions return the same optimum at every k.

| k | Subsets | V1 lot visits | V2 search comparisons | V1 time (ms) | V2 time (ms) | Speedup |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 4 | 16 | 160,000 | 212 | 0.45 | 0.005 | ≈ 90× |
| 8 | 256 | 2,560,000 | 3,464 | 7.51 | 0.012 | ≈ 630× |
| 12 | 4,096 | 40,960,000 | 55,319 | 111.9 | 0.146 | ≈ 770× |
| 14 | 16,384 | 163,840,000 | 219,028 | 449.9 | 0.533 | ≈ 840× |

V2 makes about 13.4 comparisons per subset, close to log₂(10,002) ≈ 13.3. V1 makes exactly m = 10,000 visits per subset. Both times quadruple every time k grows by 2, which confirms the 2ᵏ factor. The prefix sums remove the m factor but not the exponential one, as derived above.

![Hybrid search scaling](../plots/task-2-2-scaling.svg)

**Pseudocode**

```text
HYBRID-EXACT(containers[0..k-1], bulk[0..m-1], W, FILL)
    sort bulk by value/weight, highest first
    best ← −∞
    for every subset S of containers with weight(S) ≤ W     // DFS take/skip
        best ← max(best, value(S) + FILL(W − weight(S)))
    return best

FILL-NAIVE(r)                       // Version 1: O(m) per subset
    walk bulk in ratio order, taking min(lot.weight, r) until r = 0

FILL-PREFIX(r)                      // Version 2: O(log m) per subset
    // P[j], V[j] = total weight / value of the first j lots (built once, O(m))
    j ← largest index with P[j] ≤ r                 // binary search
    return V[j] + (r − P[j]) · ratio(bulk[j])        // partial next lot, if any
```

## 2.3 — 0/1 greedy stress test

With capacity 50 and items (10,60), (20,100), (30,120), ratio greedy produces the fractional optimum 240 by taking two thirds of the last item. With indivisible items, it takes only the first two for 160. The true 0/1 optimum is 220 from the last two.

In the reproducible 500-instance experiment, n=12, weight 1–30, value 1–100, capacity 20–100, seed 2026. Exhaustive search checks 4,096 subsets per trial. Greedy hit the optimum 307 times (61.40%). The mean relative gap was 1.72% and the maximum 31.25% (trial 407, W=23, greedy 99, optimum 144). The gap is 100(OPT−greedy)/OPT, with zero assigned when both values are zero. For moderately bounded integer W, a one-dimensional DP updates capacities in descending order in O(nW) time and O(W) storage. Exhaustive scanning of bit masks takes Θ(n2ⁿ).

| Optimality gap | 0% (optimal) | 0–5% | 5–10% | 10–20% | 20–30% | > 30% |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Instances (of 500) | 307 | 134 | 39 | 17 | 2 | 1 |

Most failures are small. 88.2% of instances are within 5% of the optimum. The tail is still real: 20 instances lose more than 10%, and one loses 31%. Ratio-greedy is therefore a reasonable quick estimate, but it is not a safe loading plan.

![Distribution of the greedy gap](../plots/task-2-3-gap-distribution.svg)

## 2.4 — Dual-feeder dispatch

For each container, assignment DFS branches to the dock, Barge 1, or Barge 2. Cut any placement whose weight exceeds that barge’s spare capacity. This takes O(3ⁿ) time and O(n) stack space. Sequential ratio greedy sorts once and makes two passes in O(n log n) overall. A pooled fractional knapsack with capacity W₁+W₂ is an upper bound because it relaxes both indivisibility and the requirement to fit on individual barges.

With capacities 6 and 4 and items (4,12),(6,15),(4,8), sequential greedy gets 20 and the optimal assignment and fractional upper bound are both 27. Conversely, two capacity-5 barges and three items of weight/value 3 admit at most 6, while the pooled upper bound is 9. The bound is tight when a solution reaching its value can be loaded in whole containers on the actual barges.

| 200 trials, n=12, seed 2406 | Mean value | Equality with exact optimum |
| --- | ---: | ---: |
| Sequential greedy | 427.99 | 65/200 |
| Exhaustive | 446.60 | 200/200 |
| Pooled fractional bound | 459.64 | 15/200 |

The random weights were 1–20, values 1–100 and barge capacities 15–45. Mean/worst greedy gaps were 4.21%/25.50% and mean/worst bound excesses 3.10%/17.04%, relative to the exact solution per trial.

| Distance from the exact optimum | 0% | 0–5% | 5–10% | 10–20% | 20–30% | > 30% |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Sequential greedy below the optimum | 65 | 63 | 52 | 17 | 3 | 0 |
| W₁+W₂ fractional bound above the optimum | 15 | 144 | 38 | 3 | 0 | 0 |

**Tightness of the W₁+W₂ bound.** The bound is exact in 15 of 200 trials, and within 5% in 159 of 200 (79.5%). It never exceeds the optimum by more than 17.04%. It is looser than it looks on paper for two reasons. It may split one container, which removes indivisibility. It also pools the two holds, which removes the per-barge capacity limit, as the 6-versus-9 example shows. Sequential greedy is spread much wider, and 20 trials lose more than 10%. Its main weakness is that Barge 1 takes the best-ratio containers without regard to what fits Barge 2.

![Dual-barge gap distribution](../plots/task-2-4-gap-distribution.svg)

## Hand trace — W=100 tons

| Item | Kind | Weight | Value | Ratio |
| --- | --- | ---: | ---: | ---: |
| Turbine Crate | Whole | 60 | 180 | 3.0 |
| Reefer Unit A | Whole | 50 | 140 | 2.8 |
| Reefer Unit B | Whole | 50 | 140 | 2.8 |
| Bulk Copper | Divisible | 30 | 60 | 2.0 |
| Bulk Timber | Divisible | 40 | 40 | 1.0 |

Mixed greedy loads the turbine, skips both reefers, then takes 30 tons of copper and 10 tons of timber, giving 250. Exact hybrid leaf values are 100 (no whole cargo), 250 (turbine), 220 (each reefer alone) and 280 (both reefers). No turbine/reefer combination fits. The optimal load is therefore the two reefers for 280. With all cargo divisible, the turbine and 40 tons of a reefer give 292. The greedy shortfall is 30 and the fractional excess is 12, for a total bound-to-greedy gap of 42. With only the three indivisible containers, 0/1 greedy returns 180 and exhaustive returns 280.
