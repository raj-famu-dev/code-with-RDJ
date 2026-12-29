<!-- rdj:topbar:start -->
<div align="center">

<a href="https://github.com/raj-famu-dev/code-with-RDJ/blob/main/RDJ-Portfolio/README.md"><img src="../../assets/rdj-avatar.png" alt="Raj Patel (RDJ). Click to open my portfolio." title="Raj Patel (RDJ): click to open my portfolio" width="96" height="96"/></a>

<sub>🏠 [Home](../../README.md) › 💻 [Programming](../README.md) › 🧩 C Lab</sub>

[![Explore projects by RDJ](https://img.shields.io/badge/%F0%9F%9A%80%20Explore-Projects%20by%20RDJ-F472B6?style=flat-square&labelColor=0D1330)](../../Projects-by-RDJ/)
[![Portfolio](https://img.shields.io/badge/Portfolio-Explore-7C3AED?style=flat-square&labelColor=0D1330&logo=googlechrome&logoColor=22D3EE)](../../RDJ-Portfolio/)
[![Email](https://img.shields.io/badge/Email-Say%20hello-7C3AED?style=flat-square&labelColor=0D1330&logo=gmail&logoColor=22D3EE)](mailto:raj2.patel@famu.edu)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-7C3AED?style=flat-square&labelColor=0D1330&logo=linkedin&logoColor=22D3EE)](https://www.linkedin.com/in/raj-patel-44a8a33b4)
[![GitHub](https://img.shields.io/badge/GitHub-raj--famu--dev-7C3AED?style=flat-square&labelColor=0D1330&logo=github&logoColor=22D3EE)](https://github.com/raj-famu-dev)
[![Instagram](https://img.shields.io/badge/Instagram-%40rdj__369-7C3AED?style=flat-square&labelColor=0D1330&logo=instagram&logoColor=22D3EE)](https://instagram.com/rdj_369)

<sub>🟢 Open to internships, co-op roles and collaboration · AI and software engineering</sub>

</div>
<!-- rdj:topbar:end -->

<div align="center">

<img src="assets/banner.svg" alt="C Mastery Lab: a linked list traversed from head to NULL, printing its values" width="100%"/>

<br/>

![C](https://img.shields.io/badge/C-C17-A8B9CC?style=for-the-badge&logo=c&logoColor=black)
![Compiler](https://img.shields.io/badge/Compiler-GCC%2013-77AA99?style=for-the-badge)
![Topics](https://img.shields.io/badge/Topics-40%20of%2040-22C55E?style=for-the-badge)
![Modules](https://img.shields.io/badge/Concept%20Modules-5%20of%205-0EA5E9?style=for-the-badge)
![Projects](https://img.shields.io/badge/Projects-0%20of%202-F59E0B?style=for-the-badge)
![Sanitizers](https://img.shields.io/badge/ASan%20%2B%20UBSan-Clean%20on%2002%20%26%2005-DC2626?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Concepts%20Complete-22C55E?style=for-the-badge)
[![Author](https://img.shields.io/badge/By-Raj%20Patel%20(RDJ)-22D3EE?style=for-the-badge)](https://github.com/raj-famu-dev)
[![University](https://img.shields.io/badge/Florida%20A%26M%20University-Computer%20Science-F58025?style=for-the-badge)](https://www.famu.edu)
[![Instagram](https://img.shields.io/badge/Instagram-%40rdj_369-C13584?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/rdj_369)
[![License](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)](./LICENSE)

### *No garbage collector. No classes. No safety net — just you, the heap, and the sanitizer.*

[About](#-about) •
[The Goal](#-the-goal) •
[Progress](#-progress) •
[Memory](#-memory-at-a-glance) •
[Structure](#-structure) •
[Method](#-method) •
[Run It](#-run-it-yourself) •
[Integrity](#-integrity) •
[Notes](./notes.md) •
[Structure](#-structure) •
[Log](#-progress-log) •
[Connect](#-lets-connect)

</div>

<!-- rdj:toc:start -->
<details>
<summary><b>🧭 On this page</b> (click to expand)</summary>

- [🧩 About](#-about)
- [🎯 The Goal](#-the-goal)
- [🧭 What a Reviewer Can Verify](#-what-a-reviewer-can-verify)
- [📈 Progress](#-progress)
- [🧠 Memory at a Glance](#-memory-at-a-glance)
- [📂 Structure](#-structure)
- [🔬 Method](#-method)
- [🚀 Run It Yourself](#-run-it-yourself)
- [🤝 Integrity](#-integrity)
- [📈 Progress Log](#-progress-log)
- [🔗 Related Labs](#-related-labs)
- [📬 Let's Connect](#-lets-connect)

</details>
<!-- rdj:toc:end -->

---

## 🧩 About

This is the C lab: **C17 fundamentals, arrays, pointers, manual memory management, structs, file I/O, and data structures built from nothing but `malloc`.**

It exists for one reason — everything else in this repo sits on top of C's world:

- Java and Python hide memory behind a runtime and a GC; C makes you manage every byte yourself.
- The C++ lab already teaches RAII and smart pointers; this lab is the layer *underneath* — where `delete` doesn't exist and `free()` is a discipline, not a keyword.
- Operating systems, kernels, and the runtimes of Java, Python and C themselves are written in C. Reading C fluently is reading the foundations.

**Status: concepts complete.** All 5 modules and 40 topics are written and verified — every `.c` compiles with zero warnings under `-std=c17 -Wall -Wextra -Wpedantic`, runs with exit 0, and each has a paired `.md` walkthrough in the `java-by-RDJ` style (Concept → Code → Line-by-Line Breakdown). Module 02 and 05 files are additionally clean under AddressSanitizer + UndefinedBehaviorSanitizer. The two projects remain starters.

---

## 🎯 The Goal

**Working fluency in C17**, proven by artifacts:

1. Explain pointers, arrays and the stack/heap distinction without hand-waving — and debug all three classic memory bugs (use-after-free, buffer overflow, leak) from a real sanitizer report.
2. Build a dynamic array, linked list, stack, queue and hash table from scratch — no libraries — and prove them with tests and sanitizers.
3. Read and modify a multi-file C project: headers, `extern`, `static`, Makefiles.
4. Port a complete Java application (the grade manager) to idiomatic C, with file persistence.

---

## 🧭 What a Reviewer Can Verify

- **Run the completed files:** GCC 13, `-std=c17`, no build tool or dependency.
- **Origin is disclosed:** the first line of every file states who wrote it.
- **Status is honest:** ✅ means written, run and explained. Anything not started stays ⬜.
- **Memory safety is tested, not asserted:** the deliberate-bug demos in [`02-pointers-and-memory`](./concepts/02-pointers-and-memory) are caught by ASan/UBSan, then fixed.

---

## 📈 Progress

<div align="center">
<img src="assets/progress.svg" alt="Five concept module tiles all completed, plus two project starters not started. 40 of 40 topics verified." width="100%"/>
</div>

| Module | Topics | Status |
|---|:-:|:---:|
| [`concepts/01-basics`](./concepts/01-basics) | 9 | ✅ Complete |
| [`concepts/02-pointers-and-memory`](./concepts/02-pointers-and-memory) | 8 | ✅ Complete |
| [`concepts/03-structs-and-modularity`](./concepts/03-structs-and-modularity) | 8 | ✅ Complete |
| [`concepts/04-files-and-systems`](./concepts/04-files-and-systems) | 8 | ✅ Complete |
| [`concepts/05-data-structures-in-c`](./concepts/05-data-structures-in-c) | 7 | ✅ Complete |

| Project | Status |
|---|:---:|
| [`projects/project-01-grade-manager-c`](./projects/project-01-grade-manager-c) | ⬜ Not started |
| [`projects/project-02-hash-table-c`](./projects/project-02-hash-table-c) | ⬜ Not started |

**Totals: 40 of 40 topics written and verified · 0 of 2 projects complete (starters).**

---

## 🧠 Memory at a Glance

<div align="center">
<img src="assets/memory.svg" alt="Animated diagram: a stack pointer obtains a heap block with malloc, the block is written and read, then freed and the pointer set to NULL, ending with a clean AddressSanitizer run." width="100%"/>
</div>

The stack cleans up after itself — the heap does not. `malloc` hands you a block nobody will ever free for you; `free` returns it; and after `free(p)` the pointer must be treated as poison until it is set to `NULL`. The diagram is an **illustrative schedule**. [`02-pointers-and-memory`](./concepts/02-pointers-and-memory) runs the real thing, including the deliberate-bug sanitizer demos that prove the runtime catches what C itself will not.

---

## 📂 Structure

- **[`concepts/`](./concepts)**: one topic per file pair — a runnable `_N_Name.c` and a matching `_N_Name.md` explaining it line by line (same format as `java-by-RDJ`, `python-by-RDJ` and `cpp-by-RDJ`).
- **[`projects/`](./projects)**: complete programs with a Makefile and tests, combining several modules.
- **[`notes.md`](./notes.md)**: consolidated study notes covering every completed module and topic with detailed explanations.

Every concept file follows the established repo conventions:

```c
// Tags: #C #Pointers #MemoryManagement #Malloc | @rdj_369 | C17 (gcc 13)
// Completed and verified (gcc 13, -std=c17 -Wall -Wextra -Wpedantic).
```

---

## 🔬 Method

<div align="center">
<img src="../../assets/method.svg" alt="Five steps: write, run, break, explain, ship. A topic is marked completed after all five." width="100%"/>
</div>

The same method as every other lab here — **write, run, break, explain, ship** — with one C-specific addition, **sanitizer-first**:

1. **Write** the smallest complete example of the concept.
2. **Run** it with `gcc -std=c17 -Wall -Wextra -Wpedantic -O0 -g`.
3. **Break it** — deliberately trigger the failure (the C++ lab's memory-safety lab is the model: bug, sanitizer report, fix).
4. **Read the sanitizer output** — ASan and UBSan reports are a skill, not an error message to paste.
5. **Explain** the concept in plain English in the paired `.md`.
6. **Ship** — commit with the disclosure header.

---

## 🚀 Run It Yourself

```bash
# every file, always:
gcc -std=c17 -Wall -Wextra -Wpedantic -O0 -g -o demo _N_Name.c && ./demo

# memory-heavy files, additionally:
gcc -std=c17 -Wall -Wextra -Wpedantic -g -fsanitize=address,undefined -o demo _N_Name.c && ./demo

# projects: make test / make sanitize (same targets as cpp-by-RDJ)
```

**Toolchain:** GCC 13 (`gcc --version`), C17 (`-std=c17`), zero warnings under `-Wall -Wextra -Wpedantic`, clean under AddressSanitizer and UndefinedBehaviorSanitizer.

---

## 🤝 Integrity

- All 40 concept topic files are compiled warning-free, run-verified (exit 0) and explained by me.
- No security tool here will ever target a system I don't own. The security rule is the same one the network scanner enforces in code: loopback and my own hosts only.

---

## 📈 Progress Log

| Date | Entry |
|---|---|
| 2026-11-03 | Scaffold created: 5 modules and 2 project starters fully designed (READMEs and topic lists), code not started |
| 2026-11-03 | All 40 concept topics written, compiled warning-free and run-verified (exit 0); Module 02 and 05 clean under ASan + UBSan |

---

## 🔗 Related Labs

| Lab | What it covers |
|---|---|
| ☕ [Java Lab](../java-by-RDJ/README.md) | The foundation language; [`14-dsa-in-java`](../java-by-RDJ/concepts/14-dsa-in-java) builds the same structures this lab rebuilds with `malloc`. |
| 🐍 [Python Lab](../python-by-RDJ/README.md) | The language used for the networking demos; its [`04-network-sockets`](../python-by-RDJ/concepts/04-network-sockets) module is the hands-on sockets companion. |
| ⚙️ [C++ Lab](../cpp-by-RDJ/README.md) | The layer above: RAII, smart pointers, threads. Its [`project-02-memory-safety-lab`](../cpp-by-RDJ/projects/project-02-memory-safety-lab) is the model for this lab's sanitizer demos. |
| 🌐 [Computer Networks Lab](../../computer-network-by-RDJ/README.md) | How the network stack works, protocol by protocol, with runnable simulators. |

---

<!-- rdj:footer:start -->
<div align="center">

<img src="../../assets/connect.svg" alt="Let's build something together. Open to internships, co-op roles and collaboration. Email raj2.patel@famu.edu." width="100%"/>

## 📬 Let's Connect

I'm **Raj Patel (RDJ)**, a Computer Science undergraduate at **Florida A&M University** in Tallahassee, Florida, open to **software engineering and AI engineering internships, co-op roles and collaboration**. Pick whichever channel suits you:

[![Explore projects by RDJ](https://img.shields.io/badge/%F0%9F%9A%80%20Explore-Projects%20by%20RDJ-F472B6?style=for-the-badge&labelColor=0D1330)](../../Projects-by-RDJ/)
[![Portfolio](https://img.shields.io/badge/Portfolio-Explore-7C3AED?style=for-the-badge&labelColor=0D1330&logo=googlechrome&logoColor=22D3EE)](../../RDJ-Portfolio/)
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
<sub>Completed means written, run and explained in a walkthrough. All 40 concept topic files are compiled and verified by me. The two projects are still starters.</sub>

[⬅ Back to the repository](../../README.md) · [Java Lab](../java-by-RDJ/README.md) · [Python Lab](../python-by-RDJ/README.md) · [C++ Lab](../cpp-by-RDJ/README.md) · [Computer Networks Lab](../../computer-network-by-RDJ/README.md)
<!-- rdj:keep:end -->

[⬆ Back to top](#readme)

**© 2026 Raj Patel (RDJ).** Released under the [MIT License](./LICENSE).

</div>
<!-- rdj:footer:end -->
