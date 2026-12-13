#include <algorithm>
#include <cstdint>
#include <iomanip>
#include <iostream>
#include <vector>

#include "../../harness/harness.hpp"

struct Container {
    int weight;
    int value;
    int id;
};

int ratioGreedy(std::vector<Container> cargo, int capacity) {
    std::sort(cargo.begin(), cargo.end(),
              [](const Container& a, const Container& b) {
                  long long left = 1LL * a.value * b.weight;
                  long long right = 1LL * b.value * a.weight;

                  if (left != right) {
                      return left > right;
                  }
                  return a.id < b.id;
              });

    int totalValue = 0;

    for (const Container& item : cargo) {
        if (item.weight <= capacity) {
            capacity -= item.weight;
            totalValue += item.value;
        }
    }

    return totalValue;
}

int exhaustiveSearch(const std::vector<Container>& cargo, int capacity) {
    int n = static_cast<int>(cargo.size());
    unsigned int subsetCount = 1u << n;
    int best = 0;

    for (unsigned int mask = 0; mask < subsetCount; ++mask) {
        int weight = 0;
        int value = 0;

        for (int i = 0; i < n; ++i) {
            if (mask & (1u << i)) {
                weight += cargo[i].weight;
                value += cargo[i].value;
            }
        }

        if (weight <= capacity) {
            best = std::max(best, value);
        }
    }

    return best;
}

// A fixed 32-bit generator so the experiment is reproducible.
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
    const std::vector<Container> example = {
        {10, 60, 1},
        {20, 100, 2},
        {30, 120, 3}
    };

    std::cout << "Three-container example (W = 50)\n";
    std::cout << "0/1 greedy: " << ratioGreedy(example, 50) << '\n';
    std::cout << "0/1 optimum: " << exhaustiveSearch(example, 50) << '\n';

    constexpr int trials = 500;
    constexpr int n = 12;
    std::uint32_t seed = 2026;

    int optimalHits = 0;
    double gapSum = 0.0;
    double maxGap = -1.0;
    int worstTrial = 0;
    int worstCapacity = 0;
    int worstGreedy = 0;
    int worstOptimum = 0;
    int buckets[6] = {};

    for (int trial = 1; trial <= trials; ++trial) {
        int capacity = randomInRange(seed, 20, 100);
        std::vector<Container> cargo;
        cargo.reserve(n);

        for (int id = 1; id <= n; ++id) {
            int weight = randomInRange(seed, 1, 30);
            int value = randomInRange(seed, 1, 100);
            cargo.push_back({weight, value, id});
        }

        int greedy = ratioGreedy(cargo, capacity);
        int optimum = exhaustiveSearch(cargo, capacity);
        harness::check(greedy <= optimum, "greedy never beats the exhaustive optimum");

        if (greedy == optimum) {
            ++optimalHits;
        }

        double gap = 0.0;
        if (optimum > 0) {
            gap = 100.0 * (optimum - greedy) / optimum;
        }
        gapSum += gap;
        ++buckets[bucketOf(gap)];

        if (gap > maxGap) {
            maxGap = gap;
            worstTrial = trial;
            worstCapacity = capacity;
            worstGreedy = greedy;
            worstOptimum = optimum;
        }
    }

    std::cout << std::fixed << std::setprecision(2);
    std::cout << "\nRandom instances: " << trials << '\n';
    std::cout << "Optimal hits: " << optimalHits << '\n';
    std::cout << "Optimal hit rate: "
              << 100.0 * optimalHits / trials << "%\n";
    std::cout << "Average gap: " << gapSum / trials << "%\n";
    std::cout << "Maximum gap: " << maxGap << "%\n";
    std::cout << "Worst trial: " << worstTrial
              << " | W = " << worstCapacity
              << " | greedy = " << worstGreedy
              << " | optimum = " << worstOptimum << '\n';

    std::cout << "\ngap_bucket,instances\n";
    for (int b = 0; b < 6; ++b) std::cout << kBuckets[b] << ',' << buckets[b] << '\n';

    return harness::summary();
}
