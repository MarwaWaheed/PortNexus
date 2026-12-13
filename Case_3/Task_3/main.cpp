#include <algorithm>
#include <chrono>
#include <cstdint>
#include <iomanip>
#include <iostream>

#include "../../harness/harness.hpp"

using Count = std::uint64_t;
using Counter = Count (*)(int);

// The benchmark uses n >= 1.
Count naiveRoutes(int n) {
    if (n == 1) return 1;
    if (n == 2) return 2;

    return naiveRoutes(n - 1) + naiveRoutes(n - 2);
}

Count iterativeRoutes(int n) {
    if (n == 1) return 1;
    if (n == 2) return 2;

    Count previous = 1;
    Count current = 2;

    for (int i = 3; i <= n; ++i) {
        Count next = previous + current;
        previous = current;
        current = next;
    }

    return current;
}

Count recursiveCallCount(int n) {
    Count previous = 1;
    Count current = 1;

    for (int i = 3; i <= n; ++i) {
        Count next = previous + current + 1;
        previous = current;
        current = next;
    }

    return current;
}

volatile Count benchmarkSink = 0;

double medianMicros(Counter counter, int n, int repeats) {
    using Clock = std::chrono::steady_clock;

    Counter volatile run = counter;
    double samples[5];

    for (double& sample : samples) {
        Count sum = 0;
        auto start = Clock::now();

        for (int i = 0; i < repeats; ++i) {
            sum += run(n);
        }

        auto stop = Clock::now();
        benchmarkSink = sum;

        sample = std::chrono::duration<double, std::micro>(
            stop - start).count() / repeats;
    }

    std::sort(samples, samples + 5);
    return samples[2];
}

int main() {
    std::cout << "n = 6: routes = " << naiveRoutes(6)
              << ", calls = " << recursiveCallCount(6) << "\n\n";

    const int sizes[] = {10, 20, 30, 40};
    const int naiveRepeats[] = {50000, 1000, 5, 1};

    std::cout << "n,routes,recursive_calls,naive_us,iterative_us\n"
              << std::fixed << std::setprecision(6);

    for (int i = 0; i < 4; ++i) {
        int n = sizes[i];
        Count routes = iterativeRoutes(n);

        if (!harness::check(naiveRoutes(n) == routes, "naive and DP route counts agree")) {
            std::cerr << "Route count mismatch at n = " << n << '\n';
            return 1;
        }

        double naive = medianMicros(naiveRoutes, n, naiveRepeats[i]);
        double iterative = medianMicros(iterativeRoutes, n, 200000);

        std::cout << n << ',' << routes << ',' << recursiveCallCount(n)
                  << ',' << naive << ',' << iterative << '\n';
    }

    return harness::summary();
}
