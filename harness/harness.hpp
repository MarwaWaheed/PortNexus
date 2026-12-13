// PortNexus shared test harness.
//
// Every task program includes this header. It provides:
//   - OpCounter: basic-operation counters (comparisons, moves, calls, work)
//   - Timer / timeMs / medianMs: wall-clock measurement with a median filter
//   - check / summary: lightweight correctness assertions with a final report
//   - section: consistent headings in program output
#pragma once

#include <algorithm>
#include <chrono>
#include <cstdint>
#include <iostream>
#include <string>
#include <vector>

namespace harness {

// ---------------------------------------------------------------------------
// Basic-operation counters
// ---------------------------------------------------------------------------
struct OpCounter {
    long long comparisons = 0;  // key comparisons
    long long moves = 0;        // element moves / shifts / crane moves
    long long calls = 0;        // (recursive) function calls
    long long work = 0;         // generic unit-cost operations

    // Counted "a < b".
    template <class A, class B>
    bool less(const A& a, const B& b) {
        ++comparisons;
        return a < b;
    }

    // Counted three-way comparison: -1, 0 or 1.
    template <class A, class B>
    int compare(const A& a, const B& b) {
        ++comparisons;
        return (a > b) - (a < b);
    }

    void reset() { *this = OpCounter{}; }
};

// ---------------------------------------------------------------------------
// Timing
// ---------------------------------------------------------------------------
using Clock = std::chrono::steady_clock;

class Timer {
public:
    Timer() : start_(Clock::now()) {}
    void restart() { start_ = Clock::now(); }
    double ms() const { return std::chrono::duration<double, std::milli>(Clock::now() - start_).count(); }
    double us() const { return std::chrono::duration<double, std::micro>(Clock::now() - start_).count(); }
    double ns() const { return std::chrono::duration<double, std::nano>(Clock::now() - start_).count(); }

private:
    Clock::time_point start_;
};

inline double median(std::vector<double> samples) {
    if (samples.empty()) return 0.0;
    std::sort(samples.begin(), samples.end());
    std::size_t mid = samples.size() / 2;
    return samples.size() % 2 ? samples[mid] : (samples[mid - 1] + samples[mid]) / 2.0;
}

// Milliseconds taken by one call of f().
template <class F>
double timeMs(F&& f) {
    Timer t;
    f();
    return t.ms();
}

// Median milliseconds over `runs` calls of f().
template <class F>
double medianMs(F&& f, int runs) {
    std::vector<double> samples;
    samples.reserve(static_cast<std::size_t>(runs));
    for (int i = 0; i < runs; ++i) samples.push_back(timeMs(f));
    return median(samples);
}

// ---------------------------------------------------------------------------
// Correctness checks
// ---------------------------------------------------------------------------
struct CheckTally {
    int passed = 0;
    int failed = 0;
};

inline CheckTally& tally() {
    static CheckTally t;
    return t;
}

// Records a check. Prints only failures, so normal output stays unchanged.
inline bool check(bool ok, const std::string& what) {
    if (ok) {
        ++tally().passed;
    } else {
        ++tally().failed;
        std::cerr << "[FAIL] " << what << '\n';
    }
    return ok;
}

// Prints the check tally and returns a process exit code (0 = all passed).
inline int summary() {
    const CheckTally& t = tally();
    std::cerr << "[harness] checks passed: " << t.passed << ", failed: " << t.failed << '\n';
    return t.failed == 0 ? 0 : 1;
}

inline void section(const std::string& title) {
    std::cout << '\n' << title << '\n';
}

}  // namespace harness
