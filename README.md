# PortNexus Automated Container Terminal

CS 201 algorithm design team project, Fall 2026–2027.

[Open the live PortNexus dashboard](https://portnexus-nu.vercel.app/)

## Analysis and experiments

- [Case 1 — Customs manifest and tracking](Case%201/analysis.md)
- [Case 2 — Vessel stowage and allocation](Case%202/analysis.md)
- [Case 3 — Gantry crane and yard combinatorics](Case%203/analysis.md)
- Case 4 — [Complexity](Case%204/Task%201/analysis.md), [defects](Case%204/Task%202/defect-report.md), and [optimization](Case%204/Task%203/optimization.md)


- Case 1 contains vessel scheduling, duplicate detection, registry lookup, and gate check-in merging.
- Case 2 contains fractional loading, hybrid loading, 0/1 loading, and two-barge dispatch.
- Case 3 contains stack re-marshaling, crane wear, AGV sequences, and axle-load extremes.
- Case 4 contains the complexity audit, termination repairs, and optimization benchmark.
- The web interface is in web/. Open web/index.html directly for a local preview.

Each C++ task with a main.cpp is a separate console program. Compile individually with C++17 or later in Release mode when measuring execution times. The browser runs independent JavaScript demonstrations with editable inputs and bounded exhaustive searches.

The included 100-ton hand trace yields 250 (mixed greedy), 280 (hybrid exact), and 292 (fractional upper bound). The website includes the other task scenarios and the fragment audit.
