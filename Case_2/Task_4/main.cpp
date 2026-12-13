#include <algorithm>
#include <cmath>
#include <cstdint>
#include <iomanip>
#include <iostream>
#include <vector>

#include "../../harness/harness.hpp"

struct Container {
    int id;
    int weight;
    int value;
};

struct Plan {
    int value = 0;
    unsigned int barge1 = 0;
    unsigned int barge2 = 0;
};

std::vector<Container> sortByRatio(std::vector<Container> items) {
    std::sort(items.begin(), items.end(),
              [](const Container& a, const Container& b) {
                  long long left = 1LL * a.value * b.weight;
                  long long right = 1LL * b.value * a.weight;

                  if (left != right) return left > right;
                  return a.id < b.id;
              });
    return items;
}

Plan sequentialGreedy(const std::vector<Container>& ranked,
                      int w1, int w2) {
    Plan result;

    for (const Container& item : ranked) {
        if (item.weight <= w1) {
            w1 -= item.weight;
            result.value += item.value;
            result.barge1 |= 1u << (item.id - 1);
        }
    }

    for (const Container& item : ranked) {
        unsigned int bit = 1u << (item.id - 1);
        if ((result.barge1 & bit) == 0 && item.weight <= w2) {
            w2 -= item.weight;
            result.value += item.value;
            result.barge2 |= bit;
        }
    }

    return result;
}

Plan exhaustiveSearch(const std::vector<Container>& items,
                      int w1, int w2) {
    Plan best;

    auto dfs = [&](auto&& self, std::size_t i, int left1, int left2,
                   Plan current) -> void {
        if (i == items.size()) {
            if (current.value > best.value) best = current;
            return;
        }

        const Container& item = items[i];
        unsigned int bit = 1u << (item.id - 1);

        // Option 1: Leave the container on the dock.
        self(self, i + 1, left1, left2, current);

        // Option 2: Load it onto Barge 1.
        if (item.weight <= left1) {
            Plan next = current;
            next.barge1 |= bit;
            next.value += item.value;
            self(self, i + 1, left1 - item.weight, left2, next);
        }

        // Option 3: Load it onto Barge 2.
        if (item.weight <= left2) {
            Plan next = current;
            next.barge2 |= bit;
            next.value += item.value;
            self(self, i + 1, left1, left2 - item.weight, next);
        }
    };

    dfs(dfs, 0, w1, w2, Plan{});
    return best;
}

long double fractionalBound(const std::vector<Container>& ranked,
                            int capacity) {
    long double value = 0;

    for (const Container& item : ranked) {
        if (capacity == 0) break;

        int taken = std::min(capacity, item.weight);
        value += static_cast<long double>(taken) * item.value / item.weight;
        capacity -= taken;
    }

    return value;
}

void printPlan(const char* label, const Plan& plan,
               const std::vector<Container>& items) {
    std::cout << label << " = " << plan.value << " | Barge 1:";
    for (const Container& item : items) {
        if (plan.barge1 & (1u << (item.id - 1))) {
            std::cout << " C" << item.id;
        }
    }

    std::cout << " | Barge 2:";
    for (const Container& item : items) {
        if (plan.barge2 & (1u << (item.id - 1))) {
            std::cout << " C" << item.id;
        }
    }
    std::cout << '\n';
}

void showExample(const char* title, const std::vector<Container>& items,
                 int w1, int w2) {
    auto ranked = sortByRatio(items);

    std::cout << "\n" << title << " | W1 = " << w1
              << " | W2 = " << w2 << '\n';
    printPlan("Greedy", sequentialGreedy(ranked, w1, w2), items);
    printPlan("Optimum", exhaustiveSearch(items, w1, w2), items);
    std::cout << "Fractional upper bound = "
              << fractionalBound(ranked, w1 + w2) << '\n';
}

int randomInRange(std::uint32_t& state, int low, int high) {
    state ^= state << 13;
    state ^= state >> 17;
    state ^= state << 5;
    return low + static_cast<int>(state % (high - low + 1));
}

// Gap buckets used for the distribution plots: 0, (0,5], (5,10], (10,20], (20,30], >30 percent.
const char* const kBuckets[] = {"0", "0-5", "5-10", "10-20", "20-30", ">30"};
int bucketOf(double gap) {
    if (gap <= 1e-9) return 0;
    if (gap <= 5) return 1;
    if (gap <= 10) return 2;
    if (gap <= 20) return 3;
    if (gap <= 30) return 4;
    return 5;
}

int main() {
    std::cout << std::fixed << std::setprecision(2);

    showExample("Greedy fails, bound is tight",
                {{1, 4, 12}, {2, 6, 15}, {3, 4, 8}}, 6, 4);

    showExample("Bound is loose",
                {{1, 3, 3}, {2, 3, 3}, {3, 3, 3}}, 5, 5);

    constexpr int trials = 200;
    constexpr int n = 12;
    std::uint32_t seed = 2406;
    int greedyHits = 0;
    int tightBounds = 0;

    long double sumGreedy = 0, sumOptimum = 0, sumBound = 0;
    long double sumGreedyGap = 0, sumBoundExcess = 0;
    long double maxGreedyGap = 0, maxBoundExcess = 0;
    int greedyBuckets[6] = {}, boundBuckets[6] = {};

    for (int trial = 0; trial < trials; ++trial) {
        int w1 = randomInRange(seed, 15, 45);
        int w2 = randomInRange(seed, 15, 45);
        std::vector<Container> items;

        for (int id = 1; id <= n; ++id) {
            int weight = randomInRange(seed, 1, 20);
            int value = randomInRange(seed, 1, 100);
            items.push_back({id, weight, value});
        }

        auto ranked = sortByRatio(items);
        int greedy = sequentialGreedy(ranked, w1, w2).value;
        int optimum = exhaustiveSearch(items, w1, w2).value;
        long double bound = fractionalBound(ranked, w1 + w2);

        if (!harness::check(greedy <= optimum && bound + 1e-9L >= optimum,
                            "greedy <= optimum <= fractional bound")) {
            std::cerr << "Comparison check failed.\n";
            return 1;
        }

        if (greedy == optimum) ++greedyHits;
        if (std::abs(bound - optimum) < 1e-9L) ++tightBounds;

        sumGreedy += greedy;
        sumOptimum += optimum;
        sumBound += bound;

        if (optimum > 0) {
            long double greedyGap = 100.0L * (optimum - greedy) / optimum;
            long double boundExcess = 100.0L * (bound - optimum) / optimum;
            sumGreedyGap += greedyGap;
            sumBoundExcess += boundExcess;
            maxGreedyGap = std::max(maxGreedyGap, greedyGap);
            maxBoundExcess = std::max(maxBoundExcess, boundExcess);
            ++greedyBuckets[bucketOf(static_cast<double>(greedyGap))];
            ++boundBuckets[bucketOf(static_cast<double>(boundExcess))];
        }
    }

    std::cout << "\nRandom instances: " << trials
              << "\nAverage greedy value: " << sumGreedy / trials
              << "\nAverage optimum: " << sumOptimum / trials
              << "\nAverage upper bound: " << sumBound / trials
              << "\nGreedy optimal: " << greedyHits << '/' << trials
              << "\nTight upper bounds: " << tightBounds << '/' << trials
              << "\nAverage greedy gap: " << sumGreedyGap / trials << '%'
              << "\nMaximum greedy gap: " << maxGreedyGap << '%'
              << "\nAverage bound excess: " << sumBoundExcess / trials << '%'
              << "\nMaximum bound excess: " << maxBoundExcess << "%\n";

    std::cout << "\ngap_bucket,greedy_below_optimum,bound_above_optimum\n";
    for (int b = 0; b < 6; ++b)
        std::cout << kBuckets[b] << ',' << greedyBuckets[b] << ',' << boundBuckets[b] << '\n';

    return harness::summary();
}
