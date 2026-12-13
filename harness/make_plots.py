"""Draw the empirical plots from the saved program outputs.

Usage (from the project root, after harness/run_all.py):
    python harness/make_plots.py

Reads outputs/*.txt and writes SVG charts to plots/.
"""

import csv
import io
import math
import pathlib
import re

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402
from matplotlib.ticker import FuncFormatter  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "outputs"
PLOTS = ROOT / "plots"

# Categorical slots, fixed order (blue, orange, aqua); text in neutral inks.
S1, S2, S3 = "#257de0", "#f47230", "#00b894"
INK, INK2, GRID = "#191919", "#666666", "#e6e6e6"

plt.rcParams.update({
    "font.family": "sans-serif",
    "font.sans-serif": ["Arial", "Helvetica", "DejaVu Sans"],
    "font.size": 10,
    "axes.edgecolor": "#bdbdbd",
    "axes.labelcolor": INK2,
    "axes.titlecolor": INK,
    "axes.titlesize": 12,
    "axes.titleweight": "bold",
    "axes.titlelocation": "left",
    "axes.spines.top": False,
    "axes.spines.right": False,
    "axes.grid": True,
    "grid.color": GRID,
    "grid.linewidth": 0.8,
    "xtick.color": INK2,
    "ytick.color": INK2,
    "lines.linewidth": 2,
    "svg.fonttype": "none",
})

thousands = FuncFormatter(lambda v, _: f"{v:,.0f}")


def read(name):
    return (OUT / name).read_text(encoding="utf-8")


def table(text, header):
    """Parse the CSV block that starts at `header`."""
    start = text.index(header)
    lines = []
    for line in text[start:].splitlines():
        if not line.strip() or "," not in line:
            break
        lines.append(line)
    return list(csv.DictReader(io.StringIO("\n".join(lines))))


def end_label(ax, x, y, text, color, dy=0):
    ax.annotate(text, (x, y), xytext=(6, dy), textcoords="offset points",
                color=INK, fontsize=9, va="center",
                bbox=dict(boxstyle="round,pad=0.2", fc="white", ec=color, lw=1))


def save(fig, name, note):
    fig.text(0.01, 0.005, note, fontsize=8, color=INK2, ha="left", va="bottom")
    fig.tight_layout(rect=(0, 0.03, 1, 1))
    fig.savefig(PLOTS / name, format="svg")
    plt.close(fig)
    print("wrote", name)


# ---------------------------------------------------------------- 1.1
def plot_1_1():
    text = read("case1-task1.txt")
    blocks = []
    for chunk in text.strip().split("\n\n"):
        head, _, body = chunk.partition("\n")
        if "(N = 1000)" in head:
            blocks.append((head.replace(" (N = 1000)", ""), body))
    fig, axes = plt.subplots(1, 4, figsize=(12, 3.6), sharey=True)
    for ax, (label, body) in zip(axes, blocks):
        rows = re.findall(r"^\s*(\w+)\s+(\d+) comparisons", body, re.M)
        names = [r[0] for r in rows]
        values = [int(r[1]) for r in rows]
        ax.barh(names, values, color=S1, height=0.6)
        ax.set_xscale("log")
        ax.set_xlim(500, 3e6)
        ax.invert_yaxis()
        ax.set_title(label, fontsize=10)
        ax.grid(axis="y", visible=False)
        for i, v in enumerate(values):
            ax.text(v * 1.15, i, f"{v:,}", va="center", fontsize=8, color=INK)
    axes[0].set_ylabel("")
    fig.suptitle("Task 1.1 · Comparisons to sort 1,000 vessels (log scale)",
                 x=0.01, ha="left", fontweight="bold", color=INK)
    save(fig, "task-1-1-comparisons.svg", "Source: outputs/case1-task1.txt")


# ---------------------------------------------------------------- 1.2
def plot_1_2():
    text = read("case1-task2.txt")
    rows = [r for r in table(text, "N,brute_ns,sort_ns") if int(r["N"]) <= 128]
    n = [int(r["N"]) for r in rows]
    brute = [float(r["brute_ns"]) / 1000 for r in rows]
    sort = [float(r["sort_ns"]) / 1000 for r in rows]
    n0 = int(re.search(r"crossover in measured sizes: (\d+)", text).group(1))
    fig, ax = plt.subplots(figsize=(8, 4.2))
    ax.plot(n, brute, color=S1)
    ax.plot(n, sort, color=S2)
    ax.axvline(n0, color=INK2, lw=1, ls="--")
    ax.text(n0 + 1.5, max(brute) * 0.85, f"crossover N₀ = {n0}", color=INK, fontsize=9)
    end_label(ax, n[-1], brute[-1], "Brute force  Θ(n²)", S1)
    end_label(ax, n[-1], sort[-1], "Sort then scan  Θ(n log n)", S2)
    ax.set_xlim(0, 160)
    ax.set_xlabel("Manifest size N")
    ax.set_ylabel("Median time per call (µs)")
    ax.set_title("Task 1.2 · Duplicate detection: empirical crossover")
    save(fig, "task-1-2-crossover.svg", "Source: outputs/case1-task2.txt (g++ -O2)")


# ---------------------------------------------------------------- 1.3
def plot_1_3():
    text = read("case1-task3.txt")
    s = float(re.search(r"Sort once \(ms\): ([\d.]+)", text).group(1))
    lin = float(re.search(r"Linear per query \(ms\): ([\d.]+)", text).group(1))
    b = float(re.search(r"Iterative binary per query \(ms\): ([\d.]+)", text).group(1))
    q0 = int(re.search(r"Estimated iterative break-even q: (\d+)", text).group(1))
    qt = int(re.search(r"Theoretical break-even q \(comparison counts\): (\d+)", text).group(1))
    qs = list(range(0, 2 * q0 + 1, 2))
    fig, ax = plt.subplots(figsize=(8, 4.2))
    ax.plot(qs, [q * lin for q in qs], color=S1)
    ax.plot(qs, [s + q * b for q in qs], color=S2)
    measured = table(text, "q,linear_total_ms,sort_plus_iterative_ms")
    ax.scatter([int(r["q"]) for r in measured], [float(r["linear_total_ms"]) for r in measured],
               color=S1, s=40, zorder=3, edgecolor="white", linewidth=2)
    ax.scatter([int(r["q"]) for r in measured], [float(r["sort_plus_iterative_ms"]) for r in measured],
               color=S2, s=40, zorder=3, edgecolor="white", linewidth=2)
    ax.axvline(q0, color=INK2, lw=1, ls="--")
    ax.text(q0 + 6, 8, f"measured break-even q ≈ {q0}", color=INK, fontsize=9)
    ax.text(qt + 6, s * 1.6, f"comparison-count model: q = {qt}", color=INK2, fontsize=8)
    ax.axvline(qt, color=GRID, lw=1, ls=":")
    end_label(ax, qs[-1], qs[-1] * lin, "q linear searches", S1)
    end_label(ax, qs[-1], s + qs[-1] * b, "sort once + q binary searches", S2)
    ax.set_xlim(0, qs[-1] * 1.35)
    ax.set_xlabel("Number of queries q (N = 1,000,000)")
    ax.set_ylabel("Total time (ms)")
    ax.set_title("Task 1.3 · When does sorting first pay off?")
    save(fig, "task-1-3-break-even.svg",
         "Lines: model from measured per-query times. Dots: direct measurements. Source: outputs/case1-task3.txt")


# ---------------------------------------------------------------- 1.4
def plot_1_4():
    text = read("case1-task4.txt")
    blocks = re.findall(r"Interleaved IDs \| n = \d+ \| m = (\d+)\n((?:.+\n?){3})", text)
    fig, axes = plt.subplots(1, 3, figsize=(12, 3.4), sharey=True)
    labels = {0: "m = 5", 1: "m = 100 (≈ √n)", 2: "m = n = 10,000"}
    for i, (ax, (m, body)) in enumerate(zip(axes, blocks)):
        names, ops = [], []
        for line in body.strip().splitlines():
            name = line.split(" | ")[0].split(". ")[1]
            cmp_ = int(re.search(r"comparisons = (\d+)", line).group(1))
            sh = re.search(r"shifts = (\d+)", line)
            names.append(name)
            ops.append(cmp_ + (int(sh.group(1)) if sh else 0))
        ax.barh(names, ops, color=S1, height=0.6)
        ax.set_xscale("log")
        ax.set_xlim(30, 5e8)
        ax.invert_yaxis()
        ax.grid(axis="y", visible=False)
        ax.set_title(labels[i], fontsize=10)
        for k, v in enumerate(ops):
            ax.text(v * 1.2, k, f"{v:,}", va="center", fontsize=8, color=INK)
    fig.suptitle("Task 1.4 · Comparisons + shifts to merge m new trucks into n = 10,000 (interleaved, log scale)",
                 x=0.01, ha="left", fontweight="bold", color=INK)
    save(fig, "task-1-4-merge.svg", "Source: outputs/case1-task4.txt")


# ---------------------------------------------------------------- 3.1
def plot_3_1():
    n = list(range(1, 21))
    moves = [2 ** k - 1 for k in n]
    fig, ax = plt.subplots(figsize=(8, 4.2))
    ax.plot(n, moves, color=S1, marker="o", markersize=4)
    ax.set_yscale("log")
    for k in (5, 10, 20):
        secs = (2 ** k - 1) * 45
        days, rem = divmod(secs, 86400)
        hours, rem = divmod(rem, 3600)
        mins = rem // 60
        when = f"{days} d {hours} h" if days else (f"{hours} h {mins} min" if hours else f"{mins} min")
        ax.annotate(f"n = {k}: {2 ** k - 1:,} moves\n≈ {when} at 45 s/move",
                    (k, 2 ** k - 1), xytext=(-120 if k == 20 else 18, -70 if k == 20 else -55),
                    textcoords="offset points", fontsize=8.5, color=INK,
                    bbox=dict(boxstyle="round,pad=0.3", fc="white", ec=GRID),
                    arrowprops=dict(arrowstyle="-", color=INK2, lw=0.8))
    ax.set_xticks(n[::2] + [20])
    ax.set_xlabel("Stack height n")
    ax.set_ylabel("Crane moves M(n) = 2ⁿ − 1 (log scale)")
    ax.set_title("Task 3.1 · Re-marshaling cost grows exponentially")
    save(fig, "task-3-1-moves.svg", "Source: outputs/case3-task1.txt and M(n) = 2ⁿ − 1")


# ---------------------------------------------------------------- 3.3
def plot_3_3():
    rows = table(read("case3-task3.txt"), "n,routes,recursive_calls,naive_us,iterative_us")
    n = [int(r["n"]) for r in rows]
    naive = [float(r["naive_us"]) for r in rows]
    dp = [float(r["iterative_us"]) for r in rows]
    fig, ax = plt.subplots(figsize=(8, 4.2))
    ax.plot(n, naive, color=S1, marker="o", markersize=6)
    ax.plot(n, dp, color=S2, marker="o", markersize=6)
    ax.set_yscale("log")
    end_label(ax, n[-1], naive[-1], f"Naive recursion  {naive[-1]:,.0f} µs", S1)
    end_label(ax, n[-1], dp[-1], f"Iterative DP  {dp[-1]:.3f} µs", S2)
    ax.set_xlim(8, 52)
    ax.set_xticks(n)
    ax.set_xlabel("Checkpoints n")
    ax.set_ylabel("Median time (µs, log scale)")
    ax.set_title("Task 3.3 · AGV route counting: Θ(φⁿ) recursion vs Θ(n) DP")
    save(fig, "task-3-3-timing.svg", "Source: outputs/case3-task3.txt (g++ -O2)")


def plot_3_3_tree(n=6):
    """Draw the complete naive-recursion tree for R(n); leaves are the base cases R(1), R(2)."""
    nodes, edges = [], []

    def build(k, depth):
        idx = len(nodes)
        nodes.append([k, depth, 0.0])
        if k > 2:
            left = build(k - 1, depth + 1)
            right = build(k - 2, depth + 1)
            edges.extend([(idx, left), (idx, right)])
            nodes[idx][2] = (nodes[left][2] + nodes[right][2]) / 2
        else:
            nodes[idx][2] = build.next_x
            build.next_x += 1
        return idx

    build.next_x = 0
    build(n, 0)
    fig, ax = plt.subplots(figsize=(9, 4.6))
    ax.grid(False)
    ax.axis("off")
    for a, b in edges:
        ax.plot([nodes[a][2], nodes[b][2]], [-nodes[a][1], -nodes[b][1]], color="#bdbdbd", lw=1.3, zorder=1)
    for k, d, x in nodes:
        base = k <= 2
        ax.scatter(x, -d, s=820, color="white" if base else S1, edgecolors=S2 if base else S1, linewidths=2, zorder=2)
        ax.text(x, -d, f"R{k}", ha="center", va="center", fontsize=10, fontweight="bold",
                color=INK if base else "white", zorder=3)
    leaves = sum(1 for k, _, _ in nodes if k <= 2)
    ax.set_title(f"Task 3.3 · Recursion tree for R({n}): {len(nodes)} calls, {leaves} base-case leaves")
    ax.set_xlim(-0.7, build.next_x - 0.3)
    ax.set_ylim(-max(d for _, d, _ in nodes) - 0.6, 0.6)
    ax.scatter([], [], s=120, color=S1, label="recursive call (n > 2)")
    ax.scatter([], [], s=120, color="white", edgecolors=S2, linewidths=2, label="base case R(1) = 1 or R(2) = 2")
    ax.legend(loc="lower right", frameon=False, fontsize=9)
    save(fig, "task-3-3-recursion-tree.svg",
         "R(4) is computed 2×, R(3) 3×, R(2) 5×: overlapping subproblems. T(6) = 15 calls; R(6) = 13 routes")


# ---------------------------------------------------------------- 3.4
def plot_3_4():
    n = [2 ** k for k in range(1, 11)]
    a = [2 * x - 2 for x in n]
    b = [3 * x // 2 - 2 for x in n]
    fig, ax = plt.subplots(figsize=(8, 4.2))
    ax.plot(n, a, color=S1, marker="o", markersize=4)
    ax.plot(n, b, color=S2, marker="o", markersize=4)
    end_label(ax, n[-1], a[-1], f"Two scans  2n − 2 = {a[-1]:,}", S1)
    end_label(ax, n[-1], b[-1], f"Divide & conquer  3n/2 − 2 = {b[-1]:,}", S2)
    ax.yaxis.set_major_formatter(thousands)
    ax.set_xlim(0, 1500)
    ax.set_xlabel("Number of sensors n (powers of two)")
    ax.set_ylabel("Comparisons")
    ax.set_title("Task 3.4 · Same Θ(n), 25% fewer comparisons")
    save(fig, "task-3-4-comparisons.svg", "Verified by outputs/case3-task4.txt for n = 8, 16, 1024")


# ---------------------------------------------------------------- 4.3
def plot_4_3():
    rows = table(read("case4-task3.txt"), "n,F5_reference_ms")
    n = [int(r["n"]) for r in rows]
    rec = [float(r["F8_recursive_ms"]) for r in rows]
    fast = [float(r["F8_fast_ms"]) for r in rows]
    fig, ax = plt.subplots(figsize=(8, 4.2))
    ax.plot(n, rec, color=S1, marker="o", markersize=6)
    ax.plot(n, fast, color=S2, marker="o", markersize=6)
    ax.set_yscale("log")
    end_label(ax, n[-1], rec[-1], f"Recursive F8  Θ(φⁿ)  {rec[-1]:,.1f} ms", S1)
    end_label(ax, n[-1], fast[-1], f"Iterative F8  Θ(n)  {fast[-1]:.6f} ms", S2)
    ax.set_xlim(8, 56)
    ax.set_xticks(n)
    ax.set_xlabel("n")
    ax.set_ylabel("Median time (ms, log scale)")
    ax.set_title("Task 4.3 · Optimizing F8 (Fibonacci)")
    save(fig, "task-4-3-benchmark.svg", "Source: outputs/case4-task3.txt (g++ -O2)")


# ---------------------------------------------------------------- 1.1 hybrid
def plot_1_1_hybrid():
    text = read("case1-task1.txt")
    rows = table(text[text.index("Hybrid threshold: random"):], "threshold,comparisons")
    t = [int(r["threshold"]) for r in rows]
    comps = [int(r["comparisons"]) / 1e6 for r in rows]
    ms = [float(r["median_ms"]) for r in rows]
    fig, (a1, a2) = plt.subplots(1, 2, figsize=(11, 3.8))
    a1.plot(t, comps, color=S1, marker="o", markersize=5)
    a1.set_xscale("log", base=2)
    a1.set_xticks(t, [str(x) for x in t])
    a1.set_xlabel("Insertion-sort threshold T (1 = plain merge sort)")
    a1.set_ylabel("Comparisons (millions)")
    a1.set_title("Comparisons", fontsize=10)
    best = min(range(len(ms)), key=ms.__getitem__)
    a2.plot(t, ms, color=S2, marker="o", markersize=5)
    a2.scatter([t[best]], [ms[best]], s=90, facecolors="none", edgecolors=INK, zorder=3)
    end_label(a2, t[best], ms[best], f"fastest: T = {t[best]}, {ms[best]:.1f} ms", S2, dy=18)
    a2.set_xscale("log", base=2)
    a2.set_xticks(t, [str(x) for x in t])
    a2.set_xlabel("Insertion-sort threshold T")
    a2.set_ylabel("Median time (ms)")
    a2.set_title("Running time", fontsize=10)
    fig.suptitle("Task 1.1 · Hybrid merge sort threshold, 100,000 random vessels",
                 x=0.01, ha="left", fontweight="bold", color=INK)
    save(fig, "task-1-1-hybrid-threshold.svg", "Source: outputs/case1-task1.txt (g++ -O2, median of 11 runs)")


# ---------------------------------------------------------------- 2.2
def plot_2_2():
    rows = table(read("case2-task2.txt"), "k,subsets")
    k = [int(r["k"]) for r in rows]
    naive = [float(r["naive_ms"]) for r in rows]
    pref = [float(r["prefix_ms"]) for r in rows]
    fig, ax = plt.subplots(figsize=(8, 4.2))
    ax.plot(k, naive, color=S1, marker="o", markersize=6)
    ax.plot(k, pref, color=S2, marker="o", markersize=6)
    ax.set_yscale("log")
    end_label(ax, k[-1], naive[-1], f"V1 scan  O(2ᵏ·m)  {naive[-1]:,.0f} ms", S1)
    end_label(ax, k[-1], pref[-1], f"V2 prefix + binary search  O(2ᵏ·log m)  {pref[-1]:.2f} ms", S2)
    ax.set_xlim(3, 24)
    ax.set_xticks(k)
    ax.set_xlabel("Number of indivisible containers k")
    ax.set_ylabel("Time (ms, log scale)")
    ax.set_title("Task 2.2 · Hybrid exact search, m = 10,000 bulk lots")
    save(fig, "task-2-2-scaling.svg", "Source: outputs/case2-task2.txt (g++ -O2); every subset fits, so 2ᵏ leaves")


# ---------------------------------------------------------------- 2.3
def plot_2_3():
    rows = table(read("case2-task3.txt"), "gap_bucket,instances")
    labels = [r["gap_bucket"] for r in rows]
    counts = [int(r["instances"]) for r in rows]
    fig, ax = plt.subplots(figsize=(8, 4))
    bars = ax.bar(labels, counts, color=[S3] + [S1] * (len(counts) - 1), width=0.6)
    for b, c in zip(bars, counts):
        ax.text(b.get_x() + b.get_width() / 2, c + 4, f"{c}", ha="center", fontsize=9, color=INK)
    ax.set_ylim(0, max(counts) * 1.12)
    ax.grid(axis="x", visible=False)
    ax.set_xlabel("Optimality gap of ratio-greedy (%)")
    ax.set_ylabel("Instances (of 500)")
    ax.set_title("Task 2.3 · Ratio-greedy vs exhaustive 0/1 optimum, n = 12")
    save(fig, "task-2-3-gap-distribution.svg", "Source: outputs/case2-task3.txt (seed 2026); green = greedy found the optimum")


# ---------------------------------------------------------------- 2.4
def plot_2_4():
    rows = table(read("case2-task4.txt"), "gap_bucket,greedy_below_optimum")
    labels = [r["gap_bucket"] for r in rows]
    g = [int(r["greedy_below_optimum"]) for r in rows]
    b = [int(r["bound_above_optimum"]) for r in rows]
    x = range(len(labels))
    fig, ax = plt.subplots(figsize=(8, 4))
    w = 0.38
    b1 = ax.bar([i - w / 2 for i in x], g, w, color=S1, label="Sequential greedy below the 3ⁿ optimum")
    b2 = ax.bar([i + w / 2 for i in x], b, w, color=S2, label="W1 + W2 fractional bound above the optimum")
    for bars in (b1, b2):
        for bar in bars:
            ax.text(bar.get_x() + bar.get_width() / 2, bar.get_height() + 2,
                    f"{int(bar.get_height())}", ha="center", fontsize=8, color=INK)
    ax.set_xticks(list(x), labels)
    ax.set_ylim(0, max(g + b) * 1.12)
    ax.grid(axis="x", visible=False)
    ax.legend(frameon=False, fontsize=9)
    ax.set_xlabel("Relative distance from the exact optimum (%)")
    ax.set_ylabel("Instances (of 200)")
    ax.set_title("Task 2.4 · Dual-barge dispatch: heuristic gap and bound tightness")
    save(fig, "task-2-4-gap-distribution.svg", "Source: outputs/case2-task4.txt (seed 2406, n = 12)")


if __name__ == "__main__":
    PLOTS.mkdir(exist_ok=True)
    for fn in (plot_1_1, plot_1_1_hybrid, plot_1_2, plot_1_3, plot_1_4, plot_2_2, plot_2_3, plot_2_4, plot_3_1, plot_3_3, plot_3_3_tree, plot_3_4, plot_4_3):
        fn()
