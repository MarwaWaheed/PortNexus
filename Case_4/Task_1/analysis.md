# Task 4.1 — Asymptotic & recurrence analysis

The cost model counts each call to work() as one unit, plus one unit per recursive invocation. The input is a nonnegative n, and arithmetic is mathematical integer arithmetic. The overflow-checked repairs are in Task 2.

## Summary table

| Fragment | Basic operation | Exact count or recurrence | Tight growth | Master Theorem? |
| --- | --- | --- | --- | --- |
| F1 | work() in the inner loop | n(n+1)/2 | Θ(n²) | Not recursive |
| F2 | work() in the inner loop | Σⱼ ⌊n/2ʲ⌋ for j = 0 … ⌊log₂ n⌋, between n and 2n | Θ(n) | Not recursive |
| F3 | work() in the inner loop | n(⌊log₂ n⌋+1) | Θ(n log n) | Not recursive |
| F4 | work() in the loop, plus the call to f | T(n)=2T(⌊n/2⌋)+n+1, T(0)=T(1)=1 | Θ(n log n) | Applies: a=2, b=2, f(n)=n (case 2) |
| F5 | the call to g (no work()) | T(n)=2T(n−1)+1, T(0)=1 → 2ⁿ⁺¹−1 | Θ(2ⁿ) | **Violated**: the subproblem is n−1, not n/b |
| F6 | work() in the loop, plus the call to h | T(n)=T(⌊n/3⌋)+n²+1, T(0)=T(1)=1 | Θ(n²) | Applies: a=1, b=3, f(n)=n² (case 3) |
| F7 | work() in the inner loop | Original never terminates for n ≥ 1. Repaired: n(⌊log₂ n⌋+1) | Θ(n log n) after repair | Not recursive |
| F8 | the call to k (no work()) | Original fails for n=0 and n ≥ 2. Repaired: T(n)=T(n−1)+T(n−2)+1, T(0)=T(1)=1 | Θ(φⁿ) after repair | **Violated**: two subproblems of different sizes, both n−c |
| F9 | work() in both loops | n + n² | Θ(n²) | Not recursive |

## Step-by-step derivations

**F1.** For each i the inner loop runs i times. T(n) = Σᵢ₌₁ⁿ i = 1 + 2 + ⋯ + n = n(n+1)/2 = Θ(n²).

**F2.** The outer variable takes the values n, ⌊n/2⌋, ⌊n/4⌋, …, 1, and at each value the inner loop runs i times.
T(n) = Σⱼ₌₀^⌊log₂ n⌋ ⌊n/2ʲ⌋.
- Lower bound: the first term alone is n, so T(n) ≥ n.
- Upper bound: T(n) ≤ n(1 + 1/2 + 1/4 + ⋯) < n · 1/(1−1/2) = 2n.

So n ≤ T(n) < 2n, which gives T(n) = Θ(n).

**F3.** The outer variable takes the values 1, 2, 4, …, 2ᵗ ≤ n, so t = ⌊log₂ n⌋ and the loop runs ⌊log₂ n⌋+1 times. Each pass runs the inner loop n times. T(n) = n(⌊log₂ n⌋+1) = Θ(n log n).

**F4.** T(n) = 2T(⌊n/2⌋) + n + 1, with T(0)=T(1)=1. The term n counts the loop and the 1 counts the call itself.
- *Master Theorem:* a=2, b=2, f(n)=n+1=Θ(n). n^(log₂ 2) = n¹ = n, so f(n)=Θ(n^(log₂ 2)). This is case 2, so T(n)=Θ(n log n).
- *Backward substitution* (n=2ᵏ):
  - T(n) = 2T(n/2) + n + 1
  - = 4T(n/4) + 2n + (1+2)
  - = 2ʲT(n/2ʲ) + jn + (2ʲ−1)
  - At j=k: T(n) = n·T(1) + n log₂ n + n − 1 = n log₂ n + 2n − 1 = Θ(n log n).

**F5.** g makes two calls of size n−1 and no work(). Counting calls: T(n) = 2T(n−1) + 1, T(0)=1.
- *Backward substitution:*
  - T(n) = 2T(n−1)+1
  - = 4T(n−2)+2+1
  - = 2ʲT(n−j) + (2ʲ−1)
  - At j=n: T(n) = 2ⁿ·1 + 2ⁿ − 1 = 2ⁿ⁺¹ − 1 = Θ(2ⁿ).
- *Master Theorem:* it **does not apply**. The theorem needs the form T(n)=aT(n/b)+f(n) with a constant b>1, which shrinks the input by a fixed factor. Here the input shrinks by subtracting 1, so no b exists. The recursion depth is n, not log n.

**F6.** T(n) = T(⌊n/3⌋) + n² + 1, with T(0)=T(1)=1.
- *Master Theorem:* a=1, b=3, f(n)=n²+1=Θ(n²). n^(log₃ 1) = n⁰ = 1, and f(n)=Ω(n^(0+ε)) with ε=2. The regularity condition also holds: a·f(n/3) = n²/9 ≤ (1/9)·f(n), with c = 1/9 < 1. This is case 3, so T(n)=Θ(n²).
- *Summation check:* the work at depth j is (n/3ʲ)² = n²/9ʲ. The total is n² Σ (1/9)ʲ ≤ n² · 9/8. Since n² ≤ T(n) ≤ (9/8)n² + O(log n), T(n) = Θ(n²).

**F7 (after repair: j starts at n and is halved while j ≥ 1).** As in F3, the inner loop runs ⌊log₂ n⌋+1 times for each of the n outer passes. T(n) = n(⌊log₂ n⌋+1) = Θ(n log n). The original loop starts at j=1, then j becomes 1/2 = 0, and 0 ≤ n holds forever, so it never terminates. Task 2 covers this defect.

**F8 (after repair: return n for n ≤ 1).** Counting calls: T(n) = T(n−1) + T(n−2) + 1, with T(0)=T(1)=1.
- *Solving with a substitution:* let S(n) = T(n) + 1. Then S(n) = S(n−1) + S(n−2), with S(0)=S(1)=2. This is the Fibonacci recurrence scaled by 2, so S(n) = 2F(n+1) and T(n) = 2F(n+1) − 1.
- *Closed form:* F(n) = (φⁿ − ψⁿ)/√5, with φ=(1+√5)/2 ≈ 1.618 and |ψ|<1. Therefore T(n) = Θ(φⁿ).
- *Bounds without Fibonacci:* T is increasing, so 2T(n−2) ≤ T(n) ≤ 2T(n−1)+1. This gives 2^(n/2) ≤ T(n) ≤ 2ⁿ⁺¹, which is the exponential sandwich used in Task 3.3.
- *Master Theorem:* it **does not apply**. The two subproblems have different sizes (n−1 and n−2), and both shrink by subtraction, not by a constant factor b.

**F9.** The two loops run one after the other, so their counts add: T(n) = n + n·n = n² + n = Θ(n²). The quadratic part dominates.

## Which recursive fragments violate the Master Theorem?

| Fragment | Form | Verdict |
| --- | --- | --- |
| F4 | 2T(n/2)+Θ(n) | Satisfies the conditions, case 2 |
| F6 | T(n/3)+Θ(n²) | Satisfies the conditions and the regularity condition, case 3 |
| F5 | 2T(n−1)+1 | **Violates**: subtractive reduction, so there is no constant b > 1 |
| F8 | T(n−1)+T(n−2)+1 | **Violates**: subtractive reduction and unequal subproblem sizes |

For F5 and F8 the recurrences are solved with backward substitution and the characteristic equation instead.
