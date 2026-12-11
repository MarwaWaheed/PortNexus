#include <algorithm>
#include <chrono>
#include <iomanip>
#include <iostream>
#include <iterator>
#include <vector>

using Ledger = std::vector<int>;
using Clock = std::chrono::steady_clock;

struct Stats {
    long long comparisons = 0;
    long long shifts = 0;

    bool less(int a, int b) {
        ++comparisons;
        return a < b;
    }
};

// A. Append the batch and sort the entire ledger.
void appendAndSort(Ledger& ledger, const Ledger& batch, Stats& stats) {
    ledger.insert(ledger.end(), batch.begin(), batch.end());
    std::sort(ledger.begin(), ledger.end(),
              [&stats](int a, int b) {
                  return stats.less(a, b);
              });
}

// B. Merge two sorted lists into a new ledger.
Ledger mergeTwoPointers(const Ledger& ledger, const Ledger& batch,
                        Stats& stats) {
    Ledger result;
    result.reserve(ledger.size() + batch.size());

    std::size_t i = 0;
    std::size_t j = 0;

    while (i < ledger.size() && j < batch.size()) {
        if (stats.less(batch[j], ledger[i])) {
            result.push_back(batch[j++]);
        } else {
            result.push_back(ledger[i++]);
        }
    }

    result.insert(result.end(), ledger.begin() + i, ledger.end());
    result.insert(result.end(), batch.begin() + j, batch.end());
    return result;
}

// C. Find each insertion position by binary search, then shift.
void binaryInsertion(Ledger& ledger, const Ledger& batch, Stats& stats) {
    for (int id : batch) {
        std::size_t lo = 0;
        std::size_t hi = ledger.size();

        while (lo < hi) {
            std::size_t mid = lo + (hi - lo) / 2;

            if (stats.less(id, ledger[mid])) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }

        // Items from lo to the end must move one position right.
        stats.shifts += static_cast<long long>(ledger.size() - lo);
        ledger.insert(ledger.begin() + lo, id);
    }
}

void experiment(const Ledger& original, const Ledger& batch,
                const char* scenario) {
    Ledger expected;
    std::merge(original.begin(), original.end(),
               batch.begin(), batch.end(),
               std::back_inserter(expected));

    std::cout << "\n" << scenario
              << " | n = " << original.size()
              << " | m = " << batch.size() << '\n';

    const char* names[] = {
        "A. Append and sort",
        "B. Two-pointer merge",
        "C. Binary insertion"
    };

    for (int method = 0; method < 3; ++method) {
        double times[3];
        Stats stats;
        bool correct = true;

        for (double& time : times) {
            Ledger working;
            Ledger merged;

            if (method != 1) {
                working = original;
                working.reserve(original.size() + batch.size());
            }

            stats = Stats{};
            auto start = Clock::now();

            if (method == 0) {
                appendAndSort(working, batch, stats);
            } else if (method == 1) {
                merged = mergeTwoPointers(original, batch, stats);
            } else {
                binaryInsertion(working, batch, stats);
            }

            auto stop = Clock::now();
            time = std::chrono::duration<double, std::milli>(
                stop - start).count();

            const Ledger& result = method == 1 ? merged : working;
            correct = correct && (result == expected);
        }

        std::sort(times, times + 3);

        std::cout << names[method]
                  << " | comparisons = " << stats.comparisons;
        if (method == 2) {
            std::cout << " | shifts = " << stats.shifts;
        }
        std::cout << " | median = " << std::fixed
                  << std::setprecision(3) << times[1] << " ms"
                  << " | " << (correct ? "OK" : "ERROR") << '\n';
    }
}

int main() {
    constexpr int n = 10000;

    Ledger ledger;
    for (int i = 0; i < n; ++i) {
        ledger.push_back(2 * i);
    }

    for (int m : {5, 100, n}) {
        Ledger interleaved;
        Ledger atEnd;

        for (int i = 0; i < m; ++i) {
            interleaved.push_back(2 * (i * n / m) + 1);
            atEnd.push_back(2 * n + i);
        }

        experiment(ledger, interleaved, "Interleaved IDs");
        experiment(ledger, atEnd, "Batch at end");
    }
}