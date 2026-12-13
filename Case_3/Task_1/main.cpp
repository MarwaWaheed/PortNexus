#include <iostream>

#include "../../harness/harness.hpp"

unsigned long long moveStack(int n, char source, char auxiliary,
                             char destination, bool showMoves) {
    if (n == 0) {
        return 0;
    }

    unsigned long long moves = moveStack(
        n - 1, source, destination, auxiliary, showMoves);

    if (showMoves) {
        std::cout << "Container " << n << ": "
                  << source << " -> " << destination << '\n';
    }
    ++moves;

    moves += moveStack(
        n - 1, auxiliary, source, destination, showMoves);

    return moves;
}

int main() {
    const int sizes[] = {5, 10, 20};
    constexpr unsigned long long secondsPerMove = 45;

    for (int n : sizes) {
        std::cout << "\nn = " << n << '\n';

        unsigned long long moves = moveStack(n, 'A', 'B', 'C', n == 5);
        unsigned long long expected = (1ULL << n) - 1;

        std::cout << "Moves: " << moves << '\n';
        std::cout << "Total seconds: " << moves * secondsPerMove << '\n';
        std::cout << "Formula check: "
                  << (moves == expected ? "OK" : "ERROR") << '\n';
        harness::check(moves == expected, "M(n) = 2^n - 1 for n = " + std::to_string(n));
    }

    return harness::summary();
}
