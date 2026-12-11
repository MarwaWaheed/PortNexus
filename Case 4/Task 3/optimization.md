# Task 4.3 — Algorithmic optimization

F5 returns zero by induction for every nonnegative input and has no external work or side effects. Returning zero directly reduces Θ(2ⁿ) to Θ(1). F8 implements Fibonacci once both base cases are present. Iteration uses the two latest results, reducing Θ(φⁿ) to Θ(n) fixed-width arithmetic operations and O(1) auxiliary storage. The checked unsigned 64-bit implementation supports n≤93.

The included C++ benchmark reports median milliseconds. The F5 reference has a 20 million call budget. A capped row measures elapsed time to the cap rather than full completion.

| n | F5 original (ms) | F5 optimized (ms) | F8 original, repaired (ms) | F8 optimized (ms) | F8 result |
| --- | ---: | ---: | ---: | ---: | ---: |
| 10 | 0.004259 | 0.000001385 | 0.000342 | 0.000005891 | 55 |
| 20 | 4.264300 | 0.000002496 | 0.042181 | 0.000009849 | 6765 |
| 30 | 41.82 to cap | 0.000002459 | 5.240720 | 0.000014032 | 832040 |
| 40 | 42.09 to cap | 0.000002457 | 635.705600 | 0.000017723 | 102334155 |

The table is the reference Node.js measurement. Run main.cpp in an optimized C++ build for native timings.
