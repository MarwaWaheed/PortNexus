#include <algorithm>
#include <chrono>
#include <iomanip>
#include <iostream>
#include <numeric>
#include <random>
#include <string>
#include <vector>

#include "../../harness/harness.hpp"

struct Vessel {
    std::string name;
    int penalty;
    int tonnage;  // Must be positive
};

using Manifest = std::vector<Vessel>;

// Counts every vessel comparison through the shared harness counter.
struct Counter : harness::OpCounter {
    int operator()(const Vessel& a, const Vessel& b) {
        ++comparisons;
        long long left = 1LL * a.penalty * b.tonnage;
        long long right = 1LL * b.penalty * a.tonnage;
        return (left > right) - (left < right);
    }
};

Manifest insertionSort(Manifest a, Counter& cmp) {
    for (int i = 1; i < static_cast<int>(a.size()); ++i) {
        Vessel vessel = a[i];
        int j = i;
        while (j > 0 && cmp(a[j - 1], vessel) < 0) {
            a[j] = a[j - 1];
            --j;
        }
        a[j] = vessel;
    }
    return a;
}

Manifest selectionSort(Manifest a, Counter& cmp) {
    int n = static_cast<int>(a.size());
    for (int i = 0; i + 1 < n; ++i) {
        int highest = i;
        for (int j = i + 1; j < n; ++j) {
            if (cmp(a[j], a[highest]) > 0) {
                highest = j;
            }
        }
        std::swap(a[i], a[highest]);
    }
    return a;
}

Manifest mergeRuns(const Manifest& left, const Manifest& right,
                   Counter& cmp) {
    Manifest result;
    result.reserve(left.size() + right.size());

    std::size_t i = 0;
    std::size_t j = 0;
    while (i < left.size() && j < right.size()) {
        if (cmp(left[i], right[j]) >= 0) {
            result.push_back(left[i++]);
        } else {
            result.push_back(right[j++]);
        }
    }
    result.insert(result.end(), left.begin() + i, left.end());
    result.insert(result.end(), right.begin() + j, right.end());
    return result;
}

Manifest mergeSort(Manifest a, Counter& cmp) {
    if (a.size() < 2) {
        return a;
    }
    auto mid = a.begin() + a.size() / 2;
    Manifest left = mergeSort(Manifest(a.begin(), mid), cmp);
    Manifest right = mergeSort(Manifest(mid, a.end()), cmp);
    return mergeRuns(left, right, cmp);
}

int medianPivot(const Manifest& a, int lo, int hi,
                Counter& cmp, std::mt19937& rng) {
    // Draw three distinct indices without replacement.
    int x = std::uniform_int_distribution<int>(lo, hi)(rng);
    int y = std::uniform_int_distribution<int>(lo, hi - 1)(rng);
    if (y >= x) {
        ++y;
    }

    int z = std::uniform_int_distribution<int>(lo, hi - 2)(rng);
    if (z >= std::min(x, y)) {
        ++z;
    }
    if (z >= std::max(x, y)) {
        ++z;
    }

    // Order the three sampled indices by ratio in exactly three comparisons.
    if (cmp(a[x], a[y]) < 0) std::swap(x, y);
    if (cmp(a[y], a[z]) < 0) std::swap(y, z);
    if (cmp(a[x], a[y]) < 0) std::swap(x, y);
    return y;
}

void quickRange(Manifest& a, int lo, int hi,
                Counter& cmp, std::mt19937& rng) {
    while (lo < hi) {
        if (hi == lo + 1) {
            if (cmp(a[lo], a[hi]) < 0) {
                std::swap(a[lo], a[hi]);
            }
            return;
        }

        int pivotIndex = medianPivot(a, lo, hi, cmp, rng);
        std::swap(a[pivotIndex], a[hi]);
        const Vessel& pivot = a[hi];

        int greaterEnd = lo;
        int current = lo;
        int lowerStart = hi;
        while (current < lowerStart) {
            int order = cmp(a[current], pivot);
            if (order > 0) {
                std::swap(a[greaterEnd++], a[current++]);
            } else if (order < 0) {
                std::swap(a[current], a[--lowerStart]);
            } else {
                ++current;
            }
        }
        std::swap(a[lowerStart], a[hi]);

        // Recurse on the smaller side to bound the call stack.
        if (greaterEnd - lo < hi - lowerStart) {
            quickRange(a, lo, greaterEnd - 1, cmp, rng);
            lo = lowerStart + 1;
        } else {
            quickRange(a, lowerStart + 1, hi, cmp, rng);
            hi = greaterEnd - 1;
        }
    }
}

Manifest quickSort(Manifest a, Counter& cmp) {
    std::mt19937 rng(201);
    quickRange(a, 0, static_cast<int>(a.size()) - 1, cmp, rng);
    return a;
}

Manifest adaptiveSort(Manifest a, Counter& cmp) {
    if (a.empty()) {
        return a;
    }

    std::vector<Manifest> runs;
    std::size_t start = 0;
    for (std::size_t i = 1; i < a.size(); ++i) {
        if (cmp(a[i - 1], a[i]) < 0) {
            runs.emplace_back(a.begin() + start, a.begin() + i);
            start = i;
        }
    }
    if (runs.empty()) {
        return a;  // The whole manifest is already sorted.
    }
    runs.emplace_back(a.begin() + start, a.end());

    while (runs.size() > 1) {
        std::vector<Manifest> next;
        next.reserve((runs.size() + 1) / 2);

        for (std::size_t i = 0; i + 1 < runs.size(); i += 2) {
            next.push_back(mergeRuns(runs[i], runs[i + 1], cmp));
        }
        if (runs.size() % 2 == 1) {
            next.push_back(std::move(runs.back()));
        }
        runs = std::move(next);
    }
    return std::move(runs.front());
}

// Hybrid merge sort: ranges of at most `threshold` vessels are finished with
// insertion sort, larger ranges are split and merged. threshold = 1 is plain merge sort.
void hybridRange(Manifest& a, Manifest& buf, int lo, int hi, int threshold, Counter& cmp) {
    if (hi - lo + 1 <= threshold) {
        for (int i = lo + 1; i <= hi; ++i) {
            Vessel vessel = a[i];
            int j = i;
            while (j > lo && cmp(a[j - 1], vessel) < 0) { a[j] = a[j - 1]; --j; }
            a[j] = vessel;
        }
        return;
    }
    int mid = lo + (hi - lo) / 2;
    hybridRange(a, buf, lo, mid, threshold, cmp);
    hybridRange(a, buf, mid + 1, hi, threshold, cmp);
    if (cmp(a[mid], a[mid + 1]) >= 0) return;  // adaptive check: halves already in order
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi) buf[k++] = cmp(a[i], a[j]) >= 0 ? a[i++] : a[j++];
    while (i <= mid) buf[k++] = a[i++];
    while (j <= hi) buf[k++] = a[j++];
    for (int t = lo; t <= hi; ++t) a[t] = buf[t];
}

Manifest hybridSort(Manifest a, Counter& cmp, int threshold) {
    if (a.size() < 2) return a;
    Manifest buf(a.size());
    hybridRange(a, buf, 0, static_cast<int>(a.size()) - 1, threshold, cmp);
    return a;
}

void thresholdExperiment(const std::string& label, const Manifest& input) {
    std::cout << "\nHybrid threshold: " << label << " (n = " << input.size() << ")\n"
              << "threshold,comparisons,median_ms\n";
    for (int threshold : {1, 4, 8, 16, 24, 32, 48, 64, 128}) {
        Counter cmp;
        std::vector<double> times;
        Manifest result;
        for (int rep = 0; rep < 11; ++rep) {
            Counter c;
            harness::Timer timer;
            result = hybridSort(input, c, threshold);
            times.push_back(timer.ms());
            cmp = c;
        }
        std::sort(times.begin(), times.end());
        Counter check;
        bool sorted = std::is_sorted(result.begin(), result.end(),
            [&check](const Vessel& x, const Vessel& y) { return check(x, y) > 0; });
        harness::check(sorted, label + ": hybrid threshold " + std::to_string(threshold) + " sorts correctly");
        std::cout << threshold << ',' << cmp.comparisons << ','
                  << std::fixed << std::setprecision(3) << times[times.size() / 2] << '\n';
    }
}

Manifest makeManifest(const std::vector<int>& ratios) {
    Manifest a;
    for (std::size_t i = 0; i < ratios.size(); ++i) {
        int tonnage = static_cast<int>(i) + 1;
        a.push_back({"V" + std::to_string(tonnage),
                     ratios[i] * tonnage, tonnage});
    }
    return a;
}

void experiment(const std::string& label, const Manifest& input) {
    using Sort = Manifest (*)(Manifest, Counter&);
    const struct {
        const char* name;
        Sort run;
    } methods[] = {
        {"Insertion", insertionSort},
        {"Selection", selectionSort},
        {"Merge", mergeSort},
        {"Quick", quickSort},
        {"Adaptive", adaptiveSort}
    };

    std::cout << "\n" << label << " (N = " << input.size() << ")\n";
    for (const auto& method : methods) {
        Counter cmp;
        harness::Timer timer;
        Manifest result = method.run(input, cmp);
        double ms = timer.ms();

        Counter check;
        bool sorted = std::is_sorted(
            result.begin(), result.end(),
            [&check](const Vessel& a, const Vessel& b) {
                return check(a, b) > 0;
            });

        harness::check(sorted, label + ": " + method.name + " sorts correctly");
        std::cout << std::setw(10) << method.name
                  << std::setw(12) << cmp.comparisons << " comparisons  "
                  << std::fixed << std::setprecision(3)
                  << ms << " ms  " << (sorted ? "OK" : "ERROR") << '\n';
    }
}

int main() {
    experiment("Small sorted", makeManifest({4, 3, 2, 1}));
    experiment("Small mixed", makeManifest({3, 1, 4, 2}));
    experiment("Small reverse", makeManifest({1, 2, 3, 4}));
    experiment("Equal ratios", makeManifest({3, 3, 3, 3, 3}));

    std::vector<int> sorted(1000);
    std::iota(sorted.rbegin(), sorted.rend(), 1);

    auto random = sorted;
    std::mt19937 rng(201);
    std::shuffle(random.begin(), random.end(), rng);

    auto nearly = sorted;
    std::swap(nearly.front(), nearly.back());

    auto reverse = sorted;
    std::reverse(reverse.begin(), reverse.end());

    experiment("Sorted", makeManifest(sorted));
    experiment("Random", makeManifest(random));
    experiment("Two vessels out of place", makeManifest(nearly));
    experiment("Reverse", makeManifest(reverse));

    // Hybrid threshold tuning on a large manifest.
    std::mt19937 big(2011);
    std::uniform_int_distribution<int> penalty(1, 1000000), tons(1, 1000);
    Manifest large(100000);
    for (std::size_t i = 0; i < large.size(); ++i)
        large[i] = {"V" + std::to_string(i + 1), penalty(big), tons(big)};
    thresholdExperiment("random", large);

    Counter ordering;
    Manifest nearlyLarge = large;
    std::sort(nearlyLarge.begin(), nearlyLarge.end(),
              [&ordering](const Vessel& x, const Vessel& y) { return ordering(x, y) > 0; });
    std::uniform_int_distribution<int> pos(0, static_cast<int>(nearlyLarge.size()) - 1);
    for (int s = 0; s < 50; ++s) std::swap(nearlyLarge[pos(big)], nearlyLarge[pos(big)]);
    thresholdExperiment("nearly sorted, 50 swaps", nearlyLarge);

    return harness::summary();
}
