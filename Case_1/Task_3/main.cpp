#include <algorithm>
#include <chrono>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <numeric>
#include <random>
#include <vector>

#include "../../harness/harness.hpp"

using Registry = std::vector<int>;
using Clock = std::chrono::steady_clock;

// Key comparisons and recursive calls are tracked by the shared harness.
using Stats = harness::OpCounter;

// One logical comparison between a registry ID and the target.
int compareKey(int id, int target, Stats* stats) {
    if (stats) {
        ++stats->comparisons;
    }
    return (id > target) - (id < target);
}

int linearSearch(const Registry& ids, int target, Stats* stats) {
    for (int i = 0; i < static_cast<int>(ids.size()); ++i) {
        if (compareKey(ids[i], target, stats) == 0) {
            return i;
        }
    }
    return -1;
}

int iterativeBinary(const Registry& ids, int target, Stats* stats) {
    int lo = 0;
    int hi = static_cast<int>(ids.size()) - 1;

    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        int order = compareKey(ids[mid], target, stats);

        if (order == 0) return mid;
        if (order < 0) {
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    return -1;
}

int recursiveRange(const Registry& ids, int target,
                   int lo, int hi, Stats* stats) {
    if (stats) {
        ++stats->calls;
    }
    if (lo > hi) {
        return -1;
    }

    int mid = lo + (hi - lo) / 2;
    int order = compareKey(ids[mid], target, stats);

    if (order == 0) return mid;
    if (order < 0) {
        return recursiveRange(ids, target, mid + 1, hi, stats);
    }
    return recursiveRange(ids, target, lo, mid - 1, stats);
}

int recursiveBinary(const Registry& ids, int target, Stats* stats) {
    return recursiveRange(
        ids, target, 0, static_cast<int>(ids.size()) - 1, stats);
}

void showCounts(const Registry& ids, int target) {
    Stats linear, iterative, recursive;
    int l = linearSearch(ids, target, &linear);
    int i = iterativeBinary(ids, target, &iterative);
    int r = recursiveBinary(ids, target, &recursive);

    std::cout << target << ',' << linear.comparisons
              << ',' << iterative.comparisons
              << ',' << recursive.comparisons
              << ',' << recursive.calls
              << ',' << (l == i && i == r ? "OK" : "ERROR") << '\n';
    harness::check(l == i && i == r, "all three searches agree");
}

using Search = int (*)(const Registry&, int, Stats*);
volatile long long benchmarkSink = 0;

double timeQueries(Search search, const Registry& ids, int q) {
    Search volatile run = search;
    int firstMissing = 2 * static_cast<int>(ids.size());
    long long sum = 0;

    auto start = Clock::now();
    for (int i = 0; i < q; ++i) {
        sum += run(ids, firstMissing + i, nullptr);
    }
    auto stop = Clock::now();

    benchmarkSink = sum;
    return std::chrono::duration<double, std::milli>(stop - start).count();
}

double median(double a, double b, double c) {
    return harness::median({a, b, c});
}

double medianQueryTime(Search search, const Registry& ids, int q) {
    double a = timeQueries(search, ids, q);
    double b = timeQueries(search, ids, q);
    double c = timeQueries(search, ids, q);
    return median(a, b, c);
}

int main() {
    Registry small = {10, 20, 30, 40, 50, 60, 70, 80};
    std::cout << "target,linear_cmp,iterative_cmp,recursive_cmp,calls,check\n";
    for (int target : {40, 80, 85, 5}) {
        showCounts(small, target);
    }

    constexpr int n = 1000000;
    Registry unsorted(n);
    std::iota(unsorted.begin(), unsorted.end(), 0);
    for (int& id : unsorted) {
        id *= 2;
    }

    std::mt19937 rng(201);
    std::shuffle(unsorted.begin(), unsorted.end(), rng);

    Registry sorted;
    double sortTimes[3];
    for (double& time : sortTimes) {
        sorted = unsorted;
        auto start = Clock::now();
        std::sort(sorted.begin(), sorted.end());
        auto stop = Clock::now();
        time = std::chrono::duration<double, std::milli>(stop - start).count();
    }

    int missing = 2 * n;
    Stats linear, iterative, recursive;
    linearSearch(unsorted, missing, &linear);
    iterativeBinary(sorted, missing, &iterative);
    recursiveBinary(sorted, missing, &recursive);

    std::cout << "\nN = " << n << ", missing target\n"
              << "Linear comparisons: " << linear.comparisons << '\n'
              << "Iterative comparisons: " << iterative.comparisons << '\n'
              << "Recursive comparisons: " << recursive.comparisons << '\n'
              << "Recursive calls: " << recursive.calls << '\n';

    // Comparison-count model: sorting costs about n log2 n comparisons,
    // each linear query L comparisons and each binary query B comparisons.
    double sortCost = n * std::log2(static_cast<double>(n));
    long long qTheory = static_cast<long long>(std::floor(
        sortCost / static_cast<double>(linear.comparisons - iterative.comparisons))) + 1;
    std::cout << "Theoretical break-even q (comparison counts): " << qTheory << '\n';

    double s = median(sortTimes[0], sortTimes[1], sortTimes[2]);
    double l = medianQueryTime(linearSearch, unsorted, 30) / 30;
    double bi = medianQueryTime(iterativeBinary, sorted, 100000) / 100000;
    double br = medianQueryTime(recursiveBinary, sorted, 100000) / 100000;

    std::cout << std::fixed << std::setprecision(6)
              << "\nSort once (ms): " << s
              << "\nLinear per query (ms): " << l
              << "\nIterative binary per query (ms): " << bi
              << "\nRecursive binary per query (ms): " << br << '\n';

    if (l <= bi) {
        std::cout << "No iterative break-even in this timing model.\n";
        return 0;
    }

    int q0 = static_cast<int>(std::floor(s / (l - bi))) + 1;
    std::cout << "\nEstimated iterative break-even q: " << q0
              << "\nq,linear_total_ms,sort_plus_iterative_ms\n";

    for (int q : {std::max(1, q0 / 2), q0, 2 * q0}) {
        double linearTotal = medianQueryTime(linearSearch, unsorted, q);
        double binaryTotal = s + medianQueryTime(iterativeBinary, sorted, q);
        std::cout << q << ',' << linearTotal << ',' << binaryTotal << '\n';
    }

    return harness::summary();
}
