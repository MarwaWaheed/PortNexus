# Task 4.2 — Defect and infinite-loop audit

**Scope and assumptions.** Inputs are nonnegative integers n, `int` is a signed 32-bit type (INT_MAX = 2³¹ − 1 = 2,147,483,647), and signed overflow is undefined behaviour in C++. A fragment is *defective* if, for some valid n, it never terminates, crashes (stack overflow), or executes undefined behaviour. Every patch below is implemented and checked in `main.cpp` (`outputs/case4-task2.txt`).

## Summary

| Fragment | Defect class | Minimal failing input n | Symptom | Complexity before → after fix |
| --- | --- | --- | --- | --- |
| F7 | Infinite loop | **1** | j: 1 → 0 → 0 … and 0 ≤ n forever | does not terminate → **Θ(n log n)** |
| F8 | Missing base case (infinite recursion) | **0**, and **2** among positive inputs | k(0) → k(−1) → k(−2) … until the stack overflows | does not terminate → **Θ(φⁿ)** |
| F3 | Integer overflow in `i = i * 2` | **2³⁰ = 1,073,741,824** | i doubles from 2³⁰ to 2³¹ (overflow, UB) | Θ(n log n) → Θ(n log n) |
| F6 | Integer overflow in `n * n` | **46,341** | 46,341² > INT_MAX (overflow, UB) | Θ(n²) → Θ(n²) |
| F1, F2, F4, F9 | Overflow of an inclusive loop counter | **INT_MAX** | `j <= n` is always true, so `j++` passes INT_MAX | unchanged |
| F5 | No defect for valid input | — | base case n = 0 is present; deep n only grows the stack linearly | Θ(2ⁿ), optimized in Task 4.3 |

F7 and F8 are the two fragments that fail on small, everyday inputs. F3, F6 and the inclusive counters fail only near the 32-bit limits, but they are still undefined behaviour and are patched.

## Defect 1 — F7 never terminates

```cpp
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= n; j = j / 2)   // BUG
        work();
```

**Bug.** The inner variable starts at 1 and is *halved*. Integer division gives 1/2 = 0, and 0/2 = 0, so j stays 0. The guard `0 <= n` is true for every n ≥ 0, so the inner loop never exits.
**Minimal failing input:** n = 1 (for n = 0 the outer loop does not run).

**Patched code** (the intended halving loop starts at n and stops below 1):

```cpp
void fixedF7(int n) {
    for (int i = 0; i < n; ++i)
        for (int j = n; j >= 1; j /= 2)
            work();
}
```

**Revised complexity.** The inner loop takes the values n, ⌊n/2⌋, …, 1, which is ⌊log₂ n⌋ + 1 iterations. Total work = n(⌊log₂ n⌋ + 1) = **Θ(n log n)**. Check: `fixedF7(1)` performs exactly 1 call to work().

## Defect 2 — F8 has no base case for n = 0

```cpp
int k(int n) {
    if (n == 1) return 1;                 // BUG: only one base case
    return k(n - 1) + k(n - 2);
}
```

**Bug.** The recursion reduces by 1 and by 2, so it needs two base cases. k(0) never matches `n == 1`, calls k(−1), k(−2), …, and recurses until the call stack overflows. Any n ≥ 2 eventually calls k(0) (k(2) = k(1) + k(0)), so it crashes too.
**Minimal failing inputs:** n = 0, and n = 2 among positive inputs. Only n = 1 works.

A second, latent defect appears once the base case is fixed: the result is the Fibonacci number F(n), which exceeds INT_MAX at n = 47.

**Patched code:**

```cpp
std::uint64_t recursiveF8(int n) {
    if (n <= 1) return static_cast<std::uint64_t>(n);   // F(0) = 0, F(1) = 1
    return recursiveF8(n - 1) + recursiveF8(n - 2);
}
std::uint64_t fixedF8(int n) {
    if (n < 0 || n > 93) throw std::out_of_range("F8 supports 0 <= n <= 93");
    return recursiveF8(n);                               // F(93) < 2^64
}
```

**Revised complexity.** Calls satisfy T(n) = T(n−1) + T(n−2) + 1 with T(0) = T(1) = 1, so T(n) = 2F(n+1) − 1 = **Θ(φⁿ)**, φ ≈ 1.618 (derivation in Task 4.1). Checks: `fixedF8(0) = 0`, `fixedF8(2) = 1`. Task 4.3 reduces this to Θ(n).

## Defect 3 — F3 overflows when doubling

```cpp
for (int i = 1; i <= n; i = i * 2)       // BUG near INT_MAX
    for (int j = 1; j <= n; j++) work();
```

**Bug.** For n ≥ 2³⁰ the variable reaches i = 2³⁰ ≤ n, and the next step computes 2³¹, which does not fit in a signed 32-bit int.
**Minimal failing input:** n = 2³⁰ = 1,073,741,824.

**Patched code** (test before doubling, and use an exclusive inner bound):

```cpp
void fixedF3(int n) {
    for (int i = 1; i <= n;) {
        for (int j = 0; j < n; ++j) work();
        if (i > n / 2) break;   // i * 2 would exceed n, so stop before overflowing
        i *= 2;
    }
}
```

**Revised complexity.** The same ⌊log₂ n⌋ + 1 outer passes of n work each: **Θ(n log n)**, unchanged.

## Defect 4 — F6 overflows in n * n

```cpp
for (int i = 1; i <= n * n; i++) work();  // BUG: n * n in 32 bits
```

**Bug.** n * n is computed in `int`. 46,340² = 2,147,395,600 fits, but 46,341² = 2,147,488,281 > INT_MAX.
**Minimal failing input:** n = 46,341.

**Patched code** (widen before multiplying and count with a 64-bit exclusive counter):

```cpp
int fixedF6(int n) {
    if (n <= 1) return 1;
    for (std::int64_t i = 0; i < 1LL * n * n; ++i) work();
    return fixedF6(n / 3);
}
```

**Revised complexity.** T(n) = T(⌊n/3⌋) + n² + 1, Master Theorem case 3: **Θ(n²)**, unchanged.

## Defect 5 — inclusive counters in F1, F2, F4, F9

**Bug.** A loop of the form `for (int j = 1; j <= n; j++)` with n = INT_MAX can never fail its guard: after j = INT_MAX the increment overflows.
**Minimal failing input:** n = INT_MAX = 2,147,483,647.

**Patched code** (zero-based, exclusive bounds and a 64-bit work counter):

```cpp
void repeat(std::int64_t count) { for (std::int64_t i = 0; i < count; ++i) work(); }

void fixedF1(int n) { for (int i = 0; i < n; ++i) repeat(i + 1LL); }
void fixedF2(int n) { for (int i = n; i >= 1; i /= 2) repeat(i); }
int  fixedF4(int n) { if (n <= 1) return 1; repeat(n); return fixedF4(n / 2) + fixedF4(n / 2); }
void fixedF9(int n) { repeat(n); for (int i = 0; i < n; ++i) repeat(n); }
```

**Revised complexity.** The iteration counts are identical to the originals: F1 Θ(n²), F2 Θ(n), F4 Θ(n log n), F9 Θ(n²).

## Non-defects

- **F2** at n = 0 skips the loop (0 ≥ 1 is false), and `i = i / 2` always reaches 0, so it terminates.
- **F4** and **F6** have the base case `n <= 1`, and n/2 and n/3 reach it from any n ≥ 0.
- **F5** has the base case n = 0, and n − 1 reaches it from any n ≥ 0. Its recursion depth is n + 1 frames, so only extreme n exhausts the stack. Task 4.3 removes the recursion entirely.

## Revised complexity after all fixes

| F1 | F2 | F3 | F4 | F5 | F6 | F7 | F8 | F9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Θ(n²) | Θ(n) | Θ(n log n) | Θ(n log n) | Θ(2ⁿ) | Θ(n²) | **Θ(n log n)** (was non-terminating) | **Θ(φⁿ)** (was non-terminating) | Θ(n²) |

The two asymptotically slowest fragments after repair are F5 and F8. These are the inputs to Task 4.3.
