# Task 4.3 — Algorithmic optimization

After the Task 2 repairs, the two asymptotically slowest fragments are F5, Θ(2ⁿ), and F8, Θ(φⁿ). Every other fragment is polynomial.

F5 returns zero by induction for every nonnegative input and has no external work or side effects. Returning zero directly reduces Θ(2ⁿ) to Θ(1). F8 computes Fibonacci once both base cases are present. Iteration keeps only the two latest results, which reduces Θ(φⁿ) to Θ(n) fixed-width arithmetic operations with O(1) auxiliary storage. The checked unsigned 64-bit implementation supports n ≤ 93.

**Old vs. new complexity**

| Fragment | Original (after Task 2 fix) | Optimized | Why the new bound is reached |
| --- | --- | --- | --- |
| F5 | T(n)=2T(n−1)+1 → 2ⁿ⁺¹−1 calls, Θ(2ⁿ) | Θ(1) | The result is always 0, so no computation is needed |
| F8 | T(n)=T(n−1)+T(n−2)+1 → Θ(φⁿ) calls | Θ(n) | Each F(i) is computed once from the previous two values |

The C++ benchmark reports median milliseconds over five runs. The original F5 has a budget of 3 × 10⁹ calls. That is enough to finish n = 30, which makes exactly 2³¹−1 = 2,147,483,647 calls, and the program checks that count. At n = 40 the original makes 2⁴¹−1 ≈ 2.2 × 10¹² calls. The run is stopped at the budget, and the full time is extrapolated from the measured time per call.

| n | F5 calls (2ⁿ⁺¹−1) | F5 original (ms) | F5 optimized (ms) | F8 original, repaired (ms) | F8 optimized (ms) | F8 result |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 10 | 2,047 | 0.0036 | 0.0000036 | 0.00017971 | 0.00001372 | 55 |
| 20 | 2,097,151 | 3.65 | 0.0000030 | 0.02830120 | 0.00001874 | 6765 |
| 30 | 2,147,483,647 | 3,784 (completed) | 0.0000041 | 3.06988000 | 0.00002606 | 832040 |
| 40 | 2,199,023,255,551 | ≈ 3,902,285 (≈ 65 min, extrapolated) | 0.0000036 | 369.10630000 | 0.00003340 | 102334155 |

All timings come from the C++ program in `main.cpp` (g++ -O2). The raw output is in `outputs/case4-task3.txt`. Each time n grows by 10, the original F5 gets about 2¹⁰ ≈ 1,000 times slower and the original F8 gets about φ¹⁰ ≈ 123 times slower. Both optimized versions stay flat. At n = 40 the iterative F8 is about 11 million times faster than the recursive version. The constant-time F5 is about 10¹² times faster than the original.

![F8 benchmark](../../plots/task-4-3-benchmark.svg)
