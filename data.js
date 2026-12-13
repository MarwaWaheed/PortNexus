// Site content. Edit names, roles and explanations here.
// Every explanation has an English (en) and Arabic (ar) version.

const TEAM = {
  staff: [
    { name: "Dr. Yasser Elawady", role: "Supervisor", photo: "assets/team/yasser-elawady.jpeg" },
  ],
  members: [
    { name: "Hoda Abdelnaser", role: "Team Member", photo: "assets/team/hoda-abdelnaser.jpeg" },
    { name: "Reham Mansour", role: "Team Member", photo: "assets/team/reham-mansour.jpeg" },
    { name: "Marwa Waheed", role: "Team Member", photo: "assets/team/marwa-waheed.jpeg" },
    { name: "Aya Hussain", role: "Team Member", photo: "assets/team/aya-hussain.jpeg" },
    { name: "Youmna Abdelmenam", role: "Team Member", photo: "assets/team/youmna-abdelmenam.jpeg" },
    { name: "Youmna Waleed", role: "Team Member", photo: "assets/team/youmna-waleed.jpeg" },
  ],
};

const FRAGMENTS = `// Assume work() runs in Θ(1) constant time.

// F1
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= i; j++)
        work();

// F2
int i = n;
while (i >= 1) {
    for (int j = 1; j <= i; j++) work();
    i = i / 2;
}

// F3
for (int i = 1; i <= n; i = i * 2)
    for (int j = 1; j <= n; j++)
        work();

// F4
int f(int n) {
    if (n <= 1) return 1;
    for (int i = 1; i <= n; i++) work();
    return f(n / 2) + f(n / 2);
}

// F5
int g(int n) {
    if (n == 0) return 0;
    return g(n - 1) + g(n - 1);
}

// F6
int h(int n) {
    if (n <= 1) return 1;
    for (int i = 1; i <= n * n; i++) work();
    return h(n / 3);
}

// F7
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= n; j = j / 2)
        work();

// F8
int k(int n) {
    if (n == 1) return 1;
    return k(n - 1) + k(n - 2);
}

// F9
for (int i = 1; i <= n; i++)
    work();
for (int i = 1; i <= n; i++)
    for (int j = 1; j <= n; j++)
        work();
`;

const CASES = [
  {
    id: 1,
    icon: "📋",
    color: "#f28c28",
    title: "Customs Manifest & Vessel Tracking",
    paradigm: "Sorting & Searching",
    story: {
      en: "Before a ship can unload, its paperwork goes through the terminal office: ships are put in order, duplicate records are caught, dangerous cargo is looked up and new arrivals are merged into the ledger. All four tasks are about sorting and searching lists.",
      ar: "قبل ما السفينة تفرّغ، ورقها بيعدّي على مكتب الميناء: نرتب السفن، نكتشف السجلات المكررة، ندوّر على الشحنات الخطرة، وندمج الشاحنات الجديدة في الدفتر. التاسكات الأربعة كلها عن ترتيب القوائم والبحث فيها.",
    },
    tasks: [
      {
        id: "1.1",
        plot: "plots/task-1-1-comparisons.svg",
        title: "Prioritize Berth Scheduling",
        tags: ["Sorting", "Recurrences"],
        approaches: ["Insertion sort", "Selection sort", "Merge sort", "Quick sort (median-of-three)", "Adaptive hybrid", "Hybrid merge sort (threshold T)"],
        story: {
          en: "Ships wait outside the port for a free berth, and every hour of waiting costs a penalty. The ships with the highest penalty per ton should go first, so we sort the vessels by penalty ÷ tonnage, from highest to lowest.",
          ar: "السفن مستنية بره الميناء لحد ما رصيف يفضى، وكل ساعة انتظار عليها غرامة. السفينة اللي غرامتها بالنسبة لحمولتها أعلى لازم تدخل الأول، فبنرتب السفن حسب (الغرامة ÷ الحمولة) من الأكبر للأصغر.",
        },
        input: {
          en: "A list of vessels, each with a name, a penalty and a tonnage. We test 4–5 vessels (small enough to count comparisons by hand) and 1,000 vessels in four orders: already sorted, random, nearly sorted (2 out of place) and reversed.",
          ar: "قائمة سفن، كل سفينة ليها اسم وغرامة وحمولة. بنجرب على 4–5 سفن (عدد صغير نقدر نعدّ مقارناته بإيدينا) وعلى 1000 سفينة بأربع ترتيبات: مترتبة، عشوائية، شبه مترتبة (سفينتين بس في غير مكانهم)، ومعكوسة.",
        },
        example: "V1 { penalty: 4, tonnage: 1 }   ratio 4\nV2 { penalty: 6, tonnage: 2 }   ratio 3\nV3 { penalty: 6, tonnage: 3 }   ratio 2\nV4 { penalty: 4, tonnage: 4 }   ratio 1",
        output: {
          en: "For every algorithm: how many comparisons it made, how long it took (ms) and OK if the result is correctly sorted.",
          ar: "لكل خوارزمية: عدد المقارنات اللي عملتها، الوقت اللي أخدته بالمللي ثانية، وكلمة OK لو النتيجة مترتبة صح.",
        },
        finding: {
          en: "With 1,000 random vessels, merge sort needed 8,725 comparisons while selection sort needed 499,500. On a nearly sorted list, insertion sort and the adaptive hybrid needed only about 2,000–3,000. On 100,000 vessels, finishing ranges of up to T = 32 vessels with insertion sort made merge sort about 10% faster.",
          ar: "مع 1000 سفينة عشوائية، الـ Merge sort عمل 8,725 مقارنة بس، والـ Selection sort عمل 499,500. ولما القائمة شبه مترتبة، الـ Insertion والـ Adaptive احتاجوا حوالي 2,000–3,000 بس. ومع 100,000 سفينة، لما بنرتب الأجزاء اللي حجمها 32 سفينة أو أقل بالـ Insertion sort، الـ Merge sort بقى أسرع بحوالي 10%.",
        },
        docFile: "Case_1/analysis.md",
        submit: ["Comparison table", "Recurrence derivations (Master Theorem + backward substitution)", "Adaptive algorithm with its complexity analysis"],
      },
      {
        id: "1.2",
        plot: "plots/task-1-2-crossover.svg",
        title: "Detect Duplicate Bill-of-Lading Records",
        tags: ["Brute force", "Sorting"],
        approaches: ["Brute-force pairwise comparison", "Sort then scan"],
        story: {
          en: "Every container has a unique code (Container BIC Code). If the same code appears twice in the manifest, that is a customs error. We check whether any duplicate exists.",
          ar: "كل حاوية ليها كود مميز (BIC Code). لو نفس الكود ظهر مرتين في الكشف، يبقى فيه غلط جمركي. المطلوب نعرف هل فيه كود متكرر ولا لأ.",
        },
        input: {
          en: "A list of container codes such as MSCU1000000, with sizes from N = 2 up to N = 1,024.",
          ar: "قائمة أكواد حاويات زي MSCU1000000، بأحجام من N = 2 لحد N = 1024.",
        },
        example: "[\"MSCU1000000\", \"MSCU1000001\", \"MSCU1000000\"]  →  duplicate found",
        output: {
          en: "A table: N, brute-force time and sort-then-scan time (nanoseconds), plus the crossover size N₀ where sort-then-scan starts winning.",
          ar: "جدول فيه: N، وقت الـ Brute force، ووقت الـ Sort then scan (بالنانو ثانية)، وكمان نقطة التقاطع N₀ اللي بعدها الـ Sort then scan بيبقى أسرع.",
        },
        finding: {
          en: "Brute force is faster for tiny lists. Sort-then-scan wins at every size from N₀ = 24 on this machine, and at N = 1,024 it is about 15× faster.",
          ar: "الـ Brute force أسرع في القوائم الصغيرة جدًا. الـ Sort then scan بيكسب في كل الأحجام من أول N₀ = 24 على الجهاز ده، وعند N = 1024 بيبقى أسرع بحوالي 15 مرة.",
        },
        docFile: "Case_1/analysis.md",
        submit: ["Pseudocode for both methods", "Summation derivation of worst-case comparisons", "Empirical crossover plot/table"],
      },
      {
        id: "1.3",
        plot: "plots/task-1-3-break-even.svg",
        title: "Query Hazardous Cargo Registry",
        tags: ["Searching", "Master Theorem"],
        approaches: ["Linear search", "Iterative binary search", "Recursive binary search"],
        story: {
          en: "The port keeps a list of dangerous container IDs. Inspectors keep asking “is this container on the list?” many times (q queries). We compare searching the list one by one against sorting it once and using binary search.",
          ar: "الميناء عنده قائمة بأرقام الحاويات الخطرة. المفتشين بيسألوا كتير “الحاوية دي في القائمة؟” (q سؤال). بنقارن بين إننا ندوّر واحدة واحدة، وبين إننا نرتب القائمة مرة واحدة ونستخدم Binary search.",
        },
        input: {
          en: "A small sorted registry of 8 IDs (10, 20, …, 80) to count comparisons by hand, and a registry of 1,000,000 IDs for timing.",
          ar: "قائمة صغيرة مترتبة فيها 8 أرقام (10، 20، …، 80) نعدّ عليها المقارنات بإيدينا، وقائمة فيها مليون رقم عشان نقيس الوقت.",
        },
        example: "registry = [10, 20, 30, 40, 50, 60, 70, 80]\nsearch(40), search(80), search(85), search(5)",
        output: {
          en: "Comparisons for each method, the number of recursive calls, the time per query and the break-even number of queries q.",
          ar: "عدد المقارنات لكل طريقة، عدد الاستدعاءات في النسخة الـ Recursive، وقت كل سؤال، وعدد الأسئلة q اللي بعده الترتيب + Binary search يبقى أوفر.",
        },
        finding: {
          en: "For 1,000,000 IDs, linear search made 1,000,000 comparisons and binary search made 20. Sorting once plus binary search pays off after 20 queries if we count comparisons, and after about 226 queries in measured time (a sort comparison costs more time than a linear-scan comparison).",
          ar: "في قائمة المليون، الـ Linear search عمل مليون مقارنة والـ Binary search عمل 20 بس. الترتيب مرة واحدة + Binary search بيكسب بعد 20 سؤال لو بنعدّ المقارنات، وبعد حوالي 226 سؤال لو بنقيس الوقت الحقيقي (لأن المقارنة جوه الـ sort أغلى في الوقت من المقارنة في الـ linear scan).",
        },
        docFile: "Case_1/analysis.md",
        submit: ["Complexity analysis", "Worst-case call count", "Break-even calculation", "Experimental verification"],
      },
      {
        id: "1.4",
        plot: "plots/task-1-4-merge.svg",
        title: "Merge Hourly Gate Check-Ins",
        tags: ["Merging"],
        approaches: ["A. Append and re-sort", "B. Two-pointer merge", "C. Binary-search insertion"],
        story: {
          en: "The yard ledger holds n containers in sorted order. Every hour, a sorted batch of m new trucks arrives and must be added while keeping the ledger sorted.",
          ar: "دفتر الساحة فيه n حاوية مترتبين. كل ساعة بتيجي دفعة مترتبة فيها m شاحنة جديدة، ولازم نضيفهم للدفتر من غير ما الترتيب يبوظ.",
        },
        input: {
          en: "A ledger of n = 10,000 IDs and batches of m = 5, m = 100 (≈ √n) and m = 10,000 (= n), with the new IDs either spread through the ledger or all at the end.",
          ar: "دفتر فيه n = 10,000 رقم، ودفعات حجمها m = 5 و m = 100 (≈ √n) و m = 10,000 (= n)، والأرقام الجديدة يا إما متوزعة جوه الدفتر يا إما كلها في الآخر.",
        },
        example: "ledger = [0, 2, 4, 6, ...]   batch = [1, 2001, 4001, ...]",
        output: {
          en: "For strategies A, B and C: number of comparisons, number of element shifts and median time.",
          ar: "لكل استراتيجية (A و B و C): عدد المقارنات، عدد مرات تحريك العناصر، ومتوسط الوقت.",
        },
        finding: {
          en: "For a small batch (m = 5), binary insertion wins with only 68 comparisons. For m = n, the two-pointer merge wins easily: 19,999 comparisons, while binary insertion needs about 50 million shifts.",
          ar: "في الدفعة الصغيرة (m = 5)، الـ Binary insertion بيكسب بـ 68 مقارنة بس. لكن لما m = n، الـ Two-pointer merge بيكسب بفرق كبير: 19,999 مقارنة، والـ Binary insertion محتاج حوالي 50 مليون تحريك.",
        },
        docFile: "Case_1/analysis.md",
        submit: ["Comparative complexity table", "Justified recommendation for m = 5, m = √n and m = n"],
      },
    ],
  },
  {
    id: 2,
    icon: "🚢",
    color: "#16b4c4",
    title: "Vessel Stowage & Bulk Cargo Allocation",
    paradigm: "Greedy & Knapsack",
    story: {
      en: "Deciding what to load onto a ship so it carries the most value without going over its weight limit. Some cargo can be split (grain, oil) and some cannot (closed containers). These are knapsack problems, solved with greedy rules and exhaustive search.",
      ar: "إزاي نختار نحمّل إيه على السفينة عشان نطلع بأعلى قيمة من غير ما نعدّي الوزن المسموح. فيه بضاعة ينفع نقسمها (قمح، بترول) وفيه بضاعة مينفعش (حاويات مقفولة). دي مسائل Knapsack بنحلها بطرق Greedy وبالتجربة الكاملة لكل الاحتمالات.",
    },
    tasks: [
      {
        id: "2.1",
        title: "Load Bulk Grain & Liquid Tankers",
        tags: ["Greedy", "Fractional knapsack"],
        approaches: ["Highest value ÷ weight", "Highest total value", "Lowest weight"],
        story: {
          en: "A ship's hold can carry at most W tons. The cargo (wheat, crude oil, fertilizer) can be split, so we can take part of a lot. Which greedy rule gives the most value?",
          ar: "مخزن السفينة يشيل W طن بالكتير. البضاعة (قمح، بترول خام، سماد) ينفع نقسمها وناخد جزء منها. أنهي قاعدة Greedy بتدّينا أعلى قيمة؟",
        },
        input: {
          en: "The hold capacity W and a list of commodities, each with a weight and a value. Two small examples with W = 10.",
          ar: "سعة المخزن W وقائمة بضايع، كل واحدة ليها وزن وقيمة. مثالين صغيرين فيهم W = 10.",
        },
        example: "W = 10\nWheat      weight 6   value 54\nCrude oil  weight 10  value 70",
        output: {
          en: "For each rule: how much of each commodity was loaded and the total value.",
          ar: "لكل قاعدة: اتحمّل قد إيه من كل بضاعة، والقيمة الإجمالية.",
        },
        finding: {
          en: "The value ÷ weight rule is always optimal. Example 1: ratio rule 82 vs highest-value rule 70. Example 2: ratio rule 100 vs lowest-weight rule 55.",
          ar: "قاعدة (القيمة ÷ الوزن) دايمًا بتطلع أحسن حل. مثال 1: قاعدة النسبة 82 وقاعدة أعلى قيمة 70. مثال 2: قاعدة النسبة 100 وقاعدة أقل وزن 55.",
        },
        docFile: "Case_2/analysis.md",
        submit: ["Pseudocode", "Exchange-argument optimality proof", "Complexity analysis", "Two counterexamples"],
      },
      {
        id: "2.2",
        plot: "plots/task-2-2-scaling.svg",
        title: "Hybrid Container & Bulk Vessel Loading",
        tags: ["Hybrid", "Prefix sums"],
        approaches: ["Version 1: naive scan", "Version 2: sort once + prefix sums + binary search"],
        story: {
          en: "Now the dock has both: k closed containers (take all or nothing) and m bulk lots (can be split). We try every combination of containers that fits, then fill the remaining space with bulk cargo using the greedy rule.",
          ar: "دلوقتي على الرصيف فيه الاتنين: k حاوية مقفولة (ياخدها كلها يا ما ياخدهاش) و m بضاعة سايبة (ينفع تتقسم). بنجرب كل تركيبة حاويات تكفي، وبعدين نملا المساحة الفاضية بالبضاعة السايبة بطريقة الـ Greedy.",
        },
        input: {
          en: "Capacity W = 15, two containers (ISO-A: 6 t, value 46; ISO-B: 9 t, value 50) and three bulk lots (wheat, crude oil, fertilizer).",
          ar: "سعة W = 15، حاويتين (ISO-A: وزن 6 وقيمة 46، ISO-B: وزن 9 وقيمة 50)، وتلات أنواع بضاعة سايبة (قمح، بترول، سماد).",
        },
        example: "W = 15\nContainers: ISO-A (6, 46), ISO-B (9, 50)\nBulk: Wheat (5, 35), Crude oil (10, 40), Fertilizer (5, 15)",
        output: {
          en: "For both versions: number of valid subsets, chosen containers, how much bulk was loaded and the total value.",
          ar: "للنسختين: عدد التركيبات المسموحة، الحاويات اللي اتختارت، كمية البضاعة السايبة، والقيمة الإجمالية.",
        },
        finding: {
          en: "Both versions find the same best load, value 97: ISO-A + 5 t wheat + 4 t crude oil. Version 2 does the bulk filling in O(log m) per subset instead of O(m). With 10,000 bulk lots and k = 14 containers it was about 800× faster (0.53 ms vs 450 ms).",
          ar: "النسختين وصلوا لنفس أحسن حل بقيمة 97: حاوية ISO-A + 5 طن قمح + 4 طن بترول. بس النسخة التانية بتملا البضاعة السايبة في O(log m) لكل تركيبة بدل O(m). ومع 10,000 بضاعة سايبة و 14 حاوية، كانت أسرع حوالي 800 مرة (0.53 مللي ثانية مقابل 450).",
        },
        docFile: "Case_2/analysis.md",
        submit: ["Pseudocode for both versions", "Complexity derivations", "Operation estimates for k = 20, m = 10⁵", "Fallback design for k = 35"],
      },
      {
        id: "2.3",
        plot: "plots/task-2-3-gap-distribution.svg",
        title: "Stress-Test Greedy on Indivisible Containers",
        tags: ["0/1 knapsack", "Experiments"],
        approaches: ["Ratio greedy", "Exhaustive search (2ⁿ subsets)"],
        story: {
          en: "When containers cannot be split, the greedy ratio rule can make bad choices. We measure how often it fails compared with trying every possible subset.",
          ar: "لما الحاويات متتقسمش، قاعدة النسبة الـ Greedy ممكن تختار غلط. بنقيس بتغلط كام مرة مقارنة بإننا نجرب كل التركيبات الممكنة.",
        },
        input: {
          en: "A 3-container example with W = 50, then 500 random instances, each with 12 containers and a random capacity.",
          ar: "مثال فيه 3 حاويات و W = 50، وبعدين 500 حالة عشوائية، كل حالة فيها 12 حاوية وسعة عشوائية.",
        },
        example: "W = 50\n(weight 10, value 60), (20, 100), (30, 120)",
        output: {
          en: "Greedy vs. optimum for the example, then the percentage of cases where greedy was optimal, the average gap and the maximum gap.",
          ar: "نتيجة الـ Greedy مقابل أحسن حل في المثال، وبعدين نسبة الحالات اللي الـ Greedy جاب فيها أحسن حل، ومتوسط الفرق، وأكبر فرق.",
        },
        finding: {
          en: "Example: greedy 160 vs optimum 220. Over 500 random cases, greedy was optimal 61.4% of the time, with an average gap of 1.72% and a worst gap of 31.25%. 88% of the cases were within 5% of the optimum.",
          ar: "في المثال: الـ Greedy جاب 160 وأحسن حل 220. وفي الـ 500 حالة العشوائية، الـ Greedy جاب أحسن حل في 61.4% بس، ومتوسط الفرق 1.72% وأسوأ فرق 31.25%. و 88% من الحالات كانت في حدود 5% من أحسن حل.",
        },
        docFile: "Case_2/analysis.md",
        submit: ["Counterexample", "Statistical experiment summary", "DP vs. exhaustive trade-off explanation"],
      },
      {
        id: "2.4",
        plot: "plots/task-2-4-gap-distribution.svg",
        title: "Dual-Feeder Barge Dispatch",
        tags: ["Greedy", "Exhaustive"],
        approaches: ["Sequential greedy", "Exhaustive 3ⁿ assignment", "Fractional W₁ + W₂ upper bound"],
        story: {
          en: "Two small barges with capacities W₁ and W₂ take containers from the dock. Each container goes to barge 1, barge 2, or stays. We compare a quick greedy plan with the true best plan.",
          ar: "مركبين صغيرين سعتهم W₁ و W₂ بياخدوا حاويات من الرصيف. كل حاوية يا تروح المركب الأول، يا التاني، يا تفضل مكانها. بنقارن خطة Greedy سريعة بأحسن خطة حقيقية.",
        },
        input: {
          en: "Two hand-made examples (e.g. W₁ = 6, W₂ = 4 with 3 containers), then 200 random instances with 12 containers each.",
          ar: "مثالين متعملين بالإيد (زي W₁ = 6 و W₂ = 4 مع 3 حاويات)، وبعدين 200 حالة عشوائية كل واحدة فيها 12 حاوية.",
        },
        example: "W1 = 6, W2 = 4\nC1 (weight 4, value 12), C2 (6, 15), C3 (4, 8)",
        output: {
          en: "Greedy value, optimal value and the fractional upper bound, plus averages over the random instances.",
          ar: "قيمة الـ Greedy، وأحسن قيمة، والحد الأعلى الكسري، ومتوسطات الحالات العشوائية.",
        },
        finding: {
          en: "Example: greedy 20 vs optimum 27, and the upper bound 27 is tight. In 200 random cases, greedy was optimal in 65 and was 4.21% below the optimum on average. The W₁ + W₂ bound was within 5% of the optimum in 159 of 200 cases.",
          ar: "في المثال: الـ Greedy جاب 20 وأحسن حل 27، والحد الأعلى 27 مضبوط. وفي الـ 200 حالة، الـ Greedy جاب أحسن حل في 65 حالة بس، وكان أقل بمتوسط 4.21%. والحد الأعلى W₁ + W₂ كان في حدود 5% من أحسن حل في 159 حالة من 200.",
        },
        docFile: "Case_2/analysis.md",
        submit: ["Comparison table", "Failing instance", "Tightness analysis of the W₁ + W₂ bound"],
      },
    ],
  },
  {
    id: 3,
    icon: "🏗️",
    color: "#5b8def",
    title: "Gantry Crane & Yard Combinatorics",
    paradigm: "Recursion, D&C & DP",
    story: {
      en: "Moving containers around the yard with cranes, robot vehicles and weighbridges. These tasks use recursion, recurrence relations, divide and conquer and dynamic programming.",
      ar: "تحريك الحاويات في الساحة بالأوناش والعربيات الآلية وموازين الشاحنات. التاسكات دي بتستخدم الـ Recursion والمعادلات التكرارية والـ Divide & Conquer والـ Dynamic Programming.",
    },
    tasks: [
      {
        id: "3.1",
        plot: "plots/task-3-1-moves.svg",
        title: "Automated Container Stack Re-marshaling",
        tags: ["Recursion"],
        approaches: ["Recursive stack transfer"],
        story: {
          en: "A crane moves a stack of n containers from stack A to stack C using stack B as a helper. It moves one container at a time and never puts a heavier container on a lighter one.",
          ar: "ونش بينقل كومة فيها n حاوية من الكومة A للكومة C، وبيستخدم الكومة B كمساعدة. بينقل حاوية واحدة كل مرة، وعمره ما يحط حاوية تقيلة فوق حاوية أخف.",
        },
        input: {
          en: "The stack height n = 5, 10 and 20, and 45 seconds per crane move.",
          ar: "ارتفاع الكومة n = 5 و 10 و 20، وكل حركة للونش بتاخد 45 ثانية.",
        },
        example: "n = 5, stacks A → C using B, 45 s per move",
        output: {
          en: "Every move for n = 5, the total number of moves, the total time in seconds and a check against the formula 2ⁿ − 1.",
          ar: "كل حركة بالتفصيل لما n = 5، وإجمالي عدد الحركات، والوقت الكلي بالثواني، ومقارنة بالمعادلة 2ⁿ − 1.",
        },
        finding: {
          en: "n = 5 takes 31 moves (about 23 minutes). n = 10 takes 1,023 moves (about 12.8 hours). n = 20 takes 1,048,575 moves, about 546 days.",
          ar: "n = 5 محتاجة 31 حركة (حوالي 23 دقيقة). n = 10 محتاجة 1,023 حركة (حوالي 12.8 ساعة). n = 20 محتاجة 1,048,575 حركة، يعني حوالي 546 يوم!",
        },
        docFile: "Case_3/analysis.md",
        submit: ["Pseudocode", "Recurrence proof", "Runtime table", "Operational recommendation for max stack height"],
      },
      {
        id: "3.2",
        title: "Crane Cable Stress & Wear Analysis",
        tags: ["Induction", "Closed form"],
        approaches: ["Count moves by recursion", "Closed-form formula"],
        story: {
          en: "In the same crane task, container 1 is the lightest and container n the heaviest. Moving container i costs i credits of cable wear. What is the total cost, and which container causes the most wear?",
          ar: "في نفس مسألة الونش، الحاوية 1 هي الأخف والحاوية n هي الأتقل. نقل الحاوية رقم i بيكلّف i وحدة استهلاك للكابل. التكلفة الكلية كام؟ وأنهي حاوية بتستهلك الكابل أكتر؟",
        },
        input: {
          en: "The stack height n, from 1 to 10.",
          ar: "ارتفاع الكومة n، من 1 لحد 10.",
        },
        example: "n = 1, 2, 3, ..., 10",
        output: {
          en: "For each n: total moves, cost counted by recursion, cost from the formula, the highest wear and which container caused it.",
          ar: "لكل n: إجمالي الحركات، التكلفة بالعدّ، التكلفة من المعادلة، أعلى استهلاك، وأنهي حاوية عملته.",
        },
        finding: {
          en: "The formula C(n) = 2ⁿ⁺¹ − n − 2 matches the counted cost for every n. Containers 1 and 2 tie for the highest wear.",
          ar: "المعادلة C(n) = 2ⁿ⁺¹ − n − 2 طلعت مطابقة للعدّ في كل الحالات. والحاويتين 1 و 2 متعادلين في أعلى استهلاك.",
        },
        docFile: "Case_3/analysis.md",
        submit: ["Inductive proof", "Closed-form cost derivation", "Verification table for n = 1…10"],
      },
      {
        id: "3.3",
        plot: "plots/task-3-3-timing.svg",
        title: "Count AGV Lane Switch Sequences",
        tags: ["Dynamic programming"],
        approaches: ["Naive recursion", "Iterative dynamic programming O(n)"],
        story: {
          en: "A robot vehicle (AGV) drives past n checkpoints and moves 1 or 2 blocks each time. How many different routes are there? R(n) = R(n−1) + R(n−2).",
          ar: "عربية آلية (AGV) بتعدّي على n نقطة تفتيش، وكل مرة بتتحرك خطوة أو خطوتين. فيه كام طريق مختلف؟ R(n) = R(n−1) + R(n−2).",
        },
        input: {
          en: "n = 6 for the recursion tree, then n = 10, 20, 30 and 40 for timing.",
          ar: "n = 6 عشان نرسم شجرة الاستدعاءات، وبعدين n = 10 و 20 و 30 و 40 عشان نقيس الوقت.",
        },
        example: "R(1) = 1, R(2) = 2\nn = 10, 20, 30, 40",
        output: {
          en: "Number of routes, number of recursive calls and the time of the naive vs. iterative solution (microseconds).",
          ar: "عدد الطرق، عدد الاستدعاءات، ووقت الحل العادي مقابل الحل بالـ DP (بالميكرو ثانية).",
        },
        finding: {
          en: "The recursion tree for n = 6 has 15 calls, and R(4), R(3) and R(2) are recomputed 2, 3 and 5 times. For n = 40, naive recursion makes 204,668,309 calls and takes about 119,000 µs. The DP version takes 0.012 µs, millions of times faster.",
          ar: "شجرة الاستدعاءات عند n = 6 فيها 15 استدعاء، و R(4) و R(3) و R(2) بيتحسبوا 2 و 3 و 5 مرات. عند n = 40، الـ Recursion العادي عمل 204,668,309 استدعاء وأخد حوالي 119,000 ميكرو ثانية. نسخة الـ DP أخدت 0.012 ميكرو ثانية، يعني أسرع بملايين المرات.",
        },
        docFile: "Case_3/analysis.md",
        submit: ["Recursion tree for n = 6", "Exponential bound proof", "Timing table", "Explanation of overlapping subproblems"],
      },
      {
        id: "3.4",
        plot: "plots/task-3-4-comparisons.svg",
        title: "Axle-Load Sensor Extremes",
        tags: ["Divide & conquer"],
        approaches: ["Method A: two separate scans", "Method B: divide and conquer"],
        story: {
          en: "Weighbridge sensors record the weight of each truck axle. We need the lightest and the heaviest reading, using as few comparisons as possible.",
          ar: "موازين الشاحنات بتسجل وزن كل محور. محتاجين نعرف أخف وأتقل قراءة بأقل عدد مقارنات ممكن.",
        },
        input: {
          en: "Lists of n = 8, 16 and 1,024 sensor weights.",
          ar: "قوائم أوزان فيها n = 8 و 16 و 1024 قراءة.",
        },
        example: "weights = [1000, 1137, 1274, ...]  (n = 8)",
        output: {
          en: "Minimum, maximum, and the number of comparisons for each method.",
          ar: "أقل وزن، أعلى وزن، وعدد المقارنات لكل طريقة.",
        },
        finding: {
          en: "Method A uses 2n − 2 comparisons (2,046 for n = 1,024). Method B uses 3n/2 − 2 (1,534), about 25% fewer, but both are still Θ(n).",
          ar: "الطريقة A بتعمل 2n − 2 مقارنة (2,046 لما n = 1024). الطريقة B بتعمل 3n/2 − 2 (يعني 1,534)، أقل بحوالي 25%، بس الاتنين لسه Θ(n).",
        },
        docFile: "Case_3/analysis.md",
        submit: ["Algorithms", "Recurrence solutions", "Exact comparison table", "Asymptotic analysis"],
      },
    ],
  },
  {
    id: 4,
    icon: "🖥️",
    color: "#a66bd6",
    title: "Terminal Operating System Code Audit",
    paradigm: "Complexity Analysis",
    story: {
      en: "The terminal's software contains nine code fragments (F1–F9). We analyze how fast each one grows, find the fragments that never stop or crash, fix them, and rewrite the two slowest so they run dramatically faster.",
      ar: "سوفتوير الميناء فيه 9 أجزاء كود (F1 لـ F9). بنحلل كل جزء بيكبر بسرعة قد إيه، ونلاقي الأجزاء اللي مبتخلصش أو بتقع، ونصلّحها، ونكتب أبطأ جزئين من جديد عشان يبقوا أسرع بكتير.",
    },
    tasks: [
      {
        id: "4.1",
        title: "Asymptotic & Recurrence Analysis",
        tags: ["Analysis"],
        approaches: ["Summations", "Backward substitution", "Master Theorem"],
        story: {
          en: "For each of the nine fragments, find the basic operation and how its running time grows with n (its tight Θ). For the recursive ones (F4, F5, F6, F8), write and solve the recurrence.",
          ar: "لكل جزء من التسعة، نحدد العملية الأساسية ووقت التنفيذ بيكبر إزاي مع n (الـ Θ). وللأجزاء الـ Recursive (F4، F5، F6، F8)، نكتب المعادلة التكرارية ونحلها.",
        },
        input: { en: "The nine code fragments F1–F9 (see the Code tab).", ar: "أجزاء الكود التسعة F1–F9 (موجودين في تاب الكود)." },
        output: { en: "A summary table of Θ for F1–F9 with the derivations (see the Output tab).", ar: "جدول ملخص فيه الـ Θ لكل جزء من F1 لـ F9 مع خطوات الحل (موجود في تاب النتيجة)." },
        finding: {
          en: "F1, F6 and F9 are Θ(n²); F2 is Θ(n); F3, F4 and the repaired F7 are Θ(n log n); F5 is Θ(2ⁿ) and the repaired F8 is Θ(φⁿ). The Master Theorem does not apply to F5 and F8, because their subproblems shrink by subtraction, not division.",
          ar: "F1 و F6 و F9 هم Θ(n²)، و F2 هو Θ(n)، و F3 و F4 و F7 بعد التصليح Θ(n log n)، و F5 هو Θ(2ⁿ)، و F8 بعد التصليح Θ(φⁿ). الـ Master Theorem مينفعش مع F5 و F8 لأن المسألة بتصغر بالطرح مش بالقسمة.",
        },
        codeFile: "fragments",
        outFile: "Case_4/Task_1/analysis.md",
        docFile: "Case_4/Task_1/analysis.md",
        submit: ["Summary table for F1–F9", "Step-by-step mathematical derivations", "Which fragments violate Master Theorem conditions"],
      },
      {
        id: "4.2",
        title: "Defect & Infinite-Loop Audit",
        tags: ["Debugging"],
        approaches: ["Original fragments", "Patched fragments"],
        story: {
          en: "Some fragments never stop or crash for certain values of n (like n = 0 or n = 2). Find each one, explain the bug, give the smallest n that breaks it and write the fixed code.",
          ar: "فيه أجزاء مبتخلصش أبدًا أو بتقع مع قيم معينة لـ n (زي n = 0 أو n = 2). المطلوب نلاقيهم، نشرح الغلطة، نجيب أصغر n بتبوّظه، ونكتب الكود المصلّح.",
        },
        input: { en: "The same fragments F1–F9 and edge-case values of n.", ar: "نفس الأجزاء F1–F9 وقيم حدّية لـ n." },
        output: { en: "A defect report: failing input, patched code and the new complexity.", ar: "تقرير أخطاء: القيمة اللي بتبوّظ، الكود بعد التصليح، والـ Complexity الجديدة." },
        finding: {
          en: "F7 never stops for n = 1 (j becomes 0 and stays 0). F8 has no base case for n = 0, so it fails at n = 0 or n = 2. F3 and F6 overflow for very large n. After the fixes, F8(0) = 0, F8(2) = 1 and F7(1) makes exactly 1 work call.",
          ar: "F7 مبيخلصش لما n = 1 (لأن j بتبقى 0 وتفضل 0). F8 مفيهوش حالة أساسية لـ n = 0، فبيبوظ عند n = 0 أو n = 2. و F3 و F6 بيحصل فيهم overflow مع n كبيرة جدًا. بعد التصليح: F8(0) = 0 و F8(2) = 1 و F7(1) بيعمل work مرة واحدة بالظبط.",
        },
        docFile: "Case_4/Task_2/defect-report.md",
        submit: ["Structured defect report", "Failing inputs", "Patched code", "Revised complexities"],
      },
      {
        id: "4.3",
        plot: "plots/task-4-3-benchmark.svg",
        title: "Algorithmic Optimization",
        tags: ["Optimization"],
        approaches: ["Original F5 & F8", "Optimized F5: Θ(1)", "Optimized F8: iterative Θ(n)"],
        story: {
          en: "Take the two slowest fragments (after fixing bugs) and rewrite them to grow more slowly, or prove they cannot be made faster. Then measure the speed-up for n = 10, 20, 30, 40.",
          ar: "ناخد أبطأ جزئين (بعد التصليح) ونكتبهم من جديد بحيث يبقوا أسرع، أو نثبت إن مينفعش يبقوا أسرع. وبعدين نقيس الفرق في السرعة لـ n = 10 و 20 و 30 و 40.",
        },
        input: { en: "The two slowest fragments and n = 10, 20, 30, 40.", ar: "أبطأ جزئين، و n = 10 و 20 و 30 و 40." },
        output: { en: "Optimized code, old vs. new complexity and a benchmark table.", ar: "الكود المحسّن، الـ Complexity القديمة والجديدة، وجدول قياس السرعة." },
        finding: {
          en: "F5 always returns 0, so it drops from Θ(2ⁿ) to Θ(1). F8 is Fibonacci, so a simple loop takes it from Θ(φⁿ) to Θ(n). At n = 40, recursive F8 took about 369 ms and the loop about 0.00003 ms. Original F5 needs 2⁴¹ − 1 calls there, about 65 minutes.",
          ar: "F5 دايمًا بيرجع 0، فبقى Θ(1) بدل Θ(2ⁿ). و F8 هو Fibonacci، فبـ loop بسيطة بقى Θ(n) بدل Θ(φⁿ). عند n = 40، الـ F8 الـ Recursive أخد حوالي 369 مللي ثانية، والـ loop أخدت حوالي 0.00003 مللي ثانية. و F5 الأصلي محتاج 2⁴¹ − 1 نداء، يعني حوالي 65 دقيقة.",
        },
        docFile: "Case_4/Task_3/optimization.md",
        submit: ["Optimized code", "Old vs. new complexity analysis", "Benchmark table"],
      },
    ],
  },
];

// Static interface text in both languages.
const I18N = {
  en: {
    navOverview: "Overview", navJourney: "Journey", navCases: "Cases", navTasks: "Tasks", navTeam: "Team", navReport: "Report (PDF)",
    heroLead: "A smart port that schedules ships, loads cargo, moves cranes and audits its own software, using sorting, greedy, divide & conquer, recursion and dynamic programming.",
    heroBtn1: "Start the tour", heroBtn2: "Browse the 15 tasks",
    statCases: "Cases", statTasks: "Tasks", statPrograms: "C++ programs", statLines: "Lines of code",
    ovTitle: "What is this project?",
    ovSub: "Each task is a real port problem. We describe it, feed it data, solve it with at least two algorithms, and compare them with counts, timings and math to pick the best one.",
    step1: "The problem", step1d: "A real situation in the port, in plain words.",
    step2: "The input", step2d: "The data we give the program: ships, containers, weights…",
    step3: "The algorithms", step3d: "At least two ways to solve it, implemented in C++.",
    step4: "The result", step4d: "Comparisons, time and proofs that show which one is best.",
    jTitle: "A container's journey", jSub: "The four cases follow a container through the port, from paperwork to the software that runs it all.",
    casesTitle: "The four cases", casesSub: "Choose a case, then open any task to see what it asks, what goes in, what comes out, and the code.",
    tasksTitle: "Task explorer",
    tabExplain: "Explanation", tabCode: "Code", tabOutput: "Output",
    hStory: "The problem in simple words", hInput: "Input: what goes in", hOutput: "Output: what comes out",
    hApproach: "Approaches compared", hFinding: "Key result", hSubmit: "What to submit", hExample: "Example",
    openTask: "Open task →",
    fullReport: "Read the full report",
    hPlot: "Empirical plot",
    reportKicker: "Full report", reportToc: "In this report", reportHere: "This task", reportClose: "Close", reportFail: "Could not load this report.",
    staffTitle: "Supervision", teamTitle: "Team members",
    copy: "Copy", copied: "Copied!",
  },
  ar: {
    navOverview: "الفكرة", navJourney: "الرحلة", navCases: "الكيسات", navTasks: "التاسكات", navTeam: "الفريق", navReport: "التقرير (PDF)",
    heroLead: "ميناء ذكي بيرتب السفن، ويحمّل البضاعة، ويحرّك الأوناش، ويراجع السوفتوير بتاعه، باستخدام الترتيب والـ Greedy والـ Divide & Conquer والـ Recursion والـ Dynamic Programming.",
    heroBtn1: "ابدأ الجولة", heroBtn2: "تصفّح الـ 15 تاسك",
    statCases: "كيسات", statTasks: "تاسك", statPrograms: "برنامج C++", statLines: "سطر كود",
    ovTitle: "المشروع ده عن إيه؟",
    ovSub: "كل تاسك هي مشكلة حقيقية في الميناء. بنشرحها، وندّيها بيانات، ونحلها بخوارزميتين على الأقل، ونقارن بينهم بعدد العمليات والوقت والرياضيات عشان نختار الأحسن.",
    step1: "المشكلة", step1d: "موقف حقيقي في الميناء، بكلام بسيط.",
    step2: "المدخلات", step2d: "البيانات اللي بندّيها للبرنامج: سفن، حاويات، أوزان…",
    step3: "الخوارزميات", step3d: "طريقتين على الأقل للحل، مكتوبين بـ C++.",
    step4: "النتيجة", step4d: "مقارنات ووقت وإثباتات بتوضح أنهي طريقة أحسن.",
    jTitle: "رحلة الحاوية", jSub: "الكيسات الأربعة ماشيين مع الحاوية جوه الميناء، من الورق لحد السوفتوير اللي بيشغّل كل حاجة.",
    casesTitle: "الكيسات الأربعة", casesSub: "اختار كيس، وافتح أي تاسك عشان تشوف هي طالبة إيه، بنديها إيه، بتطلع إيه، والكود بتاعها.",
    tasksTitle: "مستكشف التاسكات",
    tabExplain: "الشرح", tabCode: "الكود", tabOutput: "النتيجة",
    hStory: "المشكلة بكلام بسيط", hInput: "المدخلات: بنديله إيه", hOutput: "المخرجات: بيطلع إيه",
    hApproach: "الطرق اللي بنقارنها", hFinding: "أهم نتيجة", hSubmit: "المطلوب تسليمه", hExample: "مثال",
    openTask: "← افتح التاسك",
    fullReport: "اقرا التقرير كامل",
    hPlot: "الرسم البياني من التجربة",
    reportKicker: "التقرير الكامل", reportToc: "محتوى التقرير", reportHere: "التاسك ده", reportClose: "إغلاق", reportFail: "مقدرناش نحمّل التقرير.",
    staffTitle: "الإشراف", teamTitle: "أعضاء الفريق",
    copy: "نسخ", copied: "اتنسخ!",
  },
};
