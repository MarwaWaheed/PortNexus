# Task 4.1 — Asymptotic & recurrence analysis

The unit-cost model counts each call to work() and one unit per recursive invocation. Assume a nonnegative input and mathematical integers, or use the checked repairs in Task 2.

| Fragment | Exact count or recurrence | Tight growth |
| --- | --- | --- |
| F1 | n(n+1)/2 work calls | Θ(n²) |
| F2 | Sum of floor(n/2ʲ) for j from 0 through floor(log₂ n) | Θ(n) |
| F3 | n(floor(log₂ n)+1) work calls | Θ(n log n) |
| F4 | T(n)=2T(floor(n/2))+n+1, T(0)=T(1)=1 | Θ(n log n) |
| F5 | T(n)=2T(n−1)+1, T(0)=1 | Θ(2ⁿ) |
| F6 | T(n)=T(floor(n/3))+n²+1, T(0)=T(1)=1 | Θ(n²) |
| F7 | Original fails to terminate for n≥1. Fixed count is n(floor(log₂ n)+1). | Θ(n log n) after repair |
| F8 | Original fails for n=0 or n≥2. Fixed T(n)=T(n−1)+T(n−2)+1. | Θ(φⁿ) after repair |
| F9 | n+n² work calls | Θ(n²) |

- F1 sums the inner lengths 1 through n. F2 has a first term n and a geometric upper bound 2n. F3 visits powers of two, with n work calls per visit. F7 (repaired) visits decreasing powers by integer division and F9 adds the two consecutive sections.
- F4 has a=2, b=2, f(n)=Θ(n), so the Master Theorem gives Θ(n log n). At n=2ᵏ, every internal level performs n work calls and there are k levels. Adding the 2n−1 call units gives n log₂(n)+2n−1.
- F5 has a decrement rather than a fixed division. After j expansions the recurrence is 2ʲT(n−j)+2ʲ−1. Taking j=n gives 2ⁿ⁺¹−1.
- F6 has a=1, b=3, f(n)=Θ(n²), so the Master Theorem gives Θ(n²). The work alone is at least n² and at most n²∑(1/9)ʲ=9n²/8, because each level squares one third of the previous size.
- Repaired F8 has T(0)=T(1)=1. Set S(n)=T(n)+1. Then S follows the Fibonacci recurrence with initial values 2,2, so T(n)=2F(n+1)−1=Θ(φⁿ). The standard Master Theorem does not apply to the unequal decrementing subproblems.
