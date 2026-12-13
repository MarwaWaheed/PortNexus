#include <algorithm>
#include <iomanip>
#include <iostream>
#include <string>
#include <vector>

#include "../../harness/harness.hpp"

struct Cargo {
    std::string name;
    double weight;
    double value;
};

enum class Rule {
    HighestRatio,
    HighestValue,
    LowestWeight
};

struct Load {
    std::string name;
    double weightTaken;
    double valueTaken;
};

struct Result {
    std::vector<Load> loads;
    double totalValue = 0.0;
};

Result loadCargo(std::vector<Cargo> cargo, double capacity, Rule rule) {
    // Assumes positive weights, nonnegative values, and capacity >= 0.
    std::sort(cargo.begin(), cargo.end(),
              [rule](const Cargo& a, const Cargo& b) {
                  switch (rule) {
                      case Rule::HighestRatio:
                          return a.value / a.weight > b.value / b.weight;
                      case Rule::HighestValue:
                          return a.value > b.value;
                      case Rule::LowestWeight:
                          return a.weight < b.weight;
                  }
                  return false;
              });

    Result result;
    double remaining = capacity;

    for (const Cargo& item : cargo) {
        if (remaining <= 0.0) {
            break;
        }

        double taken = std::min(item.weight, remaining);
        double fraction = taken / item.weight;
        double earned = fraction * item.value;

        result.loads.push_back({item.name, taken, earned});
        result.totalValue += earned;
        remaining -= taken;
    }

    return result;
}

void showResult(const char* label, const Result& result) {
    std::cout << "\n" << label << '\n';

    for (const Load& load : result.loads) {
        std::cout << "  " << load.name
                  << " | weight loaded = " << load.weightTaken
                  << " | value earned = " << load.valueTaken << '\n';
    }

    std::cout << "  Total value = " << result.totalValue << '\n';
}

void compareRules(const char* title, const std::vector<Cargo>& cargo,
                  double capacity) {
    std::cout << "\n" << title << " | Capacity = " << capacity << '\n';
    Result ratio = loadCargo(cargo, capacity, Rule::HighestRatio);
    Result value = loadCargo(cargo, capacity, Rule::HighestValue);
    Result light = loadCargo(cargo, capacity, Rule::LowestWeight);
    showResult("Highest value-to-weight ratio", ratio);
    showResult("Highest total value", value);
    showResult("Lowest weight", light);

    // The ratio rule is optimal for fractional loading, so it is never beaten.
    harness::check(ratio.totalValue + 1e-9 >= value.totalValue &&
                   ratio.totalValue + 1e-9 >= light.totalValue,
                   std::string(title) + ": ratio rule is optimal");
}

int main() {
    std::cout << std::fixed << std::setprecision(2);

    compareRules("Example 1: Highest total value fails",
                 {{"Wheat", 6, 54}, {"Crude oil", 10, 70}}, 10);

    compareRules("Example 2: Lowest weight fails",
                 {{"Wheat", 5, 5}, {"Fertilizer", 10, 100}}, 10);

    return harness::summary();
}
