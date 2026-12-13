"""Build and run every PortNexus task program, then save its output.

Usage (from the project root):
    python harness/run_all.py            # build + run all tasks
    python harness/run_all.py 1.3 3.3    # only the listed tasks

Each Case_<c>/Task_<t>/main.cpp is compiled with
    g++ -O2 -std=c++17 -Wall -Wextra
and its standard output is written to outputs/case<c>-task<t>.txt.
The harness check summary (stderr) is shown on the console.
"""

import os
import pathlib
import shutil
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
FLAGS = ["-O2", "-std=c++17", "-Wall", "-Wextra"]

# Put the compiler's own folder first on PATH so its linker and runtime DLLs
# are used (other toolchains on PATH, such as Git for Windows, can clash).
GPP = shutil.which("g++") or "g++"
ENV = dict(os.environ, PATH=os.path.dirname(GPP) + os.pathsep + os.environ.get("PATH", ""))


def tasks(selected):
    for source in sorted(ROOT.glob("Case_*/Task_*/main.cpp")):
        case = source.parent.parent.name.split("_")[1]
        task = source.parent.name.split("_")[1]
        if not selected or f"{case}.{task}" in selected:
            yield case, task, source


def main():
    selected = set(sys.argv[1:])
    failures = 0
    with tempfile.TemporaryDirectory() as tmp:
        for case, task, source in tasks(selected):
            name = f"case{case}-task{task}"
            exe = pathlib.Path(tmp) / (name + ".exe")
            print(f"== Task {case}.{task}: building", flush=True)
            build = subprocess.run([GPP, *FLAGS, str(source), "-o", str(exe)],
                                   capture_output=True, text=True, env=ENV)
            if build.returncode != 0:
                print(build.stderr)
                failures += 1
                continue
            run = subprocess.run([str(exe)], capture_output=True, text=True, cwd=ROOT, env=ENV)
            (ROOT / "outputs" / f"{name}.txt").write_text(run.stdout, encoding="utf-8")
            print(run.stderr.strip() or "(no harness summary)")
            if run.returncode != 0:
                failures += 1
    print(f"\nDone. {failures} task(s) failed." if failures else "\nAll tasks built and passed their checks.")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
