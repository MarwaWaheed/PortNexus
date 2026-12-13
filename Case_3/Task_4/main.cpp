#include <cstddef>
#include <iostream>
#include <vector>

#include "../../harness/harness.hpp"

struct Extremes {
    int minimum;
    int maximum;
};

// Weight comparisons are tracked by the shared harness counter.
using Counter = harness::OpCounter;

// A. Two independent scans. Requires at least one reading.
Extremes twoScans(const std::vector<int>& weights, Counter& cmp) {
    int minimum = weights[0];
    for (std::size_t i = 1; i < weights.size(); ++i) {
        if (cmp.less(weights[i], minimum)) {
            minimum = weights[i];
        }
    }

    int maximum = weights[0];
    for (std::size_t i = 1; i < weights.size(); ++i) {
        if (cmp.less(maximum, weights[i])) {
            maximum = weights[i];
        }
    }

    return {minimum, maximum};
}

// B. Divide and conquer over the nonempty range [lo, hi).
Extremes divideAndConquer(const std::vector<int>& weights,
                         std::size_t lo, std::size_t hi,
                         Counter& cmp) {
    std::size_t size = hi - lo;

    if (size == 1) {
        return {weights[lo], weights[lo]};
    }

    if (size == 2) {
        if (cmp.less(weights[lo], weights[lo + 1])) {
            return {weights[lo], weights[lo + 1]};
        }
        return {weights[lo + 1], weights[lo]};
    }

    std::size_t mid = lo + size / 2;
    Extremes left = divideAndConquer(weights, lo, mid, cmp);
    Extremes right = divideAndConquer(weights, mid, hi, cmp);

    int minimum = cmp.less(left.minimum, right.minimum)
                  ? left.minimum : right.minimum;
    int maximum = cmp.less(left.maximum, right.maximum)
                  ? right.maximum : left.maximum;

    return {minimum, maximum};
}

int main() {
    std::cout << "n,min,max,method_A,method_B,check\n";

    for (int n : {8, 16, 1024}) {
        std::vector<int> weights;
        for (int i = 0; i < n; ++i) {
            weights.push_back(1000 + (i * 137) % 4093);
        }

        Counter countA, countB;
        Extremes a = twoScans(weights, countA);
        Extremes b = divideAndConquer(weights, 0, weights.size(), countB);

        bool ok = a.minimum == b.minimum
               && a.maximum == b.maximum
               && countA.comparisons == 2LL * n - 2
               && countB.comparisons == 3LL * n / 2 - 2;

        std::cout << n << ',' << a.minimum << ',' << a.maximum
                  << ',' << countA.comparisons << ',' << countB.comparisons
                  << ',' << (ok ? "OK" : "ERROR") << '\n';
        harness::check(ok, "min/max and comparison formulas, n = " + std::to_string(n));
    }

    return harness::summary();
}
