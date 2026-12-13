#include <algorithm>
#include <iostream>
#include <vector>

#include "../../harness/harness.hpp"

using Count = unsigned long long;

void countMoves(int n, std::vector<Count>& moves) {
    if (n == 0) {
        return;
    }

    countMoves(n - 1, moves);
    ++moves[n];
    countMoves(n - 1, moves);
}

int main() {
    std::cout << "n,moves,recursive_cost,formula_cost,max_wear,"
                 "highest_wear_containers,check\n";

    for (int n = 1; n <= 10; ++n) {
        std::vector<Count> moves(n + 1, 0);
        countMoves(n, moves);

        Count totalMoves = 0;
        Count recursiveCost = 0;
        Count maxWear = 0;
        bool ok = true;

        for (int i = 1; i <= n; ++i) {
            Count expectedMoves = 1ULL << (n - i);
            Count wear = i * moves[i];

            ok = ok && (moves[i] == expectedMoves);
            totalMoves += moves[i];
            recursiveCost += wear;
            maxWear = std::max(maxWear, wear);
        }

        Count formulaCost = (1ULL << (n + 1)) - n - 2;
        ok = ok && (totalMoves == (1ULL << n) - 1)
                && (recursiveCost == formulaCost);

        std::cout << n << ',' << totalMoves << ',' << recursiveCost
                  << ',' << formulaCost << ',' << maxWear << ',';

        bool first = true;
        for (int i = 1; i <= n; ++i) {
            if (i * moves[i] == maxWear) {
                if (!first) std::cout << " & ";
                std::cout << i;
                first = false;
            }
        }

        std::cout << ',' << (ok ? "OK" : "ERROR") << '\n';
        harness::check(ok, "move and cost formulas, n = " + std::to_string(n));
    }

    return harness::summary();
}
