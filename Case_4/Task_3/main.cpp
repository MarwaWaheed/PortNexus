#include <algorithm>
#include <chrono>
#include <cstdint>
#include <iomanip>
#include <iostream>
#include <stdexcept>
#include <vector>

#include "../../harness/harness.hpp"

using Count = std::uint64_t;
using Clock = std::chrono::steady_clock;
constexpr Count budget = 3000000000ULL;  // enough for n = 30 (2^31 - 1 calls)
struct BudgetExhausted {};

int recursiveF5(int n, Count& visits) {
    if (visits == budget) throw BudgetExhausted{};
    ++visits;
    if (n == 0) return 0;
    int left = recursiveF5(n - 1, visits);
    int right = recursiveF5(n - 1, visits);
    return left + right;
}
Count fastF5(int) { return 0; }
Count recursiveF8(int n) {
    if (n <= 1) return static_cast<Count>(n);
    return recursiveF8(n - 1) + recursiveF8(n - 2);
}
Count fastF8(int n) {
    if (n < 0 || n > 93) throw std::out_of_range("F8 supports 0 <= n <= 93");
    if (n <= 1) return static_cast<Count>(n);
    Count previous = 0, current = 1;
    for (int i = 2; i <= n; ++i) {
        Count next = previous + current;
        previous = current;
        current = next;
    }
    return current;
}

volatile Count resultSink = 0;
using Operation = Count (*)(int);
double measure(Operation op, int n, int repetitions, Count expected) {
    Operation volatile run = op;
    std::vector<double> times;
    for (int trial = 0; trial < 5; ++trial) {
        Count sum = 0;
        auto start = Clock::now();
        for (int i = 0; i < repetitions; ++i) sum += run(n);
        auto stop = Clock::now();
        if (sum != expected * static_cast<Count>(repetitions)) {
            throw std::logic_error("Incorrect result");
        }
        resultSink = sum;
        times.push_back(std::chrono::duration<double, std::milli>(stop - start)
                        .count() / repetitions);
    }
    std::sort(times.begin(), times.end());
    return times[2];
}

int main() {
    std::cout << std::fixed << std::setprecision(8)
              << "n,F5_reference_ms,F5_completed,F5_calls,F5_full_ms,F5_fast_ms,F8_recursive_ms,F8_fast_ms,F8_result\n";
    for (int n : {10, 20, 30, 40}) {
        Count answer = fastF8(n);
        harness::check(recursiveF8(n) == answer, "recursive and iterative F8 agree");
        harness::check(fastF5(n) == 0, "F5 always returns 0");
        std::vector<double> samples;
        bool completed = true;
        Count lastVisits = 0;
        for (int trial = 0; trial < 5; ++trial) {
            Count visits = 0;
            auto start = Clock::now();
            try {
                resultSink = static_cast<Count>(recursiveF5(n, visits));
            } catch (const BudgetExhausted&) {
                completed = false;
            }
            lastVisits = visits;
            samples.push_back(std::chrono::duration<double, std::milli>(
                Clock::now() - start).count());
        }
        std::sort(samples.begin(), samples.end());
        // Exact call count of the original F5: T(n) = 2T(n-1) + 1, T(0) = 1, so 2^(n+1) - 1.
        Count calls = (Count{1} << (n + 1)) - 1;
        if (completed) harness::check(lastVisits == calls, "F5 call count equals 2^(n+1) - 1");
        // If the budget stopped the run, extrapolate at the measured time per call.
        double fullMs = completed ? samples[2]
                                  : samples[2] * static_cast<double>(calls) / static_cast<double>(budget);
        std::cout << n << ',' << samples[2] << ',' << (completed ? "yes" : "no")
                  << ',' << calls << ',' << fullMs
                  << ',' << measure(fastF5, n, 100000, 0)
                  << ',' << measure(recursiveF8, n, n <= 10 ? 10000 : n <= 20 ? 500 : n <= 30 ? 5 : 1, answer)
                  << ',' << measure(fastF8, n, 100000, answer) << ',' << answer << '\n';
    }

    return harness::summary();
}
