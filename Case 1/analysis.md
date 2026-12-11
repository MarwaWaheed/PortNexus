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

## 1.2 — Duplicate BIC records

Brute force checks (i,j) for every i<j, returning immediately on equal codes. Its worst case is a duplicate-free input: sum over i=0,…,n−2 of sum over j=i+1,…,n−1 of 1 equals (n−1)+(n−2)+⋯+1=n(n−1)/2. Sort-then-scan sorts a copy and compares neighbors until a duplicate appears. Its scan uses at most n−1 comparisons and total time is O(n log n). Brute force costs Θ(n²) in the worst case and remains practical for small inputs, especially if an early pair matches.

Reference timings from Node.js on shuffled, unique synthetic codes. Entries are median nanoseconds per call across seven alternating-order batches. The crossover was 22 among the measured sizes. Use Task 2's C++ benchmark for a native result.

| n | Brute force | Sort then scan |
| ---: | ---: | ---: |
| 4 | 39.1 | 202.7 |
| 16 | 561.2 | 687.5 |
| 21 | 910.1 | 911.1 |
| 22 | 1,003.1 | 954.1 |
| 32 | 2,111.5 | 1,726.0 |
| 128 | 25,150.0 | 7,197.2 |
| 1024 | 1,730,383.3 | 145,883.3 |

## 1.3 — Hazardous registry lookup

Linear search checks each ID until a match or the end, so its worst case is n comparisons. Both binary searches test the midpoint and discard half of the active range. One logical comparison checks the key against the midpoint. Count the recursive call that reaches an empty range even though it makes no key comparison.

For the worst case, T(0)=d and T(n)=T(floor(n/2))+c. Backward substitution gives T(n)=T(floor(n/2ʲ))+jc, stopping at j=floor(log₂ n)+1. The Master Theorem has a=1, b=2, f(n)=Θ(1), so the result is Θ(log n). At one million IDs the worst-case unsuccessful query makes 20 key comparisons and 21 recursive calls.

The strict break-even condition is S+qB<qL, or q> S/(L−B). With S≈n log₂ n≈19,931,569 comparisons, L=1,000,000 and B=20, the first qualifying integer is 20. Timings depend on hardware, implementation and query mix. In a Node.js reference run the sorting median was 257.87 ms. For 180, 359 and 718 missing queries, linear versus sort plus binary took approximately 120.12 vs 257.87 ms, 157.51 vs 257.88 ms, and 327.60 vs 257.89 ms. Repeated lookups became faster by the largest tested batch. The break-even estimated from separately measured per-call timings was 359, with a discrepancy at that batch in the direct timing. The supplied C++ program reports its own estimate and direct checks.

## 1.4 — Hourly gate check-ins

Append and re-sort has O((n+m)log(n+m)) comparison-time upper bound. Two-pointer merge compares the current heads and copies the remainder when one list is exhausted. With nonempty lists it needs at least min(n,m) comparisons because each comparison advances one input. It achieves that minimum if the shorter list is entirely first. Maximum is n+m−1, attained if the last two elements come from different inputs. Empty lists need no comparisons. Runtime is Θ(n+m), with Θ(n+m) output storage.

Binary insertion uses O(m log(n+m)) key comparisons, but shifting can cost Θ(nm) since each inserted item can move the n original items. For m=5 and near-tail inserts, use binary insertion with spare capacity. Use two-pointer merge if the positions are unstructured. At m=√n and m=n, two-pointer merge avoids Θ(n¹·⁵) and Θ(n²) worst-case shifts respectively. An ordered batch entirely at the tail can be appended directly after one boundary comparison.
