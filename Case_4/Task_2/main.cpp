#include <cstdint>
#include <iostream>
#include <stdexcept>

#include "../../harness/harness.hpp"

std::uint64_t workCalls = 0;
void work() { ++workCalls; }

void repeat(std::int64_t count) {
    for (std::int64_t i = 0; i < count; ++i) work();
}

void fixedF1(int n) {
    for (int i = 0; i < n; ++i) repeat(static_cast<std::int64_t>(i) + 1);
}
void fixedF2(int n) {
    for (int i = n; i >= 1; i /= 2) repeat(i);
}
void fixedF3(int n) {
    for (int i = 1; i <= n;) {
        repeat(n);
        if (i > n / 2) break;
        i *= 2;
    }
}
int fixedF4(int n) {
    if (n <= 1) return 1;
    repeat(n);
    int left = fixedF4(n / 2);
    int right = fixedF4(n / 2);
    return left + right;
}
int fixedF6(int n) {
    if (n <= 1) return 1;
    repeat(1LL * n * n);
    return fixedF6(n / 3);
}
void fixedF7(int n) {
    for (int i = 0; i < n; ++i) {
        for (int j = n; j >= 1; j /= 2) work();
    }
}
std::uint64_t recursiveF8(int n) {
    if (n <= 1) return static_cast<std::uint64_t>(n);
    return recursiveF8(n - 1) + recursiveF8(n - 2);
}
std::uint64_t fixedF8(int n) {
    if (n < 0 || n > 93) throw std::out_of_range("F8 supports 0 <= n <= 93");
    return recursiveF8(n);
}
void fixedF9(int n) {
    repeat(n);
    for (int i = 0; i < n; ++i) repeat(n);
}

int main() {
    std::cout << "F8(0) = " << fixedF8(0)
              << ", F8(2) = " << fixedF8(2) << '\n';
    fixedF7(1);
    std::cout << "F7(1) work calls = " << workCalls << '\n';
    harness::check(fixedF8(0) == 0 && fixedF8(2) == 1, "patched F8 base cases");
    harness::check(workCalls == 1, "patched F7(1) terminates after one work call");

    return harness::summary();
}
