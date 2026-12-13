# Case 1 — Customs manifest and vessel tracking

## 1.1 — Prioritize berth scheduling

Sort by descending penalty/tonnage. For positive tonnage, compare cross products to avoid division and count one logical comparison per vessel pair.

| Input ratios | Insertion | Selection | Merge | Median-of-three quicksort | Natural merge |
| --- | ---: | ---: | ---: | ---: | ---: |
| 4, 3, 2, 1 | 3 | 6 | 4 | 7 | 3 |
| 3, 1, 4, 2 | 5 | 6 | 5 | 7 | 6 |
| 1, 2, 3, 4 | 6 | 6 | 4 | 7 | 7 |
| 3, 3, 3, 3, 3 | 4 | 10 | 5 | 7 | 4 |

For four distinct keys the quicksort count is three pivot comparisons, three partition comparisons, and one comparison for the two-element child. Insertion takes n−1 comparisons on sorted input and n(n−1)/2 on reverse input. Its random-input average is n(n−1)/4 plus at most n−1 final checks. Selection always uses n(n−1)/2 comparisons. Merge has Θ(n log n) time in all three cases. With distinct keys, median-of-three quicksort averages Θ(n log n), achieves Θ(n log n) with balanced splits, and takes Θ(n²) if splits of 1 and m−2 repeat. Its three-way partition handles all-equal keys in Θ(n).

| n=1,000,000, 10⁸ comparisons/sec | Best estimate | Average estimate | Worst estimate |
| --- | ---: | ---: | ---: |
| Insertion | 0.010 s | 2,500 s | 5,000 s |
| Selection | 5,000 s | 5,000 s | 5,000 s |
| Merge | 0.099 s | 0.187 s | 0.190 s |
| Quicksort | 0.010 s all equal, about 0.194 s balanced distinct | 0.224 s distinct | about 2,500 s |

For two harbors the total-work recurrence is T(n)=2T(n/2)+cn with T(1)=d for powers of two. The Master Theorem has a=2, b=2, f(n)=Θ(n), giving Θ(n log n). Backward substitution gives T(n)=2ʲT(n/2ʲ)+jcn. At j=log₂ n, this becomes nd+cn log₂ n. If the two harbors work concurrently and sort their halves sequentially, the completion time is T(n/2)+Θ(n) including the final merge.

Natural merge scans the manifest for nonincreasing runs, returns immediately after one run, and merges neighboring runs in rounds otherwise. A wrong adjacent order must involve one of the k misplaced vessels, so there are at most 2k breakpoints and 2k+1 runs. Each round costs O(n), giving O(n(1+log(k+1))) time and O(n) auxiliary space. This is linear for bounded k and reaches the Θ(n log n) general comparison-sorting order in the worst case. At n=1000, swapping the first and last vessel gives 2,994 insertion comparisons and 1,998 natural-merge comparisons.

**Adaptive algorithm (natural merge sort) — pseudocode**

```text
ADAPTIVE-SORT(A[0..n-1])            // descending by penalty/tonnage
    runs ← split A into maximal non-increasing runs     // one O(n) scan
    if |runs| = 1: return A                             // already sorted: n−1 comparisons
    while |runs| > 1:
        merge runs pairwise (run 1 with 2, 3 with 4, …)  // O(n) per round
    return the single remaining run
```

With at most k misplaced vessels there are at most 2k+1 runs, so there are ⌈log₂(2k+1)⌉ merge rounds and the total cost is O(n(1 + log(k+1))).

![Comparisons to sort 1,000 vessels](../plots/task-1-1-comparisons.svg)

**Hybrid threshold.** A second way to optimize uses a hybrid merge sort. Any range of at most T vessels is finished with insertion sort, and larger ranges are split and merged. Before each merge, one adaptive check tests whether the last vessel of the left half already outranks the first vessel of the right half. If it does, the merge is skipped.

```text
HYBRID-SORT(A, lo, hi, T)
    if hi − lo + 1 ≤ T: INSERTION-SORT(A, lo, hi); return
    mid ← ⌊(lo + hi)/2⌋
    HYBRID-SORT(A, lo, mid, T);  HYBRID-SORT(A, mid+1, hi, T)
    if A[mid] ≥ A[mid+1] by ratio: return       // adaptive check: halves already in order
    MERGE(A, lo, mid, hi)
```

*Complexity.* There are n/T leaves. Each leaf costs at most T(T−1)/2 comparisons, so the leaves cost O(nT) in total. The merge levels above them cost O(n log(n/T)). The total is O(nT + n log(n/T)), which equals Θ(n log n) for any constant T. The threshold only changes the constant. Insertion sort has no recursion or buffer copies, so it wins on small ranges even though it makes more comparisons. The skip check makes the hybrid adaptive. For an already sorted input, every merge is skipped and each leaf needs only T−1 comparisons, so the total drops to O(n).

*Measured on 100,000 random vessels* (`outputs/case1-task1.txt`, median of 11 runs):

| Threshold T | 1 (plain merge) | 4 | 8 | 16 | 24 | **32** | 48 | 64 | 128 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Comparisons (millions) | 1.59 | 1.57 | 1.57 | 1.65 | 1.77 | 1.87 | 1.95 | 2.39 | 3.51 |
| Time (ms) | 30.0 | 29.1 | 28.2 | 27.3 | 27.8 | **26.9** | 27.2 | 28.1 | 31.4 |

Comparisons are lowest at T = 4–8, but time is lowest at T = 16–48, with the best value at T = 32. That is about 10% faster than plain merge sort, because insertion sort's extra comparisons are cheaper than recursion and copying. Beyond T ≈ 64 the quadratic leaves dominate and both curves rise. **We choose T = 32**, the same order as the cutoffs used by production library sorts.

With 50 random swaps on a sorted manifest, the skip check cuts comparisons to about 747,000, under half the random-input count. Every T gives about 12 ms, because most merges are skipped. For a nearly sorted schedule the run detection of natural merge sort (above) remains the stronger tool. The threshold tunes the constant factor on unordered input.

![Hybrid merge sort threshold](../plots/task-1-1-hybrid-threshold.svg)

## 1.2 — Duplicate BIC records

Brute force checks (i,j) for every i<j, returning immediately on equal codes. Its worst case is a duplicate-free input: sum over i=0,…,n−2 of sum over j=i+1,…,n−1 of 1 equals (n−1)+(n−2)+⋯+1=n(n−1)/2. Sort-then-scan sorts a copy and compares neighbors until a duplicate appears. Its scan uses at most n−1 comparisons and total time is O(n log n). Brute force costs Θ(n²) in the worst case and remains practical for small inputs, especially if an early pair matches.

Timings below come from the C++ program in `Task_2/main.cpp` (g++ -O2, median nanoseconds per call on shuffled, unique codes; full table in `outputs/case1-task2.txt`). Brute force wins up to N = 20. Between 21 and 23 the two methods trade places within measurement noise, and from **N₀ = 24** sort-then-scan wins at every measured size.

| n | Brute force (ns) | Sort then scan (ns) |
| ---: | ---: | ---: |
| 4 | 34.4 | 124.5 |
| 16 | 670.9 | 839.8 |
| 23 | 1,141.8 | 1,167.6 |
| 24 | 1,378.9 | 1,279.3 |
| 32 | 2,233.8 | 1,949.0 |
| 128 | 39,698.4 | 9,413.1 |
| 1024 | 2,056,280.0 | 133,160.0 |

At N = 1,024 sort-then-scan is about 15× faster. Brute force stays the better choice for micro-batches because it needs no copy, no allocation and no sort, and it can stop at the first matching pair.

**Pseudocode**

```text
BRUTE-FORCE-DUPLICATE(C[0..n-1])
    for i ← 0 to n−2
        for j ← i+1 to n−1
            if C[i] = C[j]: return TRUE
    return FALSE

SORT-THEN-SCAN(C[0..n-1])
    D ← copy of C;  sort D                     // O(n log n)
    for i ← 1 to n−1
        if D[i] = D[i−1]: return TRUE          // duplicates are now neighbours
    return FALSE
```

![Duplicate detection crossover](../plots/task-1-2-crossover.svg)

## 1.3 — Hazardous registry lookup

Linear search checks each ID until a match or the end, so its worst case is n comparisons. Both binary searches test the midpoint and discard half of the active range. One logical comparison checks the key against the midpoint.

**Call-count convention: the base-case call that returns −1 is included.** When a target is missing, the last recursive call receives an empty range (low > high) and returns −1 at once. It makes no key comparison, but it still creates a stack frame, so we count it as a call. The C++ program increments `calls` on entry, before the empty-range test. An unsuccessful search on n IDs therefore makes ⌊log₂ n⌋+1 key comparisons and ⌊log₂ n⌋+2 calls. If the −1 call were excluded, the call count would equal the comparison count. The extra frame is the only difference between the two conventions.

| Search | Key comparisons (worst, missing) | Stack frames | Extra space |
| --- | --- | --- | --- |
| Linear | n | 1 | O(1) |
| Iterative binary | ⌊log₂ n⌋+1 | 1 | O(1) |
| Recursive binary | ⌊log₂ n⌋+1 | ⌊log₂ n⌋+2, including the −1 base call | O(log n) |

For the worst case, T(0)=d and T(n)=T(floor(n/2))+c. Backward substitution gives T(n)=T(floor(n/2ʲ))+jc, stopping at j=floor(log₂ n)+1. The Master Theorem has a=1, b=2, f(n)=Θ(1), so the result is Θ(log n). At one million IDs the worst-case unsuccessful query makes 20 key comparisons and 21 recursive calls.

The strict break-even condition is S+qB<qL, or q> S/(L−B), where S is the one-time sorting cost, L the cost of one linear query and B the cost of one binary query.

**Comparison-count model (theory).** With S≈n log₂ n≈19,931,569 comparisons, L=1,000,000 and B=20, S/(L−B)≈19.93, so the first qualifying integer is **q = 20**. The C++ program prints this value directly ("Theoretical break-even q").

**Measured wall-clock time (experiment).** Counting comparisons ignores constant factors: one comparison inside std::sort (moves, branch mispredictions, recursion) costs far more time than one comparison in a sequential linear scan, which the CPU streams very efficiently. In the C++ run the sort took 59.33 ms, a linear query 0.2636 ms and a binary query 0.000026 ms, giving 59.33 / (0.2636 − 0.000026) ≈ 225.1, so **q ≈ 226**. The direct check confirms it: at q = 113 linear search is still faster (29.47 ms vs 59.34 ms), at q = 226 the two are about equal (61.20 ms vs 59.34 ms), and at q = 452 sorting plus binary search wins clearly (118.36 ms vs 59.35 ms).

Both numbers are correct for their model: about 20 queries in pure comparison counts, about 226 queries in real time on this machine. Either way, for any realistic inspection workload sorting once is the right choice.

![Break-even number of queries](../plots/task-1-3-break-even.svg)

## 1.4 — Hourly gate check-ins

Append and re-sort has O((n+m)log(n+m)) comparison-time upper bound. Two-pointer merge compares the current heads and copies the remainder when one list is exhausted. With nonempty lists it needs at least min(n,m) comparisons because each comparison advances one input. It achieves that minimum if the shorter list is entirely first. Maximum is n+m−1, attained if the last two elements come from different inputs. Empty lists need no comparisons. Runtime is Θ(n+m), with Θ(n+m) output storage.

Binary insertion uses O(m log(n+m)) key comparisons, but shifting can cost Θ(nm) since each inserted item can move the n original items. For m=5 and near-tail inserts, use binary insertion with spare capacity. Use two-pointer merge if the positions are unstructured. At m=√n and m=n, two-pointer merge avoids Θ(n¹·⁵) and Θ(n²) worst-case shifts respectively. An ordered batch entirely at the tail can be appended directly after one boundary comparison.

**Comparative complexity table**

| Strategy | Key comparisons | Element moves / shifts | Total time | Extra space |
| --- | --- | --- | --- | --- |
| A. Append and re-sort | O((n+m) log(n+m)) | O((n+m) log(n+m)) | Θ((n+m) log(n+m)) | O(log(n+m)) (in-place sort) |
| B. Two-pointer merge | min(n,m) … n+m−1 | n+m (copy into output) | Θ(n+m) | Θ(n+m) output buffer |
| C. Binary-search insertion | Σ ⌈log₂(n+i)⌉ = O(m log(n+m)) | 0 (all at tail) … O(nm) | O(m log(n+m) + nm) | O(1) with spare capacity |

**Measured at n = 10,000, new IDs interleaved through the ledger** (`outputs/case1-task4.txt`)

| Regime | A: comparisons / time | B: comparisons / time | C: comparisons + shifts / time | Recommendation |
| --- | --- | --- | --- | --- |
| m = 5 | 209,705 / 0.362 ms | 8,006 / 0.027 ms | 68 + 29,995 / 0.004 ms | **C.** Only Θ(m log n) comparisons and at most m·n shifts, which for constant m is O(n) cheap block moves with no extra buffer. |
| m = 100 (≈ √n) | 191,308 / 0.361 ms | 10,001 / 0.072 ms | 1,336 + 504,900 / 0.062 ms | **B.** Θ(n) work against C's Θ(n√n) worst-case shifts. At n = 10⁴ the two are still close because shifts are fast memory moves, but C grows as n¹·⁵ and B stays linear. |
| m = n = 10,000 | 710,566 / 2.280 ms | 19,999 / 0.132 ms | 139,018 + 49,995,000 / 6.266 ms | **B.** Θ(n) against Θ(n²) shifts for C and Θ(n log n) for A; B is 17× faster than A and 47× faster than C. |

When the whole batch lands after the last ledger entry (the "Batch at end" runs), C makes zero shifts and is the fastest for every m. One boundary comparison detects this case, after which the batch can simply be appended.

![Comparisons and shifts per strategy](../plots/task-1-4-merge.svg)
