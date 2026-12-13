# Task 4.2 — Defect and infinite-loop audit

The integer thresholds below assume a signed 32-bit int and nonnegative n.

| Fragment | First failure | Repair |
| --- | --- | --- |
| F7 | 1: j becomes zero, stays zero, and continues satisfying j≤n | Start j at n and stop when j drops below one |
| F8 | 0, or 2 among positive inputs: k(0) has no base case | Return n for n≤1 and use a checked 64-bit result |
| F3 | 2³⁰: doubling overflows | Check i>n/2 before doubling |
| F6 | 46,341: n*n overflows | Widen before multiplication and use a wide, exclusive counter |
| F1, F2, F4, F9 | INT_MAX: an inclusive signed counter overflows | Use a zero-based exclusive bound or a wide counter |

F8 with the base cases fixed still exceeds a signed 32-bit result at n=47. An unsigned 64-bit result supports every n from 0 through 93. The code rejects larger inputs explicitly. The scale of stack exhaustion is implementation dependent. F5 has a valid n=0 base case and Task 3 removes its recursive stack usage.

The patched implementations are in main.cpp. Their bounds are unchanged for the overflow repairs. F7 becomes Θ(n log n) and the corrected recursive F8 becomes Θ(φⁿ).
