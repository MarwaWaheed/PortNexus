#include <algorithm>
#include <chrono>
#include <iomanip>
#include <iostream>
#include <random>
#include <string>
#include <vector>

#include "../../harness/harness.hpp"

using Codes = std::vector<std::string>;
using Detector = bool (*)(const Codes&);

bool bruteForce(const Codes& codes) {
    for (std::size_t i = 0; i < codes.size(); ++i) {
        for (std::size_t j = i + 1; j < codes.size(); ++j) {
            if (codes[i] == codes[j]) {
                return true;
            }
        }
    }
    return false;
}

bool sortThenScan(const Codes& codes) {
    if (codes.size() < 2) {
        return false;
    }

    Codes sorted = codes;
    std::sort(sorted.begin(), sorted.end());

    for (std::size_t i = 1; i < sorted.size(); ++i) {
        if (sorted[i - 1] == sorted[i]) {
            return true;
        }
    }
    return false;
}

Codes makeUniqueCodes(int n) {
    Codes codes;
    codes.reserve(n);

    for (int i = 0; i < n; ++i) {
        codes.push_back("MSCU" + std::to_string(1000000 + i));
    }

    std::mt19937 rng(201);
    std::shuffle(codes.begin(), codes.end(), rng);
    return codes;
}

volatile int benchmarkSink = 0;

double timePerCall(Detector detector, const Codes& codes, int repeats) {
    // Keep each call observable to the optimizer during the benchmark.
    Detector volatile call = detector;
    int hits = 0;
    auto start = std::chrono::steady_clock::now();

    for (int i = 0; i < repeats; ++i) {
        hits += call(codes);
    }

    auto stop = std::chrono::steady_clock::now();
    benchmarkSink = hits;

    return std::chrono::duration<double, std::nano>(stop - start).count()
           / repeats;
}

struct Row {
    int n;
    double bruteNs;
    double sortNs;
};

Row measure(int n) {
    const Codes codes = makeUniqueCodes(n);
    int repeats = std::clamp(1000000 / (n * n), 20, 10000);
    double brute[7];
    double sorted[7];

    for (int trial = 0; trial < 7; ++trial) {
        if (trial % 2 == 0) {
            brute[trial] = timePerCall(bruteForce, codes, repeats);
            sorted[trial] = timePerCall(sortThenScan, codes, repeats);
        } else {
            sorted[trial] = timePerCall(sortThenScan, codes, repeats);
            brute[trial] = timePerCall(bruteForce, codes, repeats);
        }
    }

    std::sort(brute, brute + 7);
    std::sort(sorted, sorted + 7);
    return {n, brute[3], sorted[3]};
}

int main() {
    for (Detector detect : {bruteForce, sortThenScan}) {
        harness::check(!detect({}), "empty manifest has no duplicate");
        harness::check(!detect({"MSCU1000000", "MSCU1000001"}), "distinct codes");
        harness::check(detect({"MSCU1000000", "MSCU1000001", "MSCU1000000"}), "non-adjacent duplicate found");
        if (detect({}) ||
            detect({"MSCU1000000"}) ||
            detect({"MSCU1000000", "MSCU1000001"}) ||
            !detect({"MSCU1000000", "MSCU1000000"}) ||
            !detect({"MSCU1000000", "MSCU1000001", "MSCU1000000"})) {
            harness::check(false, "duplicate detector correctness");
            std::cerr << "Correctness check failed.\n";
            return 1;
        }
    }

    std::vector<Row> rows;
    for (int n = 2; n <= 128; ++n) {
        rows.push_back(measure(n));
    }
    for (int n : {192, 256, 512, 1024}) {
        rows.push_back(measure(n));
    }

    std::cout << "N,brute_ns,sort_ns\n"
              << std::fixed << std::setprecision(1);

    for (const Row& row : rows) {
        std::cout << row.n << ',' << row.bruteNs
                  << ',' << row.sortNs << '\n';
    }

    // Find the start of the final streak of wins for sort-then-scan.
    int n0 = 0;
    for (auto it = rows.rbegin(); it != rows.rend(); ++it) {
        if (it->sortNs >= it->bruteNs) {
            break;
        }
        n0 = it->n;
    }

    if (n0 > 0) {
        std::cout << "Sustained crossover in measured sizes: "
                  << n0 << '\n';
    } else {
        std::cout << "No sustained crossover in measured sizes.\n";
    }

    return harness::summary();
}
