# Task 4.3 — Algorithmic optimization

F5 returns zero by induction for every nonnegative input and has no external work or side effects. Returning zero directly reduces Θ(2ⁿ) to Θ(1). F8 implements Fibonacci once both base cases are present. Iteration uses the two latest results, reducing Θ(φⁿ) to Θ(n) fixed-width arithmetic operations and O(1) auxiliary storage. The checked unsigned 64-bit implementation supports n≤93.

The included C++ benchmark reports median milliseconds. The F5 reference has a 20 million call budget. A capped row measures elapsed time to the cap rather than full completion.

| n | F5 original (ms) | F5 optimized (ms) | F8 original, repaired (ms) | F8 optimized (ms) | F8 result |
| --- | ---: | ---: | ---: | ---: | ---: |
| 10 | 0.001300 | 0.00000106 | 0.00006633 | 0.00000475 | 55 |
| 20 | 1.257800 | 0.00000103 | 0.01070280 | 0.00000643 | 6765 |
| 30 | 12.25 to cap | 0.00000103 | 1.08218000 | 0.00000905 | 832040 |
| 40 | 11.97 to cap | 0.00000103 | 130.58670000 | 0.00001165 | 102334155 |

All timings are medians from the C++ program in `main.cpp` (g++ -O2); see `outputs/case4-task3.txt`. At n = 40 the iterative F8 is about 11 million times faster than the recursive version.

![F8 benchmark](../../plots/task-4-3-benchmark.svg)
