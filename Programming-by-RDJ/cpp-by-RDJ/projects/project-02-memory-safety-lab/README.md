<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../../../README.md) › [⚙️ C++ Lab](../../README.md) › Projects › Project 02 · Memory Safety Lab</sub>

[![Explore projects by RDJ](https://img.shields.io/badge/%F0%9F%9A%80%20Explore-Projects%20by%20RDJ-F472B6?style=flat-square&labelColor=0D1330)](../../../../Projects-by-RDJ/)
[![Portfolio](https://img.shields.io/badge/Portfolio-Explore-7C3AED?style=flat-square&labelColor=0D1330&logo=googlechrome&logoColor=22D3EE)](../../../../RDJ-Portfolio/)
[![Email](https://img.shields.io/badge/Email-Say%20hello-7C3AED?style=flat-square&labelColor=0D1330&logo=gmail&logoColor=22D3EE)](mailto:raj2.patel@famu.edu)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-7C3AED?style=flat-square&labelColor=0D1330&logo=linkedin&logoColor=22D3EE)](https://www.linkedin.com/in/raj-patel-44a8a33b4)
[![GitHub](https://img.shields.io/badge/GitHub-raj--famu--dev-7C3AED?style=flat-square&labelColor=0D1330&logo=github&logoColor=22D3EE)](https://github.com/raj-famu-dev)
[![Instagram](https://img.shields.io/badge/Instagram-%40rdj__369-7C3AED?style=flat-square&labelColor=0D1330&logo=instagram&logoColor=22D3EE)](https://instagram.com/rdj_369)

<sub>🟢 Open to internships, co-op roles and collaboration · AI and software engineering</sub>

</div>
<!-- rdj:topbar:end -->

<div align="center">

<img src="../../assets/modules/project-02-memory-safety-lab.svg" alt="Memory Safety Lab: Toy bugs caught by sanitizers, then fixed. Animated banner by Raj Patel (RDJ)." width="100%"/>

<br/>

![Status](https://img.shields.io/badge/Status-Completed-22C55E?style=for-the-badge)
![C++](https://img.shields.io/badge/C%2B%2B-20-00599C?style=for-the-badge&logo=cplusplus&logoColor=white)
![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)

*Toy bugs caught by sanitizers, then fixed*

[At a Glance](#-at-a-glance) •
[Project Description](#-project-description) •
[Requirements](#-requirements) •
[How It Works](#-how-it-works) •
[Run It](#-run-it) •
[Tests](#-tests) •
[Results](#-results) •
[Definition of Done](#-definition-of-done) •
[Known Limits](#-known-limits) •
[Files](#-files) •
[Connect](#-lets-connect)

⬅ [Project 01](../project-01-data-structures-from-scratch/) · [C++ Lab](../../README.md) · [Project 03](../project-03-thread-pool/) ➡

</div>

<!-- rdj:toc:start -->
<details>
<summary><b>🧭 On this page</b> (click to expand)</summary>

- [🎯 At a Glance](#-at-a-glance)
- [📌 Project Description](#-project-description)
- [📋 Requirements](#-requirements)
- [🧩 How It Works](#-how-it-works)
- [🚀 Run It](#-run-it)
- [🧪 Tests](#-tests)
- [📊 Results](#-results)
- [✅ Definition of Done](#-definition-of-done)
- [🐛 Known Limits](#-known-limits)
- [🔗 Files](#-files)
- [📬 Let's Connect](#-lets-connect)

</details>
<!-- rdj:toc:end -->
<!-- rdj:anim-topics:start -->
<div align="center">

<img src="../../assets/modules/project-02-memory-safety-lab-topics.svg" alt="Animated list of the 7 source files in project-02-memory-safety-lab" width="100%"/>

</div>

<!-- rdj:anim-topics:end -->

---

## 🎯 At a Glance

| | |
|---|---|
| **Status** | ✅ Completed |
| **Needs** | [`01-basics`](../../concepts/01-basics/), [`02-pointers-and-memory`](../../concepts/02-pointers-and-memory/), [`04-templates-and-stl`](../../concepts/04-templates-and-stl/), [`05-modern-cpp`](../../concepts/05-modern-cpp/) |
| **Folder** | `Programming-by-RDJ/cpp-by-RDJ/projects/project-02-memory-safety-lab` |
| **Author** | Raj Patel (RDJ) |

> **Stage:** ✅ Completed: written, run and explained.

**Key:** ✅ completed (written, run and explained in a walkthrough) · 🔄 in progress · ⬜ not started.

## 📌 Project Description
A small lab of **toy** C++ programs, each showing one classic memory bug, so you can watch AddressSanitizer (ASan), LeakSanitizer (LSan) and UndefinedBehaviorSanitizer (UBSan) catch it and then see the fix using RAII and standard containers. The bugs: use-after-free, heap buffer overflow, leak, double free, stack buffer overflow, and an uninitialised read (the one these sanitizers do not detect).

**This lab is strictly defensive and educational.** There is no exploit code, no shellcode, no attempt to control program flow or to read or change anything outside the program's own memory, and nothing touches other processes, the network or other files. Each buggy program corrupts only its own few bytes, does nothing at all unless you pass `--trigger`, and is built for use under a sanitizer. The point is learning to recognise, report and prevent memory bugs.

## 📋 Requirements
- `bugs/` holds `use_after_free.cpp`, `heap_overflow.cpp`, `leak.cpp`, `double_free.cpp`, `stack_overflow_array.cpp`, `uninitialized_read.cpp`; `bugs/fixed/` holds a fixed sibling for each, using RAII or containers.
- Makefile builds every buggy program with `-fsanitize=address,undefined -g`; `make lab` runs them and writes the real sanitizer headlines (first 3 lines of each report, addresses removed) into `RESULTS.md`.
- The fixed programs must run clean (exit 0, nothing on stderr) under the same flags.
- Every file compiles with zero warnings under `g++ -std=c++20 -Wall -Wextra -Wpedantic`.
- A hand-rolled `CHECK` runner (`lab_check.cpp`) verifies each verdict automatically.

## 🧩 How It Works
| Bug class | What it is | How the sanitizer reports it | The fix |
|---|---|---|---|
| Use after free | Touching a heap block after `delete` | ASan `heap-use-after-free` (READ/WRITE, size, line; where freed, where allocated) | Owner type: `std::vector`, `std::unique_ptr` |
| Heap buffer overflow | Writing past the end of a `new` block | ASan `heap-buffer-overflow`, "0 bytes after N-byte region" | `std::string`/`std::vector`, `.at()`, loop to `.size()` |
| Leak | Allocated block never freed and unreachable | LSan at exit: `Direct leak of N byte(s) in M object(s)` with the allocation stack | RAII owner frees it automatically |
| Double free | Two owners delete one block | ASan `attempting double-free` with the second delete's stack | `std::unique_ptr` (one owner) or `std::shared_ptr` (counted) |
| Stack buffer overflow | Off-by-one write past a local array | UBSan `index 4 out of bounds for type 'int [4]'` and ASan `stack-buffer-overflow` | `std::array`, `<` with `.size()`, `.at()` |
| Uninitialised read | Using memory never given a value | **Not reported by ASan/UBSan.** Valgrind memcheck or clang MSan | Value-initialise: `int x{};`, `std::vector<int>(n)` |

How the tools work, in one paragraph each. **ASan** replaces `malloc`/`new`, keeps a shadow map marking every byte as valid or poisoned, surrounds heap blocks and stack arrays with poisoned redzones, quarantines freed blocks, and the compiler inserts a check before each load and store. **LSan** runs at exit and reports heap blocks nothing points to. **UBSan** inserts checks for undefined behaviour that is visible from types, such as an array index outside the array's declared size. Per-bug walkthroughs: [`use_after_free`](bugs/use_after_free.md), [`heap_overflow`](bugs/heap_overflow.md), [`leak`](bugs/leak.md), [`double_free`](bugs/double_free.md), [`stack_overflow_array`](bugs/stack_overflow_array.md), [`uninitialized_read`](bugs/uninitialized_read.md).

## 🚀 Run It
```bash
make           # build every buggy and fixed program (with ASan + UBSan) and the checker
make test      # run ./bin/lab_check: every bug is caught as expected, every fix is clean
make run       # run the fixed programs; run the buggy ones in their harmless no-flag mode
make lab       # run each buggy program with --trigger and rewrite RESULTS.md with the real reports
make sanitize  # the checker itself, built with ASan + UBSan, run again
make clean     # remove ./bin
# run one bug by hand:
./bin/bugs/use_after_free --trigger     # prints the sanitizer report and exits non-zero
./bin/fixed/use_after_free              # clean
```

## 🧪 Tests
`lab_check.cpp` launches the lab's own binaries through the shell and uses a `CHECK` macro. For every program it checks that: without `--trigger` it exits 0 and says it did nothing dangerous; with `--trigger` the expected report text appears (`heap-use-after-free`, `heap-buffer-overflow`, `detected memory leaks`, `attempting double-free`, `stack-buffer-overflow` plus the UBSan index line) and the exit code is non-zero; the fixed version exits 0 with no `Sanitizer` or `runtime error` text. For `uninitialized_read` it checks the opposite, that ASan/UBSan stay silent, to document the limit (if a future compiler version starts reporting it, that check will fail and tell you).

## 📊 Results
Real output from this machine, `g++ (Ubuntu 13.3.0-6ubuntu2~24.04.1) 13.3.0`. `make lab` was run twice and `RESULTS.md` was byte-identical. The full normalised reports are in [`RESULTS.md`](RESULTS.md).

| Program | Exit code | ASan / LSan headline | UBSan |
|---|---|---|---|
| `use_after_free` | 1 | AddressSanitizer: heap-use-after-free | none |
| `heap_overflow` | 1 | AddressSanitizer: heap-buffer-overflow | none |
| `leak` | 1 | LeakSanitizer: detected memory leaks | none |
| `double_free` | 1 | AddressSanitizer: attempting double-free | none |
| `stack_overflow_array` | 1 | AddressSanitizer: stack-buffer-overflow | index 4 out of bounds for type 'int [4]' |
| `uninitialized_read` | 0 | none: no report | none |

| Program | Exit code | Anything on stderr? |
|---|---|---|
| `fixed/use_after_free` | 0 | no (clean) |
| `fixed/heap_overflow` | 0 | no (clean) |
| `fixed/leak` | 0 | no (clean) |
| `fixed/double_free` | 0 | no (clean) |
| `fixed/stack_overflow_array` | 0 | no (clean) |
| `fixed/uninitialized_read` | 0 | no (clean) |

`make test` (the same output under `make sanitize`):
```text
[PASS] use_after_free (buggy exit code 1, fixed exit code 0)
[PASS] heap_overflow (buggy exit code 1, fixed exit code 0)
[PASS] leak (buggy exit code 1, fixed exit code 0)
[PASS] double_free (buggy exit code 1, fixed exit code 0)
[PASS] stack_overflow_array (buggy exit code 1, fixed exit code 0)
[PASS] uninitialized_read (buggy exit code 0, fixed exit code 0)
50 checks, 0 failed
```

### Extra: the one bug class ASan/UBSan miss (`uninitialized_read`)

Other tools, run only if they exist and work on this machine:

Valgrind memcheck (plain `-g -O0` build, no sanitizers), exit code 9, first report:
```text
==PID== Conditional jump or move depends on uninitialised value(s)
==PID==    at 0xADDR: main (uninitialized_read.cpp:20)
==PID== 
```

Clang MemorySanitizer: NOT run. Either clang is missing or its msan runtime library is not installed here (the build failed).

## ✅ Definition of Done
- [x] Six buggy programs and six fixed siblings exist, every `.cpp` starting with the completion header line
- [x] All files compile with zero warnings (`-Wall -Wextra -Wpedantic`)
- [x] `make test` exits 0 (50 checks, 0 failed): five bugs are caught with the expected sanitizer text; the uninitialised read is confirmed as undetected by ASan/UBSan
- [x] Every fixed program exits 0 with nothing on stderr under `-fsanitize=address,undefined`
- [x] `make lab` writes `RESULTS.md` from real sanitizer output, stable across two runs
- [x] `make sanitize` exits 0 (the checker itself is clean under ASan + UBSan)
- [x] A walkthrough `.md` exists for every bug, and no program does anything unless `--trigger` is passed

## 🐛 Known Limits
- Sanitizer text, frame lines and exact byte counts depend on the compiler and libc; `RESULTS.md` reflects this machine only.
- `uninitialized_read` is not detected by ASan or UBSan; Valgrind caught it here, and clang's MemorySanitizer was **not run** because its runtime library is missing on this machine.
- The leak report depends on LeakSanitizer being able to run (it needs `ptrace`-style access that some containers block); it worked here.
- Builds are `-O0 -g`. Optimised builds can change what the compiler warns about and, for undefined behaviour, what the program does.
- Only the memory bug classes listed above are covered: no race conditions, integer overflow, format-string or type-confusion bugs.
- The buggy programs are intentionally invalid C++ in their `--trigger` path and must never be used as examples of how to write code.

## 🔗 Files

| File | Kind |
|---|---|
| [`Makefile`](./Makefile) | Build |
| [`RESULTS.md`](./RESULTS.md) | Walkthrough |
| [`bugs/`](./bugs/) | Folder |
| [`lab_check.cpp`](./lab_check.cpp) | Code |
| [`tools/`](./tools/) | Folder |

---

<!-- rdj:footer:start -->
<div align="center">

<img src="../../../../assets/connect.svg" alt="Let's build something together. Open to internships, co-op roles and collaboration. Email raj2.patel@famu.edu." width="100%"/>

## 📬 Let's Connect

I'm **Raj Patel (RDJ)**, a Computer Science undergraduate at **Florida A&M University** in Tallahassee, Florida, open to **software engineering and AI engineering internships, co-op roles and collaboration**. Pick whichever channel suits you:

[![Explore projects by RDJ](https://img.shields.io/badge/%F0%9F%9A%80%20Explore-Projects%20by%20RDJ-F472B6?style=for-the-badge&labelColor=0D1330)](../../../../Projects-by-RDJ/)
[![Portfolio](https://img.shields.io/badge/Portfolio-Explore-7C3AED?style=for-the-badge&labelColor=0D1330&logo=googlechrome&logoColor=22D3EE)](../../../../RDJ-Portfolio/)
[![Email](https://img.shields.io/badge/Email-Say%20hello-7C3AED?style=for-the-badge&labelColor=0D1330&logo=gmail&logoColor=22D3EE)](mailto:raj2.patel@famu.edu)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-7C3AED?style=for-the-badge&labelColor=0D1330&logo=linkedin&logoColor=22D3EE)](https://www.linkedin.com/in/raj-patel-44a8a33b4)
[![GitHub](https://img.shields.io/badge/GitHub-raj--famu--dev-7C3AED?style=for-the-badge&labelColor=0D1330&logo=github&logoColor=22D3EE)](https://github.com/raj-famu-dev)
[![Instagram](https://img.shields.io/badge/Instagram-%40rdj__369-7C3AED?style=for-the-badge&labelColor=0D1330&logo=instagram&logoColor=22D3EE)](https://instagram.com/rdj_369)

<details>
<summary><b>✉️ Not sure what to write? Click for a pre-filled email</b></summary>

<br/>

[💼 Internship or job opportunity](mailto:raj2.patel@famu.edu?subject=Opportunity%20for%20Raj%20Patel%20%28RDJ%29&body=Hi%20Raj%2C%0A%0AI%20came%20across%20your%20code-with-RDJ%20repository%20and%20would%20like%20to%20talk%20about%20a%20role.%0A%0ACompany%20%2F%20team%3A%0ARole%3A%0ABest%20way%20to%20reach%20me%3A%0A%0AThanks%21) · [🤝 Project collaboration](mailto:raj2.patel@famu.edu?subject=Let%27s%20build%20something%20together&body=Hi%20Raj%2C%0A%0AI%20have%20a%20project%20idea%20I%20think%20you%27d%20enjoy.%0A%0AWhat%20it%20is%3A%0AWhere%20you%20could%20help%3A%0A%0AThanks%21) · [💬 Feedback on this repo](mailto:raj2.patel@famu.edu?subject=Feedback%20on%20code-with-RDJ&body=Hi%20Raj%2C%0A%0AI%20was%20reading%20your%20repository%20and%20wanted%20to%20share%20some%20feedback.%0A%0APage%20%2F%20module%3A%0AFeedback%3A%0A%0AThanks%21) · [👋 Just saying hi](mailto:raj2.patel@famu.edu?subject=Hi%20Raj%21&body=Hi%20Raj%2C%0A%0AJust%20wanted%20to%20say%20hello.%0A)

<sub>Each link opens your mail app with a subject and a short template, addressed to raj2.patel@famu.edu.</sub>

</details>

<sub>⭐ If this lab helped you, a star on the [repository](https://github.com/raj-famu-dev/code-with-RDJ) helps others find it.</sub>

<!-- rdj:keep:start -->
<sub>Completed means written, run and explained in a walkthrough.</sub>

⬅ [Project 01](../project-01-data-structures-from-scratch/) · [C++ Lab](../../README.md) · [Project 03](../project-03-thread-pool/) ➡
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](../../../../LICENSE).

</div>
<!-- rdj:footer:end -->
