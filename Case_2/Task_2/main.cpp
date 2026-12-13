#include <algorithm>
#include <cmath>
#include <cstdint>
#include <iomanip>
#include <iostream>
#include <string>
#include <vector>

#include "../../harness/harness.hpp"

struct Cargo {
    std::string name;
    long double weight;
    long double value;
};

struct Solution {
    long double totalValue = -1;
    long double remainingAfterContainers = 0;
    std::uint64_t containerMask = 0;
    std::uint64_t validSubsets = 0;
};

void sortByRatio(std::vector<Cargo>& bulk) {
    std::sort(bulk.begin(), bulk.end(), [](const Cargo& a, const Cargo& b) {
        return a.value * b.weight > b.value * a.weight;
    });
}

long double fillNaive(const std::vector<Cargo>& bulk,
                      long double remaining) {
    long double value = 0;

    for (const Cargo& lot : bulk) {
        long double taken = std::min(remaining, lot.weight);
        value += (taken / lot.weight) * lot.value;
        remaining -= taken;
    }
    return value;
}

struct BulkPrefixes {
    std::vector<long double> weight;
    std::vector<long double> value;

    explicit BulkPrefixes(const std::vector<Cargo>& bulk)
        : weight(bulk.size() + 1, 0), value(bulk.size() + 1, 0) {
        for (std::size_t i = 0; i < bulk.size(); ++i) {
            weight[i + 1] = weight[i] + bulk[i].weight;
            value[i + 1] = value[i] + bulk[i].value;
        }
    }

    long double fill(const std::vector<Cargo>& bulk,
                     long double remaining) const {
        // Find the largest prefix whose total weight fits.
        auto firstTooHeavy = std::upper_bound(
            weight.begin(), weight.end(), remaining);
        std::size_t j = static_cast<std::size_t>(
            firstTooHeavy - weight.begin() - 1);

        if (j == bulk.size()) {
            return value[j];
        }

        long double spaceForNext = remaining - weight[j];
        return value[j] + (spaceForNext / bulk[j].weight) * bulk[j].value;
    }
};

template <typename FillBulk>
Solution solveExact(const std::vector<Cargo>& containers,
                    long double capacity, FillBulk fillBulk) {
    // The mask stores one bit per container. Use at most 64 containers.
    Solution best;

    auto dfs = [&](auto&& self, std::size_t i, long double remaining,
                   long double containerValue, std::uint64_t mask) -> void {
        if (i == containers.size()) {
            ++best.validSubsets;
            long double total = containerValue + fillBulk(remaining);

            if (total > best.totalValue) {
                best.totalValue = total;
                best.remainingAfterContainers = remaining;
                best.containerMask = mask;
            }
            return;
        }

        // Skip container i.
        self(self, i + 1, remaining, containerValue, mask);

        // Take container i only if it fits.
        const Cargo& item = containers[i];
        if (item.weight <= remaining) {
            self(self, i + 1, remaining - item.weight,
                 containerValue + item.value,
                 mask | (std::uint64_t{1} << i));
        }
    };

    dfs(dfs, 0, capacity, 0, 0);
    return best;
}

void printSolution(const char* title, const Solution& result,
                   const std::vector<Cargo>& containers,
                   const std::vector<Cargo>& bulk) {
    std::cout << "\n" << title
              << "\nValid subsets: " << result.validSubsets
              << "\nSelected containers:\n";

    for (std::size_t i = 0; i < containers.size(); ++i) {
        if ((result.containerMask >> i) & 1) {
            std::cout << "  " << containers[i].name << '\n';
        }
    }

    std::cout << "Bulk loading:\n";
    long double remaining = result.remainingAfterContainers;

    for (const Cargo& lot : bulk) {
        if (remaining <= 0) break;

        long double taken = std::min(remaining, lot.weight);
        std::cout << "  " << lot.name << ": " << taken
                  << " weight units\n";
        remaining -= taken;
    }

    std::cout << "Total value: " << result.totalValue << '\n';
}

int main() {
    const long double capacity = 15;

    const std::vector<Cargo> containers = {
        {"ISO-A", 6, 46},
        {"ISO-B", 9, 50}
    };

    std::vector<Cargo> bulk = {
        {"Wheat", 5, 35},
        {"Crude oil", 10, 40},
        {"Fertilizer", 5, 15}
    };

    sortByRatio(bulk);

    Solution naive = solveExact(containers, capacity,
        [&bulk](long double remaining) {
            return fillNaive(bulk, remaining);
        });

    BulkPrefixes prefixes(bulk);
    Solution optimized = solveExact(containers, capacity,
        [&bulk, &prefixes](long double remaining) {
            return prefixes.fill(bulk, remaining);
        });

    std::cout << std::fixed << std::setprecision(2);
    printSolution("Version 1: Naive", naive, containers, bulk);
    printSolution("Version 2: Optimized", optimized, containers, bulk);

    harness::check(naive.containerMask == optimized.containerMask &&
                   std::fabs(static_cast<double>(naive.totalValue - optimized.totalValue)) < 1e-9,
                   "naive and prefix-sum versions find the same optimum");

    return harness::summary();
}
